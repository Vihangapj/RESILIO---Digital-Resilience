"use client";

import React, { useState } from "react";
import { Lock, EyeOff, Wifi, Plus, Check, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";
import PageHeader from "@/components/PageHeader";
import ChapterNav from "@/components/ChapterNav";

const PRIVACY_AUDIT_ITEMS = [
  { id: "a1", app: "Social Profiles", task: "Switch account from Public to Private / Friends-Only" },
  { id: "a2", app: "Camera & Photos", task: "Turn OFF GPS location tagging on camera & posts" },
  { id: "a3", app: "Messaging Apps", task: "Hide 'Last Seen', phone number, and profile photo from strangers" },
  { id: "a4", app: "Connected Apps", task: "Revoke third-party games/quizzes linked to your Google or social login" },
];

export default function SafetyPage() {
  const { rules, toggleRule, addRule, completedPillars, addXp, soundEnabled } = useResilience();
  const [customRule, setCustomRule] = useState("");
  const [auditDone, setAuditDone] = useState<string[]>([]);

  const checkedCount = rules.filter((r) => r.checked).length;
  const isDone = completedPillars.includes("safety");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customRule.trim();
    if (!trimmed) return;
    addRule(trimmed);
    setCustomRule("");
  };

  const toggleAudit = (id: string) => {
    sfx.click(soundEnabled);
    setAuditDone((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      const next = [...prev, id];
      if (next.length === PRIVACY_AUDIT_ITEMS.length) {
        sfx.levelUp(soundEnabled);
        addXp(20, "Privacy Audit Complete!");
      }
      return next;
    });
  };

  return (
    <div>
      <PageHeader
        pillarId="safety"
        eyebrow="Pillar 01 · Staying Safe Online"
        title="My Digital Rules"
        description="Your digital footprint lasts far longer than a single post. Build clear personal boundaries to protect your identity, location, and future."
        imageSrc="/images/safety-kindness.jpg"
        imageAlt="Protective glass dome representing online safety"
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <h2 className="font-display text-xl font-extrabold">Core Safety Principles</h2>
              {[
                {
                  icon: Lock,
                  title: "Guard Personal Info (PII)",
                  desc: "Never share your home address, school timetable, phone number, or ID details publicly. Even uniform badges or street signs in photos can reveal your location.",
                },
                {
                  icon: EyeOff,
                  title: "Think Before Every Upload",
                  desc: "Screenshots last forever even on 'disappearing' chats. Ask yourself: 'Would I be comfortable if my teacher or future university saw this?'",
                },
                {
                  icon: Wifi,
                  title: "Stay Cautious on Public Wi-Fi",
                  desc: "Open café or mall Wi-Fi networks can be snooped on. Avoid entering passwords or banking details on public hotspots without a trusted connection.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="neo-card flex items-start gap-3.5 rounded-xl p-4"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-base font-bold">{item.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="neo-card rounded-2xl p-5 sm:p-7 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    Interactive Lab 01
                  </span>
                  <h2 className="font-display text-lg font-extrabold sm:text-xl">
                    Personal Digital Rules Builder
                  </h2>
                </div>
                <span
                  className={`rounded-lg border-2 border-[var(--border)] px-2.5 py-1 font-mono text-xs font-bold ${
                    isDone ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                  }`}
                >
                  {isDone ? `✓ ${checkedCount} Active` : `${checkedCount}/3 selected`}
                </span>
              </div>

              <p className="mt-3 text-sm text-[var(--text-muted)]">
                Check at least 3 digital safety commitments below—or write your own custom rule.
              </p>

              <ul className="mt-4 space-y-2.5">
                {rules.map((rule) => (
                  <li key={rule.id}>
                    <button
                      type="button"
                      onClick={() => toggleRule(rule.id)}
                      className={`neo-btn flex min-h-[46px] w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium ${
                        rule.checked ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 border-[var(--border)] ${
                          rule.checked ? "bg-[var(--mint)] text-slate-950" : "bg-[var(--surface)]"
                        }`}
                      >
                        {rule.checked && <Check className="h-3.5 w-3.5" />}
                      </span>
                      <span>{rule.text}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <input
                  type="text"
                  value={customRule}
                  onChange={(e) => setCustomRule(e.target.value)}
                  maxLength={90}
                  placeholder="Add your own rule (e.g., Pause before replying angrily)"
                  className="min-h-[44px] flex-1 rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="neo-btn inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--accent)] px-5 py-2 text-sm font-bold text-[var(--accent-ink)]"
                >
                  <Plus className="h-4 w-4" /> Add Rule
                </button>
              </form>
            </div>
          </div>

          {/* Extra Activity: 60-Second Privacy Audit */}
          <div className="neo-card mt-10 rounded-2xl p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[var(--border)] pb-4">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="h-5 w-5 text-[var(--accent)]" />
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                    Bonus Activity · +20 XP
                  </span>
                  <h2 className="font-display text-lg font-extrabold">
                    60-Second Monthly Privacy Settings Audit
                  </h2>
                </div>
              </div>
              <span className="rounded-lg border-2 border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 font-mono text-xs font-bold">
                {auditDone.length} / {PRIVACY_AUDIT_ITEMS.length} Checked
              </span>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {PRIVACY_AUDIT_ITEMS.map((item) => {
                const checked = auditDone.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleAudit(item.id)}
                    className={`neo-btn flex items-start gap-3 rounded-xl p-4 text-left ${
                      checked ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                    }`}
                  >
                    <ShieldCheck
                      className={`mt-0.5 h-5 w-5 shrink-0 ${
                        checked ? "text-[var(--mint)]" : "opacity-40"
                      }`}
                    />
                    <div>
                      <span className="font-mono text-xs font-bold uppercase text-[var(--accent)]">
                        {item.app}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold">{item.task}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <ChapterNav currentId="safety" />
    </div>
  );
}
