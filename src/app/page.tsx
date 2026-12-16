"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Lock,
  HeartHandshake,
  Clock,
  ShieldAlert,
  KeyRound,
  Wind,
  Gamepad2,
  Zap,
  Award,
} from "lucide-react";
import { useResilience, PILLAR_ROUTES } from "@/context/ResilienceContext";

const PILLAR_CARDS = [
  {
    id: "safety",
    num: "01",
    title: "Staying Safe Online",
    subtitle: "My Digital Rules",
    desc: "Guard personal info, audit privacy settings, and build your personal rules checklist.",
    href: "/safety",
    icon: Lock,
    tint: "bg-[var(--accent-soft)]",
    iconColor: "text-[var(--accent)]",
  },
  {
    id: "kindness",
    num: "02",
    title: "Be Kind Online",
    subtitle: "Stop Cyberbullying",
    desc: "Practice calm, empathetic Upstander responses across real student chat scenarios.",
    href: "/kindness",
    icon: HeartHandshake,
    tint: "bg-[var(--coral-soft)]",
    iconColor: "text-[var(--coral)]",
  },
  {
    id: "balance",
    num: "03",
    title: "Balance Screen Time",
    subtitle: "Healthy Habits",
    desc: "Map your 24-hour study, leisure, sleep, and offline rhythm with live feedback.",
    href: "/balance",
    icon: Clock,
    tint: "bg-[var(--amber-soft)]",
    iconColor: "text-[var(--amber)]",
  },
  {
    id: "scams",
    num: "04",
    title: "Think Before You Click",
    subtitle: "Fake News & Scams",
    desc: "Use the S.I.F.T. method to spot phishing links, urgent traps, and viral hoaxes.",
    href: "/scams",
    icon: ShieldAlert,
    tint: "bg-[var(--violet-soft)]",
    iconColor: "text-[var(--violet)]",
  },
  {
    id: "passwords",
    num: "05",
    title: "Strong Passwords",
    subtitle: "Account Defense",
    desc: "Test password crack time locally in-browser and generate memorable passphrases.",
    href: "/passwords",
    icon: KeyRound,
    tint: "bg-[var(--mint-soft)]",
    iconColor: "text-[var(--mint)]",
  },
  {
    id: "detox",
    num: "06",
    title: "Digital Detox",
    subtitle: "Rest for Your Mind",
    desc: "Take a 1-minute guided box-breathing reset and discover offline recharge ideas.",
    href: "/detox",
    icon: Wind,
    tint: "bg-[var(--accent-soft)]",
    iconColor: "text-[var(--accent)]",
  },
];

export default function HomePage() {
  const { completedPillars, xp, level, rankTitle } = useResilience();
  const progressPct = Math.round((completedPillars.length / PILLAR_ROUTES.length) * 100);

  return (
    <div>
      {/* HERO SECTION */}
      <section className="border-b-2 border-[var(--border)] bg-[var(--bg-elevated)] py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-lg border-2 border-[var(--border)] bg-[var(--amber-soft)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                <Zap className="h-3.5 w-3.5 text-[var(--amber)]" />
                Digital Resilience Studio
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                Play, Learn &amp; Build Unstoppable Digital Resilience.
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Explore six interactive labs, test your reflexes in the <strong>Resilience Arcade</strong>, earn XP to level up your rank, and unlock your printable Pledge Certificate.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/arcade"
                  className="neo-btn inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)]"
                >
                  <Gamepad2 className="h-4 w-4" /> Enter Resilience Arcade
                </Link>
                <Link
                  href="/safety"
                  className="neo-btn inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--surface)] px-6 py-3 text-sm font-bold"
                >
                  Start Module 01 <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3">
                <div className="neo-card rounded-xl p-3">
                  <strong className="block font-display text-lg font-extrabold">9 Pages</strong>
                  <span className="text-xs text-[var(--text-muted)]">Labs &amp; Arcade</span>
                </div>
                <div className="neo-card rounded-xl p-3">
                  <strong className="block font-display text-lg font-extrabold">3 Games</strong>
                  <span className="text-xs text-[var(--text-muted)]">XP &amp; High Scores</span>
                </div>
                <div className="neo-card rounded-xl p-3">
                  <strong className="block font-display text-lg font-extrabold">Lv.{level}</strong>
                  <span className="truncate text-xs text-[var(--text-muted)]">{rankTitle}</span>
                </div>
              </div>
            </div>

            {/* Right Hero Artwork + Passport Card */}
            <div className="min-w-0 lg:col-span-6">
              <div className="neo-card overflow-hidden rounded-2xl p-3.5 sm:p-4">
                <div className="relative overflow-hidden rounded-xl border-2 border-[var(--border)] bg-[#0b0d11]">
                  <img
                    src="/images/hero-shield.jpg"
                    alt="3D glassmorphic Digital Resilience Shield"
                    className="h-52 w-full object-cover sm:h-64"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                    <div className="flex items-end justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-teal-300">
                          Resilience Passport · {xp} XP
                        </span>
                        <h2 className="font-display text-base font-bold text-white sm:text-lg">
                          Your 6-Pillar Shield
                        </h2>
                      </div>
                      <span className="rounded-lg border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-xs font-bold text-teal-300">
                        {progressPct}% Ready
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-3.5">
                  <div className="h-2.5 w-full overflow-hidden rounded-full border-2 border-[var(--border)] bg-[var(--surface-muted)]">
                    <div
                      className="h-full bg-[var(--mint)] transition-all duration-500"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                    <span>{completedPillars.length} / 6 Labs Unlocked</span>
                    <Link href="/pledge" className="text-[var(--accent)] hover:underline">
                      View Certificate →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARCADE HIGHLIGHT STRIP */}
      <section className="border-b-2 border-[var(--border)] bg-[var(--mint-soft)] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3.5">
            <div className="neo-card flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--surface)]">
              <Gamepad2 className="h-6 w-6 text-[var(--accent)]" />
            </div>
            <div>
              <h2 className="font-display text-lg font-extrabold">
                New: Play the Digital Resilience Arcade!
              </h2>
              <p className="text-xs font-medium text-[var(--text-soft)] sm:text-sm">
                Catch phishing links in 30s, tap away notification spam, and beat the Cyber Blitz trivia.
              </p>
            </div>
          </div>
          <Link
            href="/arcade"
            className="neo-btn inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl bg-[var(--surface)] px-5 py-2 text-sm font-bold"
          >
            Play Mini-Games <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 6 PILLAR STUDIO CARDS */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                6 Interactive Modules
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                Choose Your Next Lab
              </h2>
            </div>
            <Link
              href="/pledge"
              className="neo-btn inline-flex items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2 text-xs font-bold"
            >
              <Award className="h-4 w-4 text-[var(--mint)]" /> My Pledge Certificate
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PILLAR_CARDS.map((card) => {
              const done = completedPillars.includes(card.id);
              const Icon = card.icon;
              return (
                <Link
                  key={card.id}
                  href={card.href}
                  className="neo-card neo-card-interactive group flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[var(--border)] ${card.tint} ${card.iconColor}`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-lg border-2 border-[var(--border)] px-2.5 py-1 font-mono text-[11px] font-bold ${
                          done ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                        }`}
                      >
                        {done && <Check className="h-3 w-3 text-[var(--mint)]" />}
                        {done ? "Done" : `Pillar ${card.num}`}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-lg font-extrabold group-hover:text-[var(--accent)]">
                      {card.title}
                    </h3>
                    <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                      {card.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-soft)]">
                      {card.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t-2 border-[var(--border-subtle)] pt-3.5 text-xs font-bold">
                    <span className="font-mono text-[var(--text-muted)]">+50 XP</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      Open Lab <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
