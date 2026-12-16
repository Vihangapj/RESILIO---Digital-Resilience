"use client";

import React, { useState } from "react";
import {
  HeartHandshake,
  ShieldCheck,
  AlertTriangle,
  RotateCcw,
  MessageSquareWarning,
  Sparkles,
} from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";
import PageHeader from "@/components/PageHeader";
import ChapterNav from "@/components/ChapterNav";

const CYBER_SCENARIOS = [
  {
    platform: "Class Group Chat",
    sender: "Grade 9 · Group Thread",
    message:
      "Someone just posted an edited meme making fun of a classmate's appearance. Three people replied with 😂.",
    choices: [
      {
        text: "React with a laughing emoji so you blend in and avoid becoming the next target.",
        quality: "bad" as const,
        feedback:
          "Joining in—even with one emoji—amplifies the hurt and signals that mocking classmates is acceptable.",
      },
      {
        text: 'Refuse to forward it, say "Not cool, please delete this," screenshot it if needed, and DM your classmate to check in.',
        quality: "good" as const,
        feedback:
          "Strong Upstander move! Calmly interrupting cruelty and privately supporting the target breaks the bystander effect.",
      },
      {
        text: "Make an even harsher meme attacking the person who posted it.",
        quality: "warn" as const,
        feedback:
          "Retaliating escalates the conflict and pulls you into cyberbullying too. Calm boundaries work far better.",
      },
    ],
  },
  {
    platform: "Online Gaming Lobby",
    sender: "Squad Voice & Text Chat",
    message:
      "A player keeps sending cruel insults to a younger teammate after one missed shot in the match.",
    choices: [
      {
        text: 'Mute & report the abusive player, encourage your teammate ("Don\'t worry, it\'s just a game!"), and invite them to a friend-only party.',
        quality: "good" as const,
        feedback:
          "Spot on! Combining platform moderation tools with genuine kindness protects everyone's enjoyment.",
      },
      {
        text: "Stay totally silent and hope the younger player just leaves the lobby.",
        quality: "warn" as const,
        feedback:
          "Silence leaves targeted players feeling isolated. Even one supportive message makes a real difference.",
      },
      {
        text: "Spend the rest of the match arguing loudly with the toxic player.",
        quality: "bad" as const,
        feedback:
          "Feeding trolls gives them the exact reaction they want and drains your own focus.",
      },
    ],
  },
  {
    platform: "Social Media Comments",
    sender: "@art_by_nisha · Comment Section",
    message:
      "An anonymous throwaway account leaves repeated harsh comments on your friend's art showcase post.",
    choices: [
      {
        text: "Help your friend screenshot the comments, block & report the account, post a sincere supportive comment, and tell a trusted adult if it continues.",
        quality: "good" as const,
        feedback:
          "Textbook resilience. Documenting evidence, blocking, and countering hate with real support puts control back in your friend's hands.",
      },
      {
        text: "Tell your friend to delete their whole account so nobody can comment again.",
        quality: "warn" as const,
        feedback:
          "Targets shouldn't be forced offline. Comment filters and blocking protect creativity without retreating.",
      },
      {
        text: "Share the troll's profile publicly and tell everyone to spam them back.",
        quality: "bad" as const,
        feedback:
          "Mob retaliation violates platform rules and turns into harassment.",
      },
    ],
  },
];

const REWRITE_ITEMS = [
  {
    mean: '"This presentation is total trash lol, why did you even post?"',
    kind: '"Great effort putting this together! Maybe making the font slightly bigger on slide 3 would make it even easier to read."',
  },
  {
    mean: '"You ruined the whole game, uninstall right now!"',
    kind: '"Tough round! Let’s regroup and try a new strategy next match—you’ve got this."',
  },
  {
    mean: '"Nobody asked for your drawing, stop posting cringe."',
    kind: '"I love seeing your progress! Keep practicing and sharing what you enjoy creating."',
  },
];

export default function KindnessPage() {
  const { completePillar, completedPillars, addXp, soundEnabled } = useResilience();
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [upstanderScore, setUpstanderScore] = useState(0);
  const [transformed, setTransformed] = useState<number[]>([]);

  const isDone = completedPillars.includes("kindness");
  const current = CYBER_SCENARIOS[scenarioIdx];

  const handleSelect = (idx: number) => {
    if (selectedChoice !== null) return;
    setSelectedChoice(idx);
    if (current.choices[idx].quality === "good") {
      sfx.success(soundEnabled);
      setUpstanderScore((p) => p + 1);
      addXp(10, "Upstander Choice!");
    } else {
      sfx.error(soundEnabled);
    }
    if (scenarioIdx === CYBER_SCENARIOS.length - 1) {
      completePillar("kindness");
    }
  };

  const handleTransform = (i: number) => {
    if (transformed.includes(i)) return;
    sfx.success(soundEnabled);
    const next = [...transformed, i];
    setTransformed(next);
    if (next.length === REWRITE_ITEMS.length) {
      sfx.levelUp(soundEnabled);
      addXp(20, "Kindness Studio Complete!");
    }
  };

  return (
    <div>
      <PageHeader
        pillarId="kindness"
        eyebrow="Pillar 02 · Be Kind Online"
        title="Stop Cyberbullying — Become an Upstander"
        description="Behind every username is a real person. Practice choosing calm, empathetic actions that stop harassment cold."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { num: "01", title: "Pause & Don't Retaliate", desc: "Bullies seek angry reactions. Step back before replying." },
              { num: "02", title: "Screenshot Evidence", desc: "Save dates, handles, and messages before blocking." },
              { num: "03", title: "Block & Report", desc: "Use platform safety tools immediately to mute and report." },
              { num: "04", title: "Speak Up & Support", desc: "Check in privately with the target and tell a trusted adult." },
            ].map((s) => (
              <div key={s.num} className="neo-card rounded-xl p-4">
                <span className="font-mono text-xs font-bold text-[var(--coral)]">
                  STEP {s.num}
                </span>
                <h2 className="mt-1 font-display text-base font-extrabold">{s.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="neo-card rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="h-5 w-5 text-[var(--coral)]" />
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    Interactive Lab 02 · {current.platform}
                  </span>
                  <h2 className="font-display text-lg font-extrabold">
                    Upstander Response Simulator
                  </h2>
                </div>
              </div>
              <span
                className={`rounded-lg border-2 border-[var(--border)] px-2.5 py-1 font-mono text-xs font-bold ${
                  isDone ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                }`}
              >
                {isDone
                  ? "✓ Upstander Trained"
                  : `Scenario ${scenarioIdx + 1} / ${CYBER_SCENARIOS.length}`}
              </span>
            </div>

            <div className="mt-5 rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-5">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-[var(--text-muted)]">
                <MessageSquareWarning className="h-4 w-4 text-[var(--amber)]" />
                <span>{current.sender}</span>
              </div>
              <p className="mt-2 text-sm font-semibold leading-relaxed sm:text-base">
                {current.message}
              </p>
            </div>

            <div className="mt-4 grid gap-3">
              {current.choices.map((choice, idx) => {
                const isSelected = selectedChoice === idx;
                let style = "bg-[var(--surface-muted)]";
                if (selectedChoice !== null) {
                  if (isSelected && choice.quality === "good") style = "bg-[var(--mint-soft)]";
                  else if (isSelected && choice.quality !== "good") style = "bg-[var(--coral-soft)]";
                  else if (choice.quality === "good") style = "bg-[var(--mint-soft)] opacity-75";
                  else style = "bg-[var(--surface-muted)] opacity-55";
                }
                return (
                  <button
                    key={choice.text}
                    type="button"
                    disabled={selectedChoice !== null}
                    onClick={() => handleSelect(idx)}
                    className={`neo-btn min-h-[48px] rounded-xl px-4 py-3 text-left text-sm font-semibold ${style}`}
                  >
                    {choice.text}
                  </button>
                );
              })}
            </div>

            {selectedChoice !== null && (
              <div
                className={`mt-4 rounded-xl border-2 border-[var(--border)] p-4 text-sm ${
                  current.choices[selectedChoice].quality === "good"
                    ? "bg-[var(--mint-soft)]"
                    : "bg-[var(--amber-soft)]"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {current.choices[selectedChoice].quality === "good" ? (
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--mint)]" />
                  ) : (
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--amber)]" />
                  )}
                  <p className="leading-relaxed">
                    <strong>
                      {current.choices[selectedChoice].quality === "good"
                        ? "Upstander Choice: "
                        : "Consider This: "}
                    </strong>
                    {current.choices[selectedChoice].feedback}
                  </p>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold">
                    Score: {upstanderScore} / {CYBER_SCENARIOS.length}
                  </span>
                  {scenarioIdx < CYBER_SCENARIOS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        sfx.click(soundEnabled);
                        setScenarioIdx((p) => p + 1);
                        setSelectedChoice(null);
                      }}
                      className="neo-btn rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]"
                    >
                      Next Scenario →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        sfx.click(soundEnabled);
                        setScenarioIdx(0);
                        setSelectedChoice(null);
                        setUpstanderScore(0);
                      }}
                      className="neo-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface)] px-3.5 py-2 text-xs font-bold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Replay
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Extra Activity: Kindness Rewrite Studio */}
          <div className="neo-card mt-10 rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[var(--mint)]" />
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--mint)]">
                    Bonus Activity · +20 XP
                  </span>
                  <h2 className="font-display text-lg font-extrabold">
                    Kindness Rewrite Studio (Tap to Transform Harsh Comments)
                  </h2>
                </div>
              </div>
              <span className="rounded-lg border-2 border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs font-bold">
                {transformed.length} / {REWRITE_ITEMS.length} Rewritten
              </span>
            </div>

            <div className="mt-4 grid gap-3">
              {REWRITE_ITEMS.map((item, i) => {
                const done = transformed.includes(i);
                return (
                  <button
                    key={item.mean}
                    type="button"
                    onClick={() => handleTransform(i)}
                    className={`neo-btn rounded-xl p-4 text-left transition ${
                      done ? "bg-[var(--mint-soft)]" : "bg-[var(--coral-soft)]"
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold uppercase">
                      {done ? "✓ Constructive & Kind" : "✕ Harsh Comment — Tap to Rewrite"}
                    </span>
                    <p className="mt-1 text-sm font-bold">
                      {done ? item.kind : item.mean}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ChapterNav currentId="kindness" />
    </div>
  );
}
