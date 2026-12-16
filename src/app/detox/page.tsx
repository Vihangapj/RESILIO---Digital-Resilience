"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Wind, Play, Pause, RotateCcw, Shuffle, Clock, Gamepad2, Activity } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";
import PageHeader from "@/components/PageHeader";
import ChapterNav from "@/components/ChapterNav";

const OFFLINE_IDEAS = [
  "Step outside, notice 5 things you can see and 3 things you can hear without checking your phone.",
  "Drink a full glass of water and stretch your neck, shoulders, and wrists for 5 minutes.",
  "Sketch a quick doodle or write 3 things you're grateful for in a paper notebook.",
  "Read 10 pages of a physical book with your phone left in another room.",
  "Have a 15-minute phone-free chat or board game round with family or friends.",
  "Tidy your study desk and set up a dedicated 'phone parking spot' away from your bed.",
  "Go for a brisk 15-minute walk without earbuds and let your mind wander.",
];

const BREATH_PHASES = [
  { label: "Inhale", scale: 1.18 },
  { label: "Hold", scale: 1.18 },
  { label: "Exhale", scale: 0.86 },
  { label: "Hold", scale: 0.86 },
];

const FATIGUE_CHECKS = [
  "I open a social app seconds after closing it without thinking.",
  "I feel drained or compare myself to others after scrolling.",
  "My eyes feel dry or tired at night from bright screens.",
  "I check notifications immediately when I wake up or during meals.",
];

export default function DetoxPage() {
  const { completePillar, completedPillars, soundEnabled } = useResilience();
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(60);
  const [elapsed, setElapsed] = useState(0);
  const [ideaIdx, setIdeaIdx] = useState(0);
  const [fatigueFlags, setFatigueFlags] = useState<number[]>([]);

  const isDone = completedPillars.includes("detox");

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          setRunning(false);
          completePillar("detox");
          return 0;
        }
        return prev - 1;
      });
      setElapsed((prev) => {
        const next = prev + 1;
        if (next >= 16) completePillar("detox");
        return next;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [running, completePillar]);

  const currentPhase =
    !running && elapsed === 0
      ? { label: "Ready", scale: 0.96 }
      : remaining === 0
      ? { label: "Refreshed ✓", scale: 1.0 }
      : BREATH_PHASES[Math.floor(elapsed / 4) % 4];

  const toggleFatigue = (i: number) => {
    sfx.click(soundEnabled);
    setFatigueFlags((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  return (
    <div>
      <PageHeader
        pillarId="detox"
        eyebrow="Pillar 06 · Digital Detox"
        title="Taking a Break for Your Mind"
        description="Constant notifications and comparison feeds drain your mental battery. Stepping offline intentionally restores creativity, calm, and focus."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="neo-card flex flex-col items-center rounded-2xl p-5 text-center sm:p-7 lg:col-span-6">
              <div className="flex w-full flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4 text-left">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    Interactive Lab 06
                  </span>
                  <h2 className="font-display text-lg font-extrabold sm:text-xl">
                    1-Minute Mindful Screen Reset
                  </h2>
                </div>
                <span
                  className={`rounded-lg border-2 border-[var(--border)] px-2.5 py-1 font-mono text-xs font-bold ${
                    isDone ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                  }`}
                >
                  {isDone ? "✓ Reset Complete" : "4-4-4-4 Breathing"}
                </span>
              </div>

              <div className="my-8 flex h-44 items-center justify-center">
                <motion.div
                  animate={{ scale: currentPhase.scale }}
                  transition={{ duration: 3.6, ease: "easeInOut" }}
                  className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-2 border-[var(--border)] bg-[var(--accent-soft)] shadow-[4px_4px_0px_var(--shadow-color)]"
                >
                  <Wind className="mb-1 h-4 w-4 text-[var(--accent)]" />
                  <span className="font-display text-lg font-extrabold">
                    {currentPhase.label}
                  </span>
                  <span className="font-mono text-xs font-bold text-[var(--accent)]">
                    00:{String(remaining).padStart(2, "0")}
                  </span>
                </motion.div>
              </div>

              <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                Follow Box Breathing (4s Inhale · 4s Hold · 4s Exhale · 4s Hold). Complete one 16-second cycle to unlock your Detox badge.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    sfx.click(soundEnabled);
                    if (remaining === 0) {
                      setRemaining(60);
                      setElapsed(0);
                    }
                    setRunning((p) => !p);
                  }}
                  className="neo-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-[var(--accent-ink)]"
                >
                  {running ? (
                    <>
                      <Pause className="h-4 w-4" /> Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4" />{" "}
                      {remaining < 60 && remaining > 0 ? "Resume" : "Start Breathing"}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfx.click(soundEnabled);
                    setRunning(false);
                    setRemaining(60);
                    setElapsed(0);
                  }}
                  className="neo-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--surface-muted)] px-4 py-2 text-sm font-bold"
                >
                  <RotateCcw className="h-4 w-4" /> Reset
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-6">
              <div className="neo-card rounded-2xl p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-[var(--accent)]">
                      Offline Recharge Idea
                    </span>
                    <h3 className="mt-0.5 font-display text-lg font-extrabold">
                      15-Minute Screen-Free Activity
                    </h3>
                  </div>
                  <Link
                    href="/arcade"
                    className="neo-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--amber-soft)] px-2.5 py-1 font-mono text-xs font-bold"
                  >
                    <Gamepad2 className="h-3.5 w-3.5 text-[var(--amber)]" /> Play Detox Game
                  </Link>
                </div>

                <div className="mt-3 rounded-xl border-2 border-dashed border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-sm font-medium leading-relaxed">
                  {OFFLINE_IDEAS[ideaIdx]}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    sfx.flip(soundEnabled);
                    setIdeaIdx((p) => (p + 1) % OFFLINE_IDEAS.length);
                  }}
                  className="neo-btn mt-3.5 inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[var(--surface-muted)] px-4 py-2 text-xs font-bold"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[var(--accent)]" /> Shuffle Activity
                </button>
              </div>

              {/* Extra Activity: Interactive Digital Fatigue Self-Check */}
              <div className="neo-card rounded-2xl p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Activity className="h-4 w-4 text-[var(--amber)]" />
                    <h3 className="font-display text-base font-extrabold sm:text-lg">
                      Quick Digital Fatigue Check
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                    {fatigueFlags.length}/4
                  </span>
                </div>

                <div className="mt-3 grid gap-2">
                  {FATIGUE_CHECKS.map((text, i) => {
                    const active = fatigueFlags.includes(i);
                    return (
                      <button
                        key={text}
                        type="button"
                        onClick={() => toggleFatigue(i)}
                        className={`neo-btn rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold ${
                          active ? "bg-[var(--amber-soft)]" : "bg-[var(--surface-muted)]"
                        }`}
                      >
                        {active ? "⚠ " : "○ "}
                        {text}
                      </button>
                    );
                  })}
                </div>

                <p className="mt-3 text-xs font-bold text-[var(--text-soft)]">
                  <Clock className="mr-1 inline h-3.5 w-3.5 text-[var(--accent)]" />
                  {fatigueFlags.length >= 2
                    ? "Recommendation: Try a 30-minute screen-free break right now using one idea above!"
                    : "Looking good! Keep taking regular 20-20-20 breaks."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ChapterNav currentId="detox" />
    </div>
  );
}
