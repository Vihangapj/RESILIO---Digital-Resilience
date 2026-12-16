"use client";

import React, { useState } from "react";
import { Sun, Moon, BellOff, Check, Sparkles } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";
import PageHeader from "@/components/PageHeader";
import ChapterNav from "@/components/ChapterNav";

const OFFLINE_SWAPS = [
  { id: "s1", label: "Keep phones off the dining table during family meals" },
  { id: "s2", label: "Use grayscale mode after 9:00 PM to reduce doomscrolling" },
  { id: "s3", label: "Wait 20 minutes after waking up before checking social apps" },
  { id: "s4", label: "Use a real alarm clock instead of sleeping next to my phone" },
];

export default function BalancePage() {
  const { completePillar, completedPillars, addXp, soundEnabled } = useResilience();
  const [study, setStudy] = useState(3);
  const [social, setSocial] = useState(2);
  const [gaming, setGaming] = useState(1.5);
  const [sleep, setSleep] = useState(8);
  const [swaps, setSwaps] = useState<string[]>([]);

  const isDone = completedPillars.includes("balance");
  const totalUsed = study + social + gaming + sleep;
  const offline = Math.max(0, 24 - totalUsed);
  const scale = totalUsed > 24 ? totalUsed : 24;
  const recreational = social + gaming;

  const handleSlider = (setter: (v: number) => void, val: number) => {
    setter(val);
    if (!isDone) completePillar("balance");
  };

  const toggleSwap = (id: string) => {
    sfx.click(soundEnabled);
    setSwaps((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      const next = [...prev, id];
      if (next.length === 3) {
        sfx.levelUp(soundEnabled);
        addXp(20, "Healthy Swap Plan Ready!");
      }
      return next;
    });
  };

  let tone: "good" | "warn" | "bad" = "good";
  let headline = "Well-Balanced Digital Day ✓";
  let advice = `Healthy rhythm: ${sleep.toFixed(1)}h sleep, ${recreational.toFixed(1)}h leisure screens, and ${offline.toFixed(1)}h offline life.`;

  if (totalUsed > 24) {
    tone = "bad";
    headline = `Exceeds 24 Hours (${totalUsed.toFixed(1)}h)`;
    advice =
      "Your scheduled activities exceed 24 hours—trim recreational scrolling to protect sleep and offline rest.";
  } else if (sleep < 8) {
    tone = "warn";
    headline = "Protect Your Sleep";
    advice =
      "Students thrive on 8–9 hours of rest. Try docking your phone away from your bed 45 minutes before sleep.";
  } else if (recreational > 4) {
    tone = recreational > 6 ? "bad" : "warn";
    headline = "High Leisure Screen Load";
    advice = `${recreational.toFixed(1)}h of leisure screens is high. Daily app timers free up hours for sports, hobbies, and rest.`;
  } else if (offline < 4) {
    tone = "warn";
    headline = "Add More Offline Time";
    advice =
      "Aim to keep at least 4+ screen-free hours for meals, movement, and in-person connection.";
  }

  return (
    <div>
      <PageHeader
        pillarId="balance"
        eyebrow="Pillar 03 · Healthy Habits"
        title="Balance Your Screen Time"
        description="Not all screen time is equal—learning and creating differ from endless scrolling. Design intentional boundaries for sleep, eyesight, and focus."
        imageSrc="/images/balance-detox.jpg"
        imageAlt="Translucent prism symbolizing balance between digital and natural life"
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="neo-card rounded-2xl p-5 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    Interactive Lab 03
                  </span>
                  <h2 className="font-display text-lg font-extrabold sm:text-xl">
                    24-Hour Screen &amp; Sleep Visualizer
                  </h2>
                </div>
                <span
                  className={`rounded-lg border-2 border-[var(--border)] px-2.5 py-1 font-mono text-xs font-bold ${
                    isDone ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                  }`}
                >
                  {isDone ? "✓ Checked" : "Adjust sliders"}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {[
                  { label: "Study & Creative Tech", val: study, set: setStudy, min: 0, max: 10, dot: "bg-blue-500" },
                  { label: "Social Media & Short Video", val: social, set: setSocial, min: 0, max: 10, dot: "bg-rose-500" },
                  { label: "Gaming & Streaming", val: gaming, set: setGaming, min: 0, max: 10, dot: "bg-amber-500" },
                  { label: "Nightly Sleep", val: sleep, set: setSleep, min: 3, max: 12, dot: "bg-violet-500" },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
                      <span className="flex items-center gap-2 font-bold">
                        <span className={`h-3 w-3 rounded-full border border-[var(--border)] ${item.dot}`} />
                        {item.label}
                      </span>
                      <span className="font-mono font-bold text-[var(--accent)]">
                        {item.val.toFixed(1)} hrs
                      </span>
                    </div>
                    <input
                      type="range"
                      min={item.min}
                      max={item.max}
                      step={0.5}
                      value={item.val}
                      onChange={(e) =>
                        handleSlider(item.set, parseFloat(e.target.value))
                      }
                      className="resilio-slider"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t-2 border-[var(--border)] pt-4">
                <div className="mb-2 flex items-center justify-between font-mono text-xs font-bold">
                  <span>24-Hour Distribution</span>
                  <span className="text-[var(--mint)]">
                    {totalUsed > 24
                      ? `Over by ${(totalUsed - 24).toFixed(1)}h`
                      : `${offline.toFixed(1)} hrs offline`}
                  </span>
                </div>
                <div className="flex h-4 w-full overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--bg)]">
                  <div className="h-full bg-blue-500 transition-all duration-300" style={{ width: `${(study / scale) * 100}%` }} />
                  <div className="h-full bg-rose-500 transition-all duration-300" style={{ width: `${(social / scale) * 100}%` }} />
                  <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${(gaming / scale) * 100}%` }} />
                  <div className="h-full bg-violet-500 transition-all duration-300" style={{ width: `${(sleep / scale) * 100}%` }} />
                  <div className="h-full bg-emerald-500 transition-all duration-300" style={{ width: `${(offline / scale) * 100}%` }} />
                </div>
              </div>

              <div
                className={`mt-4 rounded-xl border-2 border-[var(--border)] p-4 text-sm ${
                  tone === "good"
                    ? "bg-[var(--mint-soft)]"
                    : tone === "warn"
                    ? "bg-[var(--amber-soft)]"
                    : "bg-[var(--coral-soft)]"
                }`}
              >
                <p className="font-display font-extrabold">{headline}</p>
                <p className="mt-1 text-xs leading-relaxed sm:text-sm">{advice}</p>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {[
                {
                  icon: Sun,
                  tag: "EYE CARE",
                  title: "The 20–20–20 Rule",
                  desc: "Every 20 minutes, look at something 20 feet away for 20 seconds to relax eye muscles and prevent digital eye strain.",
                },
                {
                  icon: Moon,
                  tag: "SLEEP HYGIENE",
                  title: "45-Minute Digital Sunset",
                  desc: "Charge your phone outside your bed area 45 minutes before sleep so melatonin can rise naturally.",
                },
                {
                  icon: BellOff,
                  tag: "FOCUS CONTROL",
                  title: "Mute Non-Human Pings",
                  desc: "Turn off streak reminders, likes, and promotional pings so you open apps by choice—not by reflex.",
                },
              ].map((card) => (
                <div key={card.title} className="neo-card rounded-xl p-5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--amber-soft)] text-[var(--amber)]">
                      <card.icon className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-[11px] font-bold tracking-widest text-[var(--text-muted)]">
                      {card.tag}
                    </span>
                  </div>
                  <h3 className="mt-2.5 font-display text-base font-extrabold">{card.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {card.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Extra Activity: Screen-Free Swap Picker */}
          <div className="neo-card mt-10 rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
              <div className="flex items-center gap-2.5">
                <Sparkles className="h-5 w-5 text-[var(--amber)]" />
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--amber)]">
                    Bonus Activity · +20 XP
                  </span>
                  <h2 className="font-display text-lg font-extrabold">
                    Pick 3 Healthy Screen-Free Swaps for This Week
                  </h2>
                </div>
              </div>
              <span className="rounded-lg border-2 border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs font-bold">
                {swaps.length} / 3 Chosen
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {OFFLINE_SWAPS.map((swap) => {
                const picked = swaps.includes(swap.id);
                return (
                  <button
                    key={swap.id}
                    type="button"
                    onClick={() => toggleSwap(swap.id)}
                    className={`neo-btn flex items-center gap-3 rounded-xl p-4 text-left text-sm font-semibold ${
                      picked ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-[var(--border)] ${
                        picked ? "bg-[var(--mint)] text-slate-950" : "bg-[var(--surface)]"
                      }`}
                    >
                      {picked && <Check className="h-3.5 w-3.5" />}
                    </span>
                    <span>{swap.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ChapterNav currentId="balance" />
    </div>
  );
}
