"use client";

import React, { useState, useEffect, useCallback } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  Heart,
  Flame,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Zap,
  Lock,
  KeyRound,
  Fingerprint,
  Wifi,
  Leaf,
  Eye,
} from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";

/* ============================================================================
   MINI-GAME 1: PHISH CATCHER (30-SECOND REFLEX RADAR)
   ============================================================================ */
interface PhishItem {
  label: string;
  detail: string;
  isScam: boolean;
}

const PHISH_DECK: PhishItem[] = [
  { label: "http://free-robux-bonus.xyz/login", detail: "DM from @PrizeBot99", isScam: true },
  { label: "https://school.edu.lk/timetable", detail: "Official School Portal", isScam: false },
  { label: "URGENT: Send OTP code in 5 mins!", detail: "SMS from +94-70-001-9921", isScam: true },
  { label: "devibalikaictsociety@gmail.com", detail: "Competition Submission Email", isScam: false },
  { label: "Share with 15 friends for free data!", detail: "Forwarded Viral Chain", isScam: true },
  { label: "https://github.com/login", detail: "Verified HTTPS Domain", isScam: false },
  { label: "Your bank locked! Verify password now", detail: "Email from support@paypa1.ru", isScam: true },
  { label: "2FA Authenticator App Code", detail: "Account Security Prompt", isScam: false },
  { label: "Click to claim 50,000 Game Gems", detail: "Popup Ad on Streaming Site", isScam: true },
  { label: "https://netlify.com/docs", detail: "Official Hosting Documentation", isScam: false },
];

export function PhishCatcherGame() {
  const { addXp, highScores, updateHighScore, completePillar, soundEnabled } = useResilience();
  const [playing, setPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [cardIdx, setCardIdx] = useState(0);
  const [flash, setFlash] = useState<"good" | "bad" | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const endGame = useCallback(
    (finalScore: number) => {
      setPlaying(false);
      setGameOver(true);
      updateHighScore("phishCatcher", finalScore);
      if (finalScore >= 40) {
        sfx.levelUp(soundEnabled);
        addXp(30, "Phish Catcher Pro!");
        completePillar("scams");
      } else if (finalScore > 0) {
        addXp(15, "Phish Catcher Played");
      }
    },
    [addXp, completePillar, updateHighScore, soundEnabled]
  );

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame(score);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [playing, score, endGame]);

  const startGame = () => {
    sfx.click(soundEnabled);
    setPlaying(true);
    setGameOver(false);
    setTimeLeft(30);
    setScore(0);
    setStreak(0);
    setLives(3);
    setCardIdx(Math.floor(Math.random() * PHISH_DECK.length));
  };

  const handleAction = (playerSaysScam: boolean) => {
    if (!playing) return;
    const current = PHISH_DECK[cardIdx];
    const correct = playerSaysScam === current.isScam;

    if (correct) {
      sfx.success(soundEnabled);
      const nextStreak = streak + 1;
      const pts = 10 + Math.min(nextStreak * 2, 20);
      setScore((s) => s + pts);
      setStreak(nextStreak);
      setFlash("good");
    } else {
      sfx.error(soundEnabled);
      const nextLives = lives - 1;
      setLives(nextLives);
      setStreak(0);
      setFlash("bad");
      if (nextLives <= 0) {
        endGame(score);
        return;
      }
    }

    setTimeout(() => setFlash(null), 260);
    setCardIdx((prev) => (prev + 1 + Math.floor(Math.random() * 3)) % PHISH_DECK.length);
  };

  const current = PHISH_DECK[cardIdx];

  return (
    <div className="neo-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--coral)]">
            Game 01 · 30s Reflex
          </span>
          <h3 className="font-display text-xl font-extrabold">Phish Catcher Radar</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1 font-mono text-xs font-bold">
          <Trophy className="h-3.5 w-3.5 text-[var(--amber)]" /> Best: {highScores.phishCatcher}
        </span>
      </div>

      {!playing && !gameOver && (
        <div className="py-6 text-center">
          <p className="mx-auto max-w-md text-sm text-[var(--text-muted)]">
            Incoming links and messages appear on your radar. Tap <strong>BLOCK SCAM</strong> for phishing or <strong>TRUST</strong> for safe links before 30s run out!
          </p>
          <button
            type="button"
            onClick={startGame}
            className="neo-btn mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-2.5 text-sm font-bold text-[var(--accent-ink)]"
          >
            <Play className="h-4 w-4" /> Start 30s Radar
          </button>
        </div>
      )}

      {playing && (
        <div className="mt-4">
          <div className="mb-3 flex items-center justify-between font-mono text-xs font-bold">
            <span className="flex items-center gap-1 text-[var(--coral)]">
              {Array.from({ length: 3 }).map((_, i) => (
                <Heart key={i} className={`h-4 w-4 ${i < lives ? "fill-current" : "opacity-25"}`} />
              ))}
            </span>
            <span className="inline-flex items-center gap-1 text-[var(--amber)]">
              <Flame className="h-4 w-4" /> Streak x{streak}
            </span>
            <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1">
              {timeLeft}s · {score} pts
            </span>
          </div>

          <div
            className={`rounded-xl border-2 border-[var(--border)] p-5 text-center transition-colors ${
              flash === "good"
                ? "bg-[var(--mint-soft)]"
                : flash === "bad"
                ? "bg-[var(--coral-soft)]"
                : "bg-[var(--bg-elevated)]"
            }`}
          >
            <span className="font-mono text-xs text-[var(--text-muted)]">{current.detail}</span>
            <p className="mt-1.5 font-mono text-sm font-bold break-all sm:text-base">
              {current.label}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleAction(false)}
              className="neo-btn flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--mint-soft)] px-4 py-3 text-sm font-extrabold"
            >
              <ShieldCheck className="h-4 w-4 text-[var(--mint)]" /> TRUST
            </button>
            <button
              type="button"
              onClick={() => handleAction(true)}
              className="neo-btn flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[var(--coral-soft)] px-4 py-3 text-sm font-extrabold"
            >
              <ShieldAlert className="h-4 w-4 text-[var(--coral)]" /> BLOCK SCAM
            </button>
          </div>
        </div>
      )}

      {gameOver && (
        <div className="py-5 text-center">
          <p className="font-display text-2xl font-extrabold">Radar Complete: {score} pts!</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {score >= 40
              ? "Sharp reflexes! You earned +30 XP and unlocked Spot Scams."
              : "Nice try! Score 40+ points to unlock the Spot Scams badge."}
          </p>
          <button
            type="button"
            onClick={startGame}
            className="neo-btn mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-[var(--accent-ink)]"
          >
            <RotateCcw className="h-4 w-4" /> Play Again
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MINI-GAME 2: NOTIFICATION DETOX TAPPER
   ============================================================================ */
interface BubbleItem {
  id: number;
  label: string;
  isDistraction: boolean;
}

const BUBBLE_POOL = [
  { label: "🔔 99+ Pings!", isDistraction: true },
  { label: "🔥 Snap Streak!", isDistraction: true },
  { label: "📢 Doomscroll", isDistraction: true },
  { label: "🌿 Nature Walk", isDistraction: false },
  { label: "📖 Paper Book", isDistraction: false },
  { label: "💧 Drink Water", isDistraction: false },
  { label: "😴 8h Sleep", isDistraction: false },
];

export function DetoxFilterGame() {
  const { addXp, highScores, updateHighScore, completePillar, soundEnabled } = useResilience();
  const [active, setActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(25);
  const [score, setScore] = useState(0);
  const [tiles, setTiles] = useState<BubbleItem[]>([]);
  const [done, setDone] = useState(false);

  const spawnTiles = useCallback(() => {
    setTiles(
      Array.from({ length: 6 }, (_, i) => {
        const pick = BUBBLE_POOL[Math.floor(Math.random() * BUBBLE_POOL.length)];
        return { id: Date.now() + i + Math.random(), ...pick };
      })
    );
  }, []);

  useEffect(() => {
    if (!active) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setActive(false);
          setDone(true);
          updateHighScore("detoxFilter", score);
          if (score >= 40) {
            sfx.levelUp(soundEnabled);
            addXp(30, "Mindful Filter Master!");
            completePillar("detox");
          } else if (score > 0) {
            addXp(15, "Detox Filter Played");
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [active, score, addXp, completePillar, updateHighScore, soundEnabled]);

  const start = () => {
    sfx.click(soundEnabled);
    setActive(true);
    setDone(false);
    setTimeLeft(25);
    setScore(0);
    spawnTiles();
  };

  const tapTile = (tile: BubbleItem) => {
    if (!active) return;
    if (tile.isDistraction) {
      sfx.success(soundEnabled);
      setScore((s) => s + 10);
    } else {
      sfx.error(soundEnabled);
      setScore((s) => Math.max(0, s - 5));
    }
    const replacement = BUBBLE_POOL[Math.floor(Math.random() * BUBBLE_POOL.length)];
    setTiles((prev) =>
      prev.map((t) =>
        t.id === tile.id ? { id: Date.now() + Math.random(), ...replacement } : t
      )
    );
  };

  return (
    <div className="neo-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--mint)]">
            Game 02 · Mindful Reflex
          </span>
          <h3 className="font-display text-xl font-extrabold">Notification Detox Tapper</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1 font-mono text-xs font-bold">
          <Trophy className="h-3.5 w-3.5 text-[var(--amber)]" /> Best: {highScores.detoxFilter}
        </span>
      </div>

      {!active && !done && (
        <div className="py-6 text-center">
          <p className="mx-auto max-w-md text-sm text-[var(--text-muted)]">
            Tap away <strong>red distractions</strong> (+10 pts) and leave <strong>green offline habits</strong> untouched (-5 pts if tapped)!
          </p>
          <button
            type="button"
            onClick={start}
            className="neo-btn mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--mint)] px-6 py-2.5 text-sm font-bold text-slate-950"
          >
            <Play className="h-4 w-4" /> Start 25s Detox
          </button>
        </div>
      )}

      {active && (
        <div className="mt-4">
          <div className="mb-3 flex items-center justify-between font-mono text-xs font-bold">
            <span>Tap Distractions Only!</span>
            <span className="rounded-md bg-[var(--surface-muted)] px-2.5 py-1">
              {timeLeft}s · {score} pts
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {tiles.map((tile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() => tapTile(tile)}
                className={`neo-btn min-h-[54px] rounded-xl px-3 py-2 text-xs font-bold sm:text-sm ${
                  tile.isDistraction ? "bg-[var(--coral-soft)]" : "bg-[var(--mint-soft)]"
                }`}
              >
                {tile.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {done && (
        <div className="py-5 text-center">
          <p className="font-display text-2xl font-extrabold">Focus Score: {score} pts!</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {score >= 40
              ? "Zen master! You earned +30 XP and unlocked Digital Detox."
              : "Good effort! Score 40+ to unlock the Digital Detox badge."}
          </p>
          <button
            type="button"
            onClick={start}
            className="neo-btn mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--mint)] px-5 py-2 text-sm font-bold text-slate-950"
          >
            <RotateCcw className="h-4 w-4" /> Play Again
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MINI-GAME 3: RESILIENCE MEMORY MATCH (12-CARD PUZZLE)
   ============================================================================ */
const MEMORY_PAIRS = [
  { key: "lock", label: "Privacy", icon: Lock },
  { key: "key", label: "Passphrase", icon: KeyRound },
  { key: "2fa", label: "2FA Shield", icon: Fingerprint },
  { key: "wifi", label: "Safe Wi-Fi", icon: Wifi },
  { key: "leaf", label: "Detox", icon: Leaf },
  { key: "eye", label: "20-20-20", icon: Eye },
];

interface MemoryCard {
  uid: number;
  key: string;
  label: string;
  icon: typeof Lock;
}

function buildShuffledDeck(): MemoryCard[] {
  const doubled = [...MEMORY_PAIRS, ...MEMORY_PAIRS].map((item, i) => ({
    uid: i,
    ...item,
  }));
  for (let i = doubled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
  }
  return doubled;
}

export function ResilienceMemoryGame() {
  const { addXp, highScores, updateHighScore, soundEnabled } = useResilience();
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildShuffledDeck());
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const isWon = matched.length === MEMORY_PAIRS.length;

  const resetDeck = () => {
    sfx.click(soundEnabled);
    setDeck(buildShuffledDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  const handleFlip = (index: number) => {
    if (locked || flipped.includes(index) || matched.includes(deck[index].key)) return;
    sfx.flip(soundEnabled);

    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = nextFlipped;
      if (deck[firstIdx].key === deck[secondIdx].key) {
        sfx.success(soundEnabled);
        const nextMatched = [...matched, deck[firstIdx].key];
        setMatched(nextMatched);
        setFlipped([]);

        if (nextMatched.length === MEMORY_PAIRS.length) {
          const finalScore = Math.max(20, 120 - (moves + 1) * 6);
          sfx.levelUp(soundEnabled);
          updateHighScore("memoryMatch", finalScore);
          addXp(25, "Memory Match Cleared!");
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  return (
    <div className="neo-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
            Game 03 · Memory Puzzle
          </span>
          <h3 className="font-display text-xl font-extrabold">Resilience Memory Match</h3>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs font-bold">
          <span className="rounded-lg bg-[var(--surface-muted)] px-2.5 py-1">Moves: {moves}</span>
          <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1">
            <Trophy className="h-3.5 w-3.5 text-[var(--amber)]" /> Best: {highScores.memoryMatch}
          </span>
        </div>
      </div>

      {!isWon ? (
        <div className="mt-4 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
          {deck.map((card, i) => {
            const revealed = flipped.includes(i) || matched.includes(card.key);
            const Icon = card.icon;
            return (
              <button
                key={card.uid}
                type="button"
                onClick={() => handleFlip(i)}
                className={`neo-btn flex min-h-[72px] flex-col items-center justify-center gap-1 rounded-xl p-2 text-xs font-bold transition ${
                  matched.includes(card.key)
                    ? "bg-[var(--mint-soft)]"
                    : revealed
                    ? "bg-[var(--accent-soft)]"
                    : "bg-[var(--surface-muted)]"
                }`}
              >
                {revealed ? (
                  <>
                    <Icon className="h-5 w-5 text-[var(--accent)]" />
                    <span>{card.label}</span>
                  </>
                ) : (
                  <span className="font-mono text-base opacity-40">?</span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="py-6 text-center">
          <p className="font-display text-2xl font-extrabold">
            All 6 Pairs Matched in {moves} Moves!
          </p>
          <p className="mt-1 text-sm font-semibold text-[var(--mint)]">
            +25 XP earned for your Resilience Passport!
          </p>
          <button
            type="button"
            onClick={resetDeck}
            className="neo-btn mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-[var(--accent-ink)]"
          >
            <RotateCcw className="h-4 w-4" /> Shuffle &amp; Play Again
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MINI-GAME 4: VAULT DEFENSE — STOP THE HACKER BOT!
   ============================================================================ */
const UPGRADES = [
  { id: "len", label: "+14 Characters", power: 25 },
  { id: "sym", label: "+Special Symbols", power: 20 },
  { id: "2fa", label: "+2FA Passkey", power: 30 },
  { id: "uniq", label: "+Unique Login", power: 25 },
];

export function VaultDefenseGame() {
  const { addXp, highScores, updateHighScore, completePillar, soundEnabled } = useResilience();
  const [running, setRunning] = useState(false);
  const [breachPct, setBreachPct] = useState(0);
  const [defense, setDefense] = useState(0);
  const [installed, setInstalled] = useState<string[]>([]);
  const [result, setResult] = useState<"won" | "lost" | null>(null);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setBreachPct((prev) => {
        const speed = Math.max(1.2, 6.5 - defense * 0.055);
        const next = prev + speed;
        if (next >= 100) {
          setRunning(false);
          setResult("lost");
          sfx.error(soundEnabled);
          return 100;
        }
        return next;
      });
    }, 220);
    return () => clearInterval(id);
  }, [running, defense, soundEnabled]);

  const startDefense = () => {
    sfx.click(soundEnabled);
    setRunning(true);
    setBreachPct(10);
    setDefense(0);
    setInstalled([]);
    setResult(null);
  };

  const applyUpgrade = (id: string, power: number) => {
    if (!running || installed.includes(id)) return;
    sfx.success(soundEnabled);
    const nextInstalled = [...installed, id];
    const nextDefense = defense + power;
    setInstalled(nextInstalled);
    setDefense(nextDefense);
    setBreachPct((p) => Math.max(0, p - 16));

    if (nextDefense >= 100) {
      setRunning(false);
      setResult("won");
      const score = Math.round(100 - breachPct);
      sfx.levelUp(soundEnabled);
      updateHighScore("vaultDefense", Math.max(score, 50));
      addXp(30, "Vault Secured!");
      completePillar("passwords");
    }
  };

  return (
    <div className="neo-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--violet)]">
            Game 04 · Vault Defense
          </span>
          <h3 className="font-display text-xl font-extrabold">Stop the Brute-Force Bot!</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1 font-mono text-xs font-bold">
          <Trophy className="h-3.5 w-3.5 text-[var(--amber)]" /> Best: {highScores.vaultDefense}
        </span>
      </div>

      {!running && !result && (
        <div className="py-6 text-center">
          <p className="mx-auto max-w-md text-sm text-[var(--text-muted)]">
            A brute-force bot is trying to crack a weak vault! Rapidly activate all 4 security layers before the breach bar hits 100%.
          </p>
          <button
            type="button"
            onClick={startDefense}
            className="neo-btn mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--violet)] px-6 py-2.5 text-sm font-bold text-white"
          >
            <Play className="h-4 w-4" /> Defend the Vault
          </button>
        </div>
      )}

      {running && (
        <div className="mt-4">
          <div className="mb-1.5 flex justify-between font-mono text-xs font-bold">
            <span className="text-[var(--coral)]">Hacker Breach: {Math.round(breachPct)}%</span>
            <span className="text-[var(--mint)]">Shield Power: {defense}%</span>
          </div>
          <div className="h-3.5 w-full overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--bg)]">
            <div
              className="h-full bg-[var(--coral)] transition-all duration-200"
              style={{ width: `${breachPct}%` }}
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {UPGRADES.map((u) => {
              const active = installed.includes(u.id);
              return (
                <button
                  key={u.id}
                  type="button"
                  disabled={active}
                  onClick={() => applyUpgrade(u.id, u.power)}
                  className={`neo-btn min-h-[48px] rounded-xl px-3 py-2 text-xs font-bold sm:text-sm ${
                    active ? "bg-[var(--mint-soft)] opacity-70" : "bg-[var(--surface-muted)]"
                  }`}
                >
                  {active ? `✓ ${u.label}` : u.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {result && (
        <div className="py-5 text-center">
          <p className="font-display text-2xl font-extrabold">
            {result === "won" ? "Vault Locked! Bot Defeated ✓" : "Breached! Try Faster!"}
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {result === "won"
              ? "Long passphrases + 2FA + unique logins stopped the attack cold (+30 XP)."
              : "Activate all 4 defense layers before the breach bar reaches 100%."}
          </p>
          <button
            type="button"
            onClick={startDefense}
            className="neo-btn mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--violet)] px-5 py-2 text-sm font-bold text-white"
          >
            <RotateCcw className="h-4 w-4" /> Play Again
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MINI-GAME 5: CYBER QUIZ BLITZ
   ============================================================================ */
const BLITZ_QUESTIONS = [
  {
    q: "What does the '20-20-20' rule protect?",
    options: ["Your passwords", "Your eyes from screen strain", "Your Wi-Fi router"],
    answer: 1,
  },
  {
    q: "Which password is the strongest?",
    options: ["P@ssw0rd123", "Cedar-Orbit-74!Lantern", "MyBirthday2009"],
    answer: 1,
  },
  {
    q: "What does 'S' stand for in the S.I.F.T. fact-checking method?",
    options: ["Share fast", "Stop before reacting", "Screenshot everything"],
    answer: 1,
  },
  {
    q: "If a classmate is mocked in a group chat, an Upstander should:",
    options: ["Send a laughing emoji", "Support the target & refuse to share", "Ignore it forever"],
    answer: 1,
  },
];

export function CyberQuizBlitz() {
  const { addXp, soundEnabled } = useResilience();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = BLITZ_QUESTIONS[idx];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === current.answer) {
      sfx.success(soundEnabled);
      setScore((s) => s + 1);
    } else {
      sfx.error(soundEnabled);
    }
  };

  const next = () => {
    sfx.click(soundEnabled);
    if (idx < BLITZ_QUESTIONS.length - 1) {
      setIdx((p) => p + 1);
      setPicked(null);
    } else {
      setFinished(true);
      if (score > 0) {
        sfx.levelUp(soundEnabled);
        addXp(score * 10, "Quiz Blitz Complete!");
      }
    }
  };

  const restart = () => {
    sfx.click(soundEnabled);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="neo-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--violet)]">
            Game 05 · Quick Trivia
          </span>
          <h3 className="font-display text-xl font-extrabold">Cyber Resilience Blitz</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--violet-soft)] px-2.5 py-1 font-mono text-xs font-bold">
          <Sparkles className="h-3.5 w-3.5 text-[var(--violet)]" /> +10 XP / answer
        </span>
      </div>

      {!finished ? (
        <div className="mt-4">
          <p className="font-mono text-xs text-[var(--text-muted)]">
            Question {idx + 1} of {BLITZ_QUESTIONS.length}
          </p>
          <p className="mt-1.5 font-display text-base font-bold sm:text-lg">{current.q}</p>

          <div className="mt-4 grid gap-2.5">
            {current.options.map((opt, i) => {
              let bg = "bg-[var(--surface-muted)]";
              if (picked !== null) {
                if (i === current.answer) bg = "bg-[var(--mint-soft)]";
                else if (i === picked) bg = "bg-[var(--coral-soft)]";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => choose(i)}
                  className={`neo-btn min-h-[44px] rounded-xl px-4 py-2.5 text-left text-sm font-semibold ${bg}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <button
              type="button"
              onClick={next}
              className="neo-btn mt-4 rounded-xl bg-[var(--accent)] px-5 py-2 text-xs font-bold text-[var(--accent-ink)]"
            >
              {idx < BLITZ_QUESTIONS.length - 1 ? "Next Question →" : "Finish & Claim XP"}
            </button>
          )}
        </div>
      ) : (
        <div className="py-5 text-center">
          <p className="font-display text-2xl font-extrabold">
            You scored {score} / {BLITZ_QUESTIONS.length}!
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-[var(--mint)]">
            <Zap className="h-4 w-4" /> +{score * 10} XP added to your profile
          </p>
          <div>
            <button
              type="button"
              onClick={restart}
              className="neo-btn mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--surface-muted)] px-5 py-2 text-sm font-bold"
            >
              <RotateCcw className="h-4 w-4" /> Replay Blitz
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MINI-GAME 6: EMOJI CYBER DECODER
   ============================================================================ */
const EMOJI_PUZZLES = [
  {
    emojis: "🎣 + 📧 + 🔗",
    hint: "A deceptive message trying to steal your login",
    options: ["Phishing Link", "Digital Detox", "Strong Passphrase"],
    answer: 0,
  },
  {
    emojis: "🔒 + 📱 + 🔢",
    hint: "Extra login code sent to your phone or authenticator app",
    options: ["Public Wi-Fi", "Two-Factor Authentication (2FA)", "Fake News"],
    answer: 1,
  },
  {
    emojis: "👀 + ⏱️ + 🌲",
    hint: "Looking 20 feet away for 20 seconds every 20 minutes",
    options: ["20-20-20 Eye Rule", "Password Reuse", "Cyberbullying"],
    answer: 0,
  },
  {
    emojis: "💬 + 🛡️ + ❤️",
    hint: "Someone who speaks up and supports a bullied classmate",
    options: ["Silent Bystander", "Upstander", "Hacker Bot"],
    answer: 1,
  },
  {
    emojis: "📵 + 🌿 + 😴",
    hint: "Stepping away from screens to rest your mind",
    options: ["Doomscrolling", "Digital Detox", "Clickbait"],
    answer: 1,
  },
];

export function EmojiCyberDecoder() {
  const { addXp, highScores, updateHighScore, soundEnabled } = useResilience();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = EMOJI_PUZZLES[idx];

  const pickOption = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === current.answer) {
      sfx.success(soundEnabled);
      setScore((s) => s + (showHint ? 10 : 15));
    } else {
      sfx.error(soundEnabled);
    }
  };

  const next = () => {
    sfx.click(soundEnabled);
    if (idx < EMOJI_PUZZLES.length - 1) {
      setIdx((p) => p + 1);
      setPicked(null);
      setShowHint(false);
    } else {
      setDone(true);
      updateHighScore("emojiDecoder", score);
      if (score > 0) {
        sfx.levelUp(soundEnabled);
        addXp(25, "Emoji Decoder Master!");
      }
    }
  };

  const restart = () => {
    sfx.click(soundEnabled);
    setIdx(0);
    setPicked(null);
    setShowHint(false);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="neo-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--amber)]">
            Game 06 · Emoji Puzzle
          </span>
          <h3 className="font-display text-xl font-extrabold">Emoji Cyber Decoder</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1 font-mono text-xs font-bold">
          <Trophy className="h-3.5 w-3.5 text-[var(--amber)]" /> Best: {highScores.emojiDecoder}
        </span>
      </div>

      {!done ? (
        <div className="mt-4">
          <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
            <span>
              Puzzle {idx + 1} / {EMOJI_PUZZLES.length}
            </span>
            <span>Score: {score}</span>
          </div>

          <div className="mt-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] py-5 text-center text-3xl sm:text-4xl">
            {current.emojis}
          </div>

          {!showHint && picked === null && (
            <button
              type="button"
              onClick={() => {
                sfx.click(soundEnabled);
                setShowHint(true);
              }}
              className="mt-2.5 text-xs font-bold text-[var(--accent)] underline underline-offset-4"
            >
              Need a hint? (-5 pts)
            </button>
          )}
          {showHint && (
            <p className="mt-2 text-xs font-semibold text-[var(--text-muted)]">
              💡 Hint: {current.hint}
            </p>
          )}

          <div className="mt-4 grid gap-2.5">
            {current.options.map((opt, i) => {
              let bg = "bg-[var(--surface-muted)]";
              if (picked !== null) {
                if (i === current.answer) bg = "bg-[var(--mint-soft)]";
                else if (i === picked) bg = "bg-[var(--coral-soft)]";
              }
              return (
                <button
                  key={opt}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => pickOption(i)}
                  className={`neo-btn min-h-[44px] rounded-xl px-4 py-2.5 text-left text-sm font-bold ${bg}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {picked !== null && (
            <button
              type="button"
              onClick={next}
              className="neo-btn mt-4 rounded-xl bg-[var(--accent)] px-5 py-2 text-xs font-bold text-[var(--accent-ink)]"
            >
              {idx < EMOJI_PUZZLES.length - 1 ? "Next Puzzle →" : "Finish & Claim XP"}
            </button>
          )}
        </div>
      ) : (
        <div className="py-5 text-center">
          <p className="font-display text-2xl font-extrabold">Decoded Score: {score} pts!</p>
          <p className="mt-1 text-sm font-semibold text-[var(--mint)]">
            +25 XP earned for decoding all emoji clues!
          </p>
          <button
            type="button"
            onClick={restart}
            className="neo-btn mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--surface-muted)] px-5 py-2 text-sm font-bold"
          >
            <RotateCcw className="h-4 w-4" /> Play Again
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   MINI-GAME 7: FAKE URL DETECTIVE (SPOT TYPOSQUATTING!)
   ============================================================================ */
const URL_PAIRS = [
  {
    safe: "https://accounts.google.com/signin",
    fake: "https://accounts.g00gle-verify.com/signin",
    clue: "Notice 'g00gle' uses zeros (00) instead of 'oo' and adds '-verify.com'!",
  },
  {
    safe: "https://github.com/login",
    fake: "http://glthub-security.xyz/login",
    clue: "Uses insecure 'http://', swaps 'i' for 'l', and ends in '.xyz'.",
  },
  {
    safe: "https://www.instagram.com/accounts/login",
    fake: "https://www.instagram-help-center.ru/login",
    clue: "Official domains end right before the first '/'—not '-help-center.ru'!",
  },
  {
    safe: "https://vercel.com/dashboard",
    fake: "https://verce1-cloud-free.top/dashboard",
    clue: "Uses the number '1' instead of 'l' in Vercel.",
  },
];

export function FakeUrlDetective() {
  const { addXp, highScores, updateHighScore, soundEnabled } = useResilience();
  const [round, setRound] = useState(0);
  const [pickedUrl, setPickedUrl] = useState<"safe" | "fake" | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = URL_PAIRS[round];
  const safeFirst = round % 2 === 0;
  const buttons = safeFirst
    ? [
        { type: "safe" as const, url: current.safe },
        { type: "fake" as const, url: current.fake },
      ]
    : [
        { type: "fake" as const, url: current.fake },
        { type: "safe" as const, url: current.safe },
      ];

  const choose = (type: "safe" | "fake") => {
    if (pickedUrl !== null) return;
    setPickedUrl(type);
    if (type === "safe") {
      sfx.success(soundEnabled);
      setScore((s) => s + 25);
    } else {
      sfx.error(soundEnabled);
    }
  };

  const next = () => {
    sfx.click(soundEnabled);
    if (round < URL_PAIRS.length - 1) {
      setRound((r) => r + 1);
      setPickedUrl(null);
    } else {
      setDone(true);
      updateHighScore("urlSpotter", score);
      if (score >= 50) {
        sfx.levelUp(soundEnabled);
        addXp(25, "Eagle-Eye URL Detective!");
      }
    }
  };

  const restart = () => {
    sfx.click(soundEnabled);
    setRound(0);
    setPickedUrl(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="neo-card rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-3.5">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--coral)]">
            Game 07 · Link Detective
          </span>
          <h3 className="font-display text-xl font-extrabold">Spot the Real Safe URL</h3>
        </div>
        <span className="inline-flex items-center gap-1 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1 font-mono text-xs font-bold">
          <Trophy className="h-3.5 w-3.5 text-[var(--amber)]" /> Best: {highScores.urlSpotter}
        </span>
      </div>

      {!done ? (
        <div className="mt-4">
          <div className="flex items-center justify-between font-mono text-xs text-[var(--text-muted)]">
            <span>
              Round {round + 1} / {URL_PAIRS.length}
            </span>
            <span>Score: {score}</span>
          </div>
          <p className="mt-2 text-sm font-bold">
            Tap the REAL legitimate website link (watch out for typosquatting!):
          </p>

          <div className="mt-3 grid gap-2.5">
            {buttons.map((b) => {
              let bg = "bg-[var(--surface-muted)]";
              if (pickedUrl !== null) {
                if (b.type === "safe") bg = "bg-[var(--mint-soft)]";
                else bg = "bg-[var(--coral-soft)]";
              }
              return (
                <button
                  key={b.url}
                  type="button"
                  disabled={pickedUrl !== null}
                  onClick={() => choose(b.type)}
                  className={`neo-btn min-h-[48px] rounded-xl px-4 py-3 text-left font-mono text-xs font-bold break-all sm:text-sm ${bg}`}
                >
                  {b.url}
                </button>
              );
            })}
          </div>

          {pickedUrl !== null && (
            <div className="mt-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-3 text-xs font-semibold">
              <p>{current.clue}</p>
              <button
                type="button"
                onClick={next}
                className="neo-btn mt-3 rounded-lg bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--accent-ink)]"
              >
                {round < URL_PAIRS.length - 1 ? "Next Pair →" : "Finish & Claim XP"}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="py-5 text-center">
          <p className="font-display text-2xl font-extrabold">Detective Score: {score} pts!</p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            {score >= 50
              ? "Eagle eyes! +25 XP earned for spotting fake domains."
              : "Always inspect spelling before entering any password!"}
          </p>
          <button
            type="button"
            onClick={restart}
            className="neo-btn mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--surface-muted)] px-5 py-2 text-sm font-bold"
          >
            <RotateCcw className="h-4 w-4" /> Play Again
          </button>
        </div>
      )}
    </div>
  );
}

