"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Award, Printer, Copy, Check, ArrowRight, Zap } from "lucide-react";
import { useResilience, PILLAR_ROUTES } from "@/context/ResilienceContext";
import PageHeader from "@/components/PageHeader";

export default function PledgePage() {
  const {
    completedPillars,
    xp,
    level,
    rankTitle,
    pledgeName,
    setPledgeName,
    pledgeSchool,
    setPledgeSchool,
  } = useResilience();

  const [copyStatus, setCopyStatus] = useState("");
  const [formattedDate, setFormattedDate] = useState("");

  useEffect(() => {
    setFormattedDate(
      new Date().toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    );
  }, []);

  const displayName = pledgeName.trim() || "A Resilient Digital Citizen";
  const displaySchool =
    pledgeSchool.trim() || "Navigating the digital world with wisdom & kindness";

  const handleCopy = async () => {
    const text =
      `Digital Resilience Pledge — ${displayName} (${completedPillars.length}/6 Labs · ${xp} XP)\n` +
      `1. Protect my privacy and follow my digital safety rules.\n` +
      `2. Be kind online and stand up against cyberbullying.\n` +
      `3. Balance screen time, sleep, and offline life.\n` +
      `4. Think before I click and verify claims before sharing.\n` +
      `5. Protect my accounts with strong passphrases and 2FA.\n` +
      `6. Take mindful digital detox breaks for my mind.`;

    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Pledge copied to clipboard ✓");
      setTimeout(() => setCopyStatus(""), 2500);
    } catch {
      setCopyStatus("Use Print / Save as PDF to export your card.");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="Resilience Passport & Certificate"
        title="Your Digital Resilience Pledge"
        description="Track your progress across all six modules, view your earned XP rank, and personalize your printable Digital Resilience Pledge Certificate."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Passport Summary Strip */}
          <div className="mb-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
            {PILLAR_ROUTES.map((p) => {
              const done = completedPillars.includes(p.id);
              return (
                <Link
                  key={p.id}
                  href={p.href}
                  className={`neo-btn flex items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-bold ${
                    done ? "bg-[var(--mint-soft)]" : "bg-[var(--surface)]"
                  }`}
                >
                  <span>
                    <span className="mr-1.5 font-mono opacity-70">{p.num}</span>
                    {p.shortName}
                  </span>
                  {done ? (
                    <Check className="h-3.5 w-3.5 text-[var(--mint)]" />
                  ) : (
                    <ArrowRight className="h-3 w-3 opacity-50" />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="grid items-start gap-8 lg:grid-cols-12">
            <div className="neo-card rounded-2xl p-5 sm:p-7 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between rounded-xl border-2 border-[var(--border)] bg-[var(--amber-soft)] px-3.5 py-2.5 font-mono text-xs font-bold">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="h-4 w-4 text-[var(--amber)]" /> Lv.{level} · {rankTitle}
                </span>
                <span>{xp} XP</span>
              </div>

              <h2 className="font-display text-lg font-extrabold">Personalize Your Card</h2>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="pledge-name"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="pledge-name"
                    type="text"
                    maxLength={40}
                    value={pledgeName}
                    onChange={(e) => setPledgeName(e.target.value)}
                    placeholder="Enter your name"
                    className="min-h-[44px] w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="pledge-school"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                  >
                    School / Grade (Optional)
                  </label>
                  <input
                    id="pledge-school"
                    type="text"
                    maxLength={50}
                    value={pledgeSchool}
                    onChange={(e) => setPledgeSchool(e.target.value)}
                    placeholder="e.g., Grade 10 · Colombo"
                    className="min-h-[44px] w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="neo-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)]"
                >
                  <Printer className="h-4 w-4" /> Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="neo-btn inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--surface-muted)] px-5 py-2.5 text-sm font-bold"
                >
                  <Copy className="h-4 w-4" /> Copy Text
                </button>
              </div>

              {copyStatus && (
                <p className="mt-3 font-mono text-xs font-bold text-[var(--mint)]">
                  {copyStatus}
                </p>
              )}
            </div>

            <div
              id="pledge-certificate"
              className="neo-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                  <Award className="h-4 w-4" /> Official Digital Resilience Pledge
                </span>
                <span className="rounded-lg border-2 border-[var(--border)] bg-[var(--mint-soft)] px-2.5 py-1 font-mono text-xs font-bold">
                  {completedPillars.length} / 6 Labs · {xp} XP
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-extrabold sm:text-3xl">
                I, <span className="text-[var(--accent)]">{displayName}</span>, pledge to:
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                {displaySchool}
              </p>

              <ul className="mt-5 space-y-2 text-sm text-[var(--text-soft)]">
                <li>• Guard my privacy and follow my personal digital safety rules.</li>
                <li>• Treat everyone with empathy and act as an Upstander against cyberbullying.</li>
                <li>• Protect my sleep and balance daily screen time with offline life.</li>
                <li>• Pause and verify information using S.I.F.T. before clicking or sharing.</li>
                <li>• Secure my accounts with long unique passphrases and 2FA.</li>
                <li>• Take mindful offline breaks to keep my mind calm and focused.</li>
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {PILLAR_ROUTES.map((p) => {
                  const earned = completedPillars.includes(p.id);
                  return (
                    <span
                      key={p.id}
                      className={`inline-flex items-center gap-1 rounded-lg border-2 px-2.5 py-1 font-mono text-xs font-bold ${
                        earned
                          ? "border-[var(--border)] bg-[var(--mint-soft)]"
                          : "border-dashed border-[var(--border-subtle)] text-[var(--text-muted)]"
                      }`}
                    >
                      {earned && <Check className="h-3 w-3 text-[var(--mint)]" />}
                      {p.num} {p.shortName}
                    </span>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between border-t-2 border-[var(--border-subtle)] pt-4 text-xs font-semibold text-[var(--text-muted)]">
                <span className="font-display font-extrabold">RESILIO · Digital Resilience</span>
                <span className="font-mono">{formattedDate}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
