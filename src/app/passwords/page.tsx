"use client";

import React, { useState } from "react";
import { KeyRound, Fingerprint, Layers, Copy, RefreshCw, HelpCircle } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";
import PageHeader from "@/components/PageHeader";
import ChapterNav from "@/components/ChapterNav";

const PASSPHRASE_WORDS = [
  "Cedar", "Orbit", "Lantern", "Coral", "Summit", "River", "Falcon",
  "Prism", "Meadow", "Comet", "Breeze", "Harbor", "Quartz", "Aurora",
  "Timber", "Velvet", "Canyon", "Nebula", "Willow", "Beacon",
];
const SYMBOLS = ["!", "@", "#", "$", "%", "&", "*"];

const MYTHS = [
  {
    q: "Myth or Fact: 'Adding ! at the end of password123 makes it strong.'",
    answer: "Myth",
    explain: "Hackers' cracking dictionaries automatically test common substitutions like ! and @ at the end.",
  },
  {
    q: "Myth or Fact: 'Four random words combined are stronger than 8 random symbols.'",
    answer: "Fact",
    explain: "Length multiplies security exponentially—a 20-character passphrase is far harder to brute-force.",
  },
];

function formatCrackTime(seconds: number): string {
  if (seconds < 1) return "Instant";
  if (seconds < 60) return `${Math.round(seconds)} sec`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} min`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hrs`;
  if (seconds < 31536000) return `${Math.round(seconds / 86400)} days`;
  const years = seconds / 31536000;
  if (years < 1000) return `${Math.round(years)} yrs`;
  if (years < 1e6) return `${Math.round(years / 1000)}K yrs`;
  if (years < 1e9) return `${Math.round(years / 1e6)}M yrs`;
  return "Centuries+";
}

export default function PasswordsPage() {
  const { completePillar, completedPillars, addXp, soundEnabled } = useResilience();
  const [pw, setPw] = useState("");
  const [copiedMsg, setCopiedMsg] = useState("");
  const [mythPicked, setMythPicked] = useState<Record<number, string>>({});

  const isDone = completedPillars.includes("passwords");

  const checks = {
    length: pw.length >= 12,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
    symbol: /[^A-Za-z0-9]/.test(pw),
    common:
      pw.length > 0 &&
      !/(1234|password|qwerty|admin|letmein|abc123|0000)/i.test(pw),
  };

  const passedCount = Object.values(checks).filter(Boolean).length;
  let pool = 0;
  if (checks.lower) pool += 26;
  if (checks.upper) pool += 26;
  if (checks.number) pool += 10;
  if (checks.symbol) pool += 32;
  if (pool === 0) pool = 10;

  const entropy = pw ? pw.length * Math.log2(pool) : 0;
  const guesses = Math.pow(2, Math.min(entropy, 120));
  const seconds = checks.common ? guesses / 1e10 : Math.min(guesses / 1e10, 5);

  let pwLabel = "Type a sample password...";
  let pwBarColor = "bg-[var(--surface-muted)]";

  if (pw) {
    if (!checks.common || entropy < 35) {
      pwLabel = "Weak — Easy to crack";
      pwBarColor = "bg-rose-500";
    } else if (entropy < 55 || passedCount < 5) {
      pwLabel = "Moderate — Add length";
      pwBarColor = "bg-amber-500";
    } else if (entropy < 75) {
      pwLabel = "Strong Defense";
      pwBarColor = "bg-blue-500";
    } else {
      pwLabel = "Fortress-Level Strong ✓";
      pwBarColor = "bg-emerald-500";
    }
  }

  const updatePassword = (nextVal: string) => {
    setPw(nextVal);
    const hasLen = nextVal.length >= 12;
    const score = [
      hasLen,
      /[A-Z]/.test(nextVal),
      /[a-z]/.test(nextVal),
      /[0-9]/.test(nextVal),
      /[^A-Za-z0-9]/.test(nextVal),
      nextVal.length > 0 &&
        !/(1234|password|qwerty|admin|letmein|abc123|0000)/i.test(nextVal),
    ].filter(Boolean).length;
    if (hasLen && score >= 5 && !isDone) completePillar("passwords");
  };

  const generatePassphrase = () => {
    sfx.success(soundEnabled);
    const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];
    const w1 = pick(PASSPHRASE_WORDS);
    let w2 = pick(PASSPHRASE_WORDS);
    while (w2 === w1) w2 = pick(PASSPHRASE_WORDS);
    let w3 = pick(PASSPHRASE_WORDS);
    while (w3 === w1 || w3 === w2) w3 = pick(PASSPHRASE_WORDS);
    const num = Math.floor(10 + Math.random() * 89);
    const sym = pick(SYMBOLS);
    updatePassword(`${w1}-${w2}-${num}${sym}${w3}`);
    setCopiedMsg("Generated strong passphrase");
    setTimeout(() => setCopiedMsg(""), 2400);
  };

  const copyPw = async () => {
    if (!pw) return;
    try {
      await navigator.clipboard.writeText(pw);
      sfx.click(soundEnabled);
      setCopiedMsg("Copied ✓");
      setTimeout(() => setCopiedMsg(""), 2000);
    } catch {
      setCopiedMsg("Press Ctrl+C to copy");
    }
  };

  const answerMyth = (idx: number, choice: string) => {
    if (mythPicked[idx]) return;
    const correct = choice === MYTHS[idx].answer;
    if (correct) {
      sfx.success(soundEnabled);
      addXp(10, "Myth Busted!");
    } else {
      sfx.error(soundEnabled);
    }
    setMythPicked((prev) => ({ ...prev, [idx]: choice }));
  };

  return (
    <div>
      <PageHeader
        pillarId="passwords"
        eyebrow="Pillar 05 · Protecting Your Accounts"
        title="Strong Passwords, Strong Defense"
        description="Combine long unique passphrases with Two-Factor Authentication (2FA) for rock-solid account security."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="neo-card rounded-2xl p-5 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--mint)]">
                    Interactive Lab 05
                  </span>
                  <h2 className="font-display text-lg font-extrabold sm:text-xl">
                    Password Strength &amp; Passphrase Studio
                  </h2>
                </div>
                <span
                  className={`rounded-lg border-2 border-[var(--border)] px-2.5 py-1 font-mono text-xs font-bold ${
                    isDone ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                  }`}
                >
                  {isDone ? "✓ Defense Ready" : "Test or generate"}
                </span>
              </div>

              <p className="mt-3 rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs font-medium text-[var(--text-muted)]">
                🔒 <strong>100% Local:</strong> Runs strictly inside your browser. Never type your real password on any test site.
              </p>

              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={pw}
                  onChange={(e) => updatePassword(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Type a sample password (e.g. Sun#River92!Owl)"
                  className="min-h-[44px] min-w-0 flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={copyPw}
                  className="neo-btn inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-xl bg-[var(--surface-muted)] px-3.5 py-2 text-xs font-bold"
                >
                  <Copy className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copy</span>
                </button>
              </div>

              <div className="mt-4">
                <div className="h-3 w-full overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--bg)]">
                  <div
                    className={`h-full transition-all duration-300 ${pwBarColor}`}
                    style={{ width: `${pw ? Math.round((passedCount / 6) * 100) : 0}%` }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <span>{pwLabel}</span>
                  <span className="font-mono text-[var(--text-muted)]">
                    {pw ? `Est. crack: ${formatCrackTime(seconds)}` : "—"}
                  </span>
                </div>
              </div>

              <ul className="mt-4 grid gap-2 text-xs font-semibold sm:grid-cols-2">
                {[
                  { key: "length", label: "At least 12 characters" },
                  { key: "upper", label: "Uppercase letter (A–Z)" },
                  { key: "lower", label: "Lowercase letter (a–z)" },
                  { key: "number", label: "Number (0–9)" },
                  { key: "symbol", label: "Special symbol (!@#$%)" },
                  { key: "common", label: "Avoids weak patterns" },
                ].map((c) => {
                  const ok = checks[c.key as keyof typeof checks];
                  return (
                    <li
                      key={c.key}
                      className={`flex items-center gap-2 ${
                        ok ? "text-[var(--mint)]" : "text-[var(--text-muted)]"
                      }`}
                    >
                      <span className="font-mono">{ok ? "✓" : "○"}</span>
                      {c.label}
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={generatePassphrase}
                  className="neo-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--mint)] px-4 py-2 text-xs font-bold text-slate-950"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Generate Passphrase
                </button>
                {copiedMsg && (
                  <span className="font-mono text-xs font-bold text-[var(--mint)]">
                    {copiedMsg}
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {[
                {
                  icon: KeyRound,
                  title: "Passphrases Beat Short Tricks",
                  desc: "Four unrelated words plus a number and symbol (Cedar-Orbit-74!Lantern) are easy to remember and take centuries to crack.",
                },
                {
                  icon: Fingerprint,
                  title: "Turn On 2FA / Passkeys",
                  desc: "Two-Factor Authentication blocks attackers even if your password is exposed in a data breach.",
                },
                {
                  icon: Layers,
                  title: "Never Reuse Passwords",
                  desc: "Use a unique login for every site—attackers automatically test leaked gaming passwords on email and school accounts.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="neo-card flex items-start gap-3.5 rounded-xl p-5"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--mint-soft)] text-[var(--mint)]">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-extrabold">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Extra Activity: Password Myth-Buster */}
          <div className="neo-card mt-10 rounded-2xl p-5 sm:p-7">
            <div className="flex items-center gap-2.5 border-b-2 border-[var(--border)] pb-4">
              <HelpCircle className="h-5 w-5 text-[var(--accent)]" />
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                  Bonus Activity · +10 XP each
                </span>
                <h2 className="font-display text-lg font-extrabold">Password Myth-Buster</h2>
              </div>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {MYTHS.map((m, idx) => {
                const chosen = mythPicked[idx];
                return (
                  <div
                    key={m.q}
                    className="rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                  >
                    <p className="text-sm font-bold">{m.q}</p>
                    <div className="mt-3 flex gap-2.5">
                      {["Myth", "Fact"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          disabled={Boolean(chosen)}
                          onClick={() => answerMyth(idx, opt)}
                          className={`neo-btn rounded-lg px-4 py-1.5 text-xs font-bold ${
                            chosen === opt
                              ? opt === m.answer
                                ? "bg-[var(--mint-soft)]"
                                : "bg-[var(--coral-soft)]"
                              : "bg-[var(--surface)]"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {chosen && (
                      <p className="mt-2.5 text-xs font-semibold text-[var(--text-soft)]">
                        {chosen === m.answer ? "✓ Correct! " : `✕ It's a ${m.answer}. `}
                        {m.explain}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ChapterNav currentId="passwords" />
    </div>
  );
}
