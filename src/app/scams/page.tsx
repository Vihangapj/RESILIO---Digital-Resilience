"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, X, RotateCcw, Gamepad2, SearchCheck } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";
import PageHeader from "@/components/PageHeader";
import ChapterNav from "@/components/ChapterNav";

const SCAM_CASES = [
  {
    type: "SMS Alert",
    sender: "+94-70-001-9921",
    subject: "URGENT: Your School Email Will Be Deleted in 2 Hours!",
    body: "Dear Student, your account failed verification. Click immediately and enter your password + OTP code to avoid permanent deletion.",
    link: "http://school-verify-login-fast.xyz/reset",
    verdict: "scam" as const,
    explanation:
      'Classic phishing. Red flags: 2-hour panic deadline, asking for your password/OTP, and a suspicious ".xyz" domain.',
  },
  {
    type: "Viral Social Post",
    sender: "@DailyShockNews99",
    subject: "BREAKING: All School Exams Cancelled Forever Starting Tomorrow!!",
    body: "Share this with 15 friends right now!! My cousin heard it from someone. Mainstream news isn't reporting it yet!!",
    link: "Source: Cropped unverified screenshot",
    verdict: "scam" as const,
    explanation:
      'Fake news hoax. Red flags: ALL-CAPS shock headline, "share with 15 friends" chain pressure, and zero official confirmation.',
  },
  {
    type: "Competition Notice",
    sender: "devibalikaictsociety@gmail.com",
    subject: "Web Development Competition — Submission Guidelines",
    body: "Participants are reminded to host their original website on GitHub Pages, Netlify, or Vercel and email the live link with their README documentation before the deadline.",
    link: "No password, OTP, or payment requested",
    verdict: "legit" as const,
    explanation:
      "Legitimate notice. Matches official competition instructions and never asks for passwords, OTPs, or payments.",
  },
  {
    type: "Direct Message (DM)",
    sender: "@Free_Robux_Gems_Official",
    subject: "CONGRATS! You Won 10,000 Free Game Coins!",
    body: "You were randomly picked! Sign in with your game username and email password on our partner page within 10 minutes to claim your prize.",
    link: "https://claim-free-coins-bonus.ru/login",
    verdict: "scam" as const,
    explanation:
      'Account-stealing scam. "Too good to be true" prizes + asking for your login on an external link are credential traps.',
  },
];

const RED_FLAGS = [
  { id: "rf1", label: "Artificial Urgency ('Act in 10 minutes or lose your account!')" },
  { id: "rf2", label: "Requests for OTP codes, passwords, or gift cards" },
  { id: "rf3", label: "Lookalike domains (e.g. g00gle.com, paypa1.ru, .xyz)" },
  { id: "rf4", label: "Generic greeting ('Dear Customer') instead of your real name" },
];

export default function ScamsPage() {
  const { completePillar, completedPillars, addXp, soundEnabled } = useResilience();
  const [scamIdx, setScamIdx] = useState(0);
  const [picked, setPicked] = useState<"legit" | "scam" | null>(null);
  const [score, setScore] = useState(0);
  const [inspected, setInspected] = useState<string[]>([]);

  const isDone = completedPillars.includes("scams");
  const current = SCAM_CASES[scamIdx];

  const handleVerdict = (v: "legit" | "scam") => {
    if (picked !== null) return;
    setPicked(v);
    if (v === current.verdict) {
      sfx.success(soundEnabled);
      setScore((p) => p + 1);
      addXp(10, "Scam Spotted!");
    } else {
      sfx.error(soundEnabled);
    }
    if (scamIdx === SCAM_CASES.length - 1) completePillar("scams");
  };

  const toggleFlag = (id: string) => {
    sfx.click(soundEnabled);
    setInspected((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === RED_FLAGS.length) {
        sfx.levelUp(soundEnabled);
        addXp(15, "Red-Flag Inspector!");
      }
      return next;
    });
  };

  return (
    <div>
      <PageHeader
        pillarId="scams"
        eyebrow="Pillar 04 · Think Before You Click"
        title="Spotting Fake News & Scams"
        description="Scammers and misinformation rely on urgency, fear, or excitement to make you act before you think. Use the S.I.F.T. method to verify before you click or share."
        imageSrc="/images/scams-passwords.jpg"
        imageAlt="Optical filter lens deflecting cyber threats"
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { letter: "S", title: "Stop", desc: "Pause when a post triggers panic, anger, or urgent deadlines." },
              { letter: "I", title: "Investigate", desc: "Inspect the sender email, domain spelling, and source." },
              { letter: "F", title: "Find Coverage", desc: "Check if multiple trusted, independent outlets confirm it." },
              { letter: "T", title: "Trace Claims", desc: "Find the original source instead of cropped screenshots." },
            ].map((item) => (
              <div key={item.letter} className="neo-card rounded-xl p-4">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--violet-soft)] font-display text-base font-extrabold text-[var(--violet)]">
                  {item.letter}
                </span>
                <h2 className="mt-2.5 font-display text-base font-extrabold">{item.title}</h2>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="neo-card rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
              <div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--violet)]">
                  Interactive Lab 04
                </span>
                <h2 className="font-display text-lg font-extrabold sm:text-xl">
                  Spot the Scam &amp; Fake News Challenge
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href="/arcade"
                  className="neo-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1 font-mono text-xs font-bold"
                >
                  <Gamepad2 className="h-3.5 w-3.5 text-[var(--amber)]" /> Play 30s Radar
                </Link>
                <span
                  className={`rounded-lg border-2 border-[var(--border)] px-2.5 py-1 font-mono text-xs font-bold ${
                    isDone ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                  }`}
                >
                  {isDone
                    ? `✓ Done (${score}/${SCAM_CASES.length})`
                    : `Case ${scamIdx + 1}/${SCAM_CASES.length}`}
                </span>
              </div>
            </div>

            <div className="mt-5 rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[var(--border)] pb-2.5">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--amber)]">
                  {current.type}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)] break-all">
                  {current.sender}
                </span>
              </div>
              <h3 className="mt-3 font-display text-base font-extrabold sm:text-lg">
                {current.subject}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-soft)]">
                {current.body}
              </p>
              <div className="mt-3 rounded-lg border-2 border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs font-semibold text-[var(--accent)] break-all">
                {current.link}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                disabled={picked !== null}
                onClick={() => handleVerdict("legit")}
                className="neo-btn inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--mint-soft)] px-5 py-2.5 text-sm font-extrabold disabled:opacity-50"
              >
                <Check className="h-4 w-4 text-[var(--mint)]" /> Looks Legitimate
              </button>
              <button
                type="button"
                disabled={picked !== null}
                onClick={() => handleVerdict("scam")}
                className="neo-btn inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--coral-soft)] px-5 py-2.5 text-sm font-extrabold disabled:opacity-50"
              >
                <X className="h-4 w-4 text-[var(--coral)]" /> Scam / Fake News
              </button>
            </div>

            {picked !== null && (
              <div
                className={`mt-4 rounded-xl border-2 border-[var(--border)] p-4 text-sm ${
                  picked === current.verdict ? "bg-[var(--mint-soft)]" : "bg-[var(--coral-soft)]"
                }`}
              >
                <p className="leading-relaxed">
                  <strong>
                    {picked === current.verdict ? "Correct ✓ — " : "Missed It ✕ — "}
                  </strong>
                  {current.explanation}
                </p>
                <div className="mt-3">
                  {scamIdx < SCAM_CASES.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => {
                        sfx.click(soundEnabled);
                        setScamIdx((p) => p + 1);
                        setPicked(null);
                      }}
                      className="neo-btn rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-ink)]"
                    >
                      Next Message →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        sfx.click(soundEnabled);
                        setScamIdx(0);
                        setPicked(null);
                        setScore(0);
                      }}
                      className="neo-btn inline-flex items-center gap-1.5 rounded-xl bg-[var(--surface)] px-3.5 py-2 text-xs font-bold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Play Again
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Extra Activity: Phishing Red-Flag Checklist */}
          <div className="neo-card mt-10 rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
              <div className="flex items-center gap-2.5">
                <SearchCheck className="h-5 w-5 text-[var(--violet)]" />
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--violet)]">
                    Bonus Activity · +15 XP
                  </span>
                  <h2 className="font-display text-lg font-extrabold">
                    4 Classic Phishing Red Flags (Tap Each to Inspect)
                  </h2>
                </div>
              </div>
              <span className="rounded-lg border-2 border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs font-bold">
                {inspected.length} / {RED_FLAGS.length} Inspected
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {RED_FLAGS.map((rf) => {
                const ok = inspected.includes(rf.id);
                return (
                  <button
                    key={rf.id}
                    type="button"
                    onClick={() => toggleFlag(rf.id)}
                    className={`neo-btn flex items-center gap-3 rounded-xl p-4 text-left text-sm font-semibold ${
                      ok ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                    }`}
                  >
                    <span className="font-mono text-base">{ok ? "✓" : "🔍"}</span>
                    <span>{rf.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ChapterNav currentId="scams" />
    </div>
  );
}
