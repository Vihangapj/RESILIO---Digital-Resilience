"use client";

import React, { useState } from "react";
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
  Shield,
  Award,
  LifeBuoy,
} from "lucide-react";
import { useResilience, PILLAR_ROUTES } from "@/context/ResilienceContext";
import {
  BlurText,
  DecryptedText,
  ShinyText,
  SpotlightCard,
  CountUp,
  Magnet,
  TiltedCard,
  AuroraBackground,
  CyberGlobe3D,
  ScrollReveal3D,
  DottedWavesBackground,
  ScrollVelocityBanner,
  TerminalReplay,
} from "@/components/ReactBits";
import { sfx } from "@/utils/soundEffects";

const PILLAR_CARDS = [
  {
    id: "safety",
    num: "01",
    title: "Staying Safe Online: My Digital Rules",
    desc: "Protect your personal information, audit app permissions, and build clear boundaries for your digital footprint.",
    href: "/safety",
    icon: Lock,
    tint: "bg-[var(--accent-soft)]",
    iconColor: "text-[var(--accent)]",
    spotlight: "rgba(34, 211, 238, 0.16)",
  },
  {
    id: "kindness",
    num: "02",
    title: "Be Kind Online: Stop Cyberbullying",
    desc: "Learn how to respond calmly, document evidence, support targeted peers, and act as an empathetic Upstander.",
    href: "/kindness",
    icon: HeartHandshake,
    tint: "bg-[var(--coral-soft)]",
    iconColor: "text-[var(--coral)]",
    spotlight: "rgba(244, 63, 94, 0.15)",
  },
  {
    id: "balance",
    num: "03",
    title: "Balance Your Screen Time: Healthy Habits",
    desc: "Visualize your 24-hour study, leisure, sleep, and offline rhythm using the 20–20–20 eye rule and sleep hygiene.",
    href: "/balance",
    icon: Clock,
    tint: "bg-[var(--amber-soft)]",
    iconColor: "text-[var(--amber)]",
    spotlight: "rgba(245, 158, 11, 0.15)",
  },
  {
    id: "scams",
    num: "04",
    title: "Think Before You Click: Fake News & Scams",
    desc: "Apply the S.I.F.T. fact-checking method to spot phishing links, urgent traps, and viral misinformation.",
    href: "/scams",
    icon: ShieldAlert,
    tint: "bg-[var(--violet-soft)]",
    iconColor: "text-[var(--violet)]",
    spotlight: "rgba(167, 139, 250, 0.16)",
  },
  {
    id: "passwords",
    num: "05",
    title: "Strong Passwords, Strong Defense",
    desc: "Test password crack time locally in your browser, build memorable passphrases, and protect accounts with 2FA.",
    href: "/passwords",
    icon: KeyRound,
    tint: "bg-[var(--mint-soft)]",
    iconColor: "text-[var(--mint)]",
    spotlight: "rgba(16, 185, 129, 0.16)",
  },
  {
    id: "detox",
    num: "06",
    title: "Digital Detox: Taking a Break for Your Mind",
    desc: "Recognize digital fatigue signals early and practice guided box breathing and refreshing offline habits.",
    href: "/detox",
    icon: Wind,
    tint: "bg-[var(--accent-soft)]",
    iconColor: "text-[var(--accent)]",
    spotlight: "rgba(34, 211, 238, 0.16)",
  },
];

const EMERGENCY_PLANS = [
  {
    id: "hacked",
    label: "I clicked a suspicious link",
    recognize: "Close the tab immediately—do not enter any OTP, password, or personal info.",
    respond: "Disconnect from Wi-Fi if a file downloaded, and change that account's password from a clean device.",
    recover: "Turn on 2FA and check your email's 'Recent Login Activity' to sign out unknown devices.",
  },
  {
    id: "bullied",
    label: "Someone is bullying me online",
    recognize: "Remember it is never your fault—do not reply in anger, which feeds the harassment.",
    respond: "Take clear screenshots with dates/usernames, then block and report the account.",
    recover: "Talk to a trusted parent, teacher, or school counselor and take an offline break to reset.",
  },
  {
    id: "leaked",
    label: "My password might be leaked",
    recognize: "Check if you reused that same password on your email, school, or social accounts.",
    respond: "Replace it everywhere with a unique 14+ character passphrase using our Password Studio.",
    recover: "Enable an authenticator app (2FA) so a stolen password alone can never unlock your account.",
  },
  {
    id: "burnout",
    label: "I feel drained by screens",
    recognize: "Notice signs like eye strain, comparison anxiety, or opening apps automatically.",
    respond: "Park your phone in another room for 30 minutes and mute non-human notifications.",
    recover: "Try the 1-minute Box Breathing reset and swap 15 minutes of scrolling for an offline walk.",
  },
];

export default function HomePage() {
  const { completedPillars, xp, soundEnabled } = useResilience();
  const [activePlan, setActivePlan] = useState(EMERGENCY_PLANS[0]);

  const progressPct = Math.round((completedPillars.length / PILLAR_ROUTES.length) * 100);

  return (
    <div className="relative overflow-hidden">
      {/* React Bits Animated Aurora Mesh */}
      <AuroraBackground />

      {/* HERO SECTION */}
      <section className="relative border-b border-[var(--border)] py-12 sm:py-16 lg:py-20">
        {/* React Bits Dotted Waves 3D Perspective Backdrop */}
        <DottedWavesBackground className="absolute inset-0 h-full w-full opacity-55" />
        {/* Live 60fps 3D Rotating Cyber Globe Backdrop */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-50 lg:block">
          <CyberGlobe3D className="h-full w-full" />
        </div>
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                <Shield className="h-3.5 w-3.5 text-[var(--accent)]" />
                <ShinyText text="Theme: Digital Resilience" />
              </div>

              <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
                <BlurText text="Stay Safe. Stay Kind." />{" "}
                <span className="text-[var(--accent)]">
                  <DecryptedText text="Stay Resilient Online." speed={24} />
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                <strong>Digital Resilience</strong> is the power to recognize online risks, respond with wisdom and empathy, and recover stronger. Explore all six student pillars—from digital rules and kindness to scam defense and mindful detox.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Magnet>
                  <Link
                    href="/safety"
                    onClick={() => sfx.click(soundEnabled)}
                    className="neo-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)] sm:w-auto"
                  >
                    Start 6-Pillar Journey <ArrowRight className="h-4 w-4" />
                  </Link>
                </Magnet>
                <Magnet>
                  <Link
                    href="/arcade"
                    onClick={() => sfx.click(soundEnabled)}
                    className="neo-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--surface)] px-6 py-3 text-sm font-bold sm:w-auto"
                  >
                    <Gamepad2 className="h-4 w-4 text-[var(--amber)]" /> Practice in Arcade
                  </Link>
                </Magnet>
              </div>

              {/* 3 R's of Digital Resilience */}
              <div className="mt-8 grid grid-cols-3 gap-3">
                <SpotlightCard className="rounded-xl p-3.5">
                  <strong className="block font-display text-base font-extrabold text-[var(--accent)] sm:text-lg">
                    1. Recognize
                  </strong>
                  <span className="text-xs text-[var(--text-muted)]">Spot risks &amp; scams</span>
                </SpotlightCard>
                <SpotlightCard className="rounded-xl p-3.5">
                  <strong className="block font-display text-base font-extrabold text-[var(--mint)] sm:text-lg">
                    2. Respond
                  </strong>
                  <span className="text-xs text-[var(--text-muted)]">Act safely &amp; kindly</span>
                </SpotlightCard>
                <SpotlightCard className="rounded-xl p-3.5">
                  <strong className="block font-display text-base font-extrabold text-[var(--violet)] sm:text-lg">
                    3. Recover
                  </strong>
                  <span className="text-xs text-[var(--text-muted)]">Rest &amp; bounce back</span>
                </SpotlightCard>
              </div>
            </div>

            {/* Right Artwork + 3D Tilted Passport */}
            <div className="min-w-0 lg:col-span-6">
              <TiltedCard tiltStrength={8}>
                <SpotlightCard className="rounded-2xl p-3.5 sm:p-4">
                  <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[#06080d]">
                    <img
                      src="/images/hero-shield.jpg"
                      alt="3D glassmorphic Digital Resilience Shield"
                      className="h-52 w-full object-cover sm:h-64"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-4">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-cyan-300">
                            Digital Resilience Passport · <CountUp to={xp} suffix=" XP" />
                          </span>
                          <h2 className="font-display text-base font-bold text-white sm:text-lg">
                            Your 6-Pillar Shield
                          </h2>
                        </div>
                        <span className="rounded-lg border border-cyan-400/30 bg-black/75 px-2.5 py-1 font-mono text-xs font-bold text-cyan-300">
                          <CountUp to={progressPct} suffix="% Ready" />
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5">
                    <div className="h-2 w-full overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface-muted)]">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-500"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between text-xs font-semibold text-[var(--text-muted)]">
                      <span>{completedPillars.length} / 6 Resilience Pillars Completed</span>
                      <Link href="/pledge" className="text-[var(--accent)] hover:underline">
                        My Pledge →
                      </Link>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltedCard>
            </div>
          </div>
        </div>
      </section>

      {/* REACT BITS SCROLL VELOCITY BANNER */}
      <ScrollVelocityBanner
        items={[
          "Staying Safe Online",
          "Be Kind Online",
          "Balance Screen Time",
          "Think Before You Click",
          "Strong Passwords",
          "Digital Detox",
        ]}
      />

      {/* 6 PILLARS OF DIGITAL RESILIENCE (WITH REACT BITS SPOTLIGHT CARDS) */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Explore the Theme
              </span>
              <h2 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
                The 6 Pillars of Digital Resilience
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
            {PILLAR_CARDS.map((card, i) => {
              const done = completedPillars.includes(card.id);
              const Icon = card.icon;
              return (
                <ScrollReveal3D key={card.id} delay={i * 0.06} className="h-full">
                  <Link
                    href={card.href}
                    onClick={() => sfx.click(soundEnabled)}
                    className="group block h-full"
                  >
                    <TiltedCard tiltStrength={7} className="h-full rounded-2xl">
                      <SpotlightCard
                        spotlightColor={card.spotlight}
                        className="neo-card-interactive flex h-full flex-col justify-between rounded-2xl p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border)] ${card.tint} ${card.iconColor}`}
                            >
                              <Icon className="h-5 w-5" />
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1 font-mono text-[11px] font-bold ${
                                done ? "bg-[var(--mint-soft)]" : "bg-[var(--surface-muted)]"
                              }`}
                            >
                              {done && <Check className="h-3 w-3 text-[var(--mint)]" />}
                              {done ? "Completed" : `Pillar ${card.num}`}
                            </span>
                          </div>

                          <h3 className="mt-4 font-display text-lg font-extrabold leading-snug group-hover:text-[var(--accent)]">
                            {card.title}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                            {card.desc}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-xs font-bold">
                          <span className="font-mono text-[var(--text-muted)]">Interactive Lab</span>
                          <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                            Explore <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </SpotlightCard>
                    </TiltedCard>
                  </Link>
                </ScrollReveal3D>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIVE TERMINAL REPLAY + DIGITAL RESILIENCE ACTION TOOLKIT */}
      <section className="border-t border-[var(--border)] bg-[var(--bg-elevated)] py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ScrollReveal3D className="mb-12 grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
                Live Resilience Check
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold sm:text-3xl">
                Always Ready. Always Protected.
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                Watch how all six pillars work together in real time—combining smart privacy rules, kindness, balanced habits, phishing detection, strong passphrases, and mindful breaks.
              </p>
            </div>
            <div className="lg:col-span-7">
              <TerminalReplay />
            </div>
          </ScrollReveal3D>

          <div className="mb-7 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-widest text-[var(--coral)]">
              <LifeBuoy className="h-3.5 w-3.5" /> Rapid Response Guide
            </span>
            <h2 className="mt-1.5 font-display text-2xl font-extrabold sm:text-3xl">
              Digital Resilience Action Toolkit
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Resilience means knowing how to bounce back when things go wrong online. Select a situation below for an instant 3-step recovery plan:
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {EMERGENCY_PLANS.map((plan) => {
              const selected = activePlan.id === plan.id;
              return (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => {
                    sfx.click(soundEnabled);
                    setActivePlan(plan);
                  }}
                  className={`neo-btn rounded-xl px-4 py-2.5 text-xs font-bold sm:text-sm ${
                    selected
                      ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "bg-[var(--surface)]"
                  }`}
                >
                  {plan.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <SpotlightCard spotlightColor="rgba(245, 158, 11, 0.16)" className="rounded-2xl p-5">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--amber)]">
                Step 1 · Recognize
              </span>
              <p className="mt-2 text-sm font-semibold leading-relaxed">
                {activePlan.recognize}
              </p>
            </SpotlightCard>
            <SpotlightCard spotlightColor="rgba(34, 211, 238, 0.16)" className="rounded-2xl p-5">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--accent)]">
                Step 2 · Respond
              </span>
              <p className="mt-2 text-sm font-semibold leading-relaxed">
                {activePlan.respond}
              </p>
            </SpotlightCard>
            <SpotlightCard spotlightColor="rgba(16, 185, 129, 0.16)" className="rounded-2xl p-5">
              <span className="font-mono text-xs font-extrabold uppercase tracking-wider text-[var(--mint)]">
                Step 3 · Recover
              </span>
              <p className="mt-2 text-sm font-semibold leading-relaxed">
                {activePlan.recover}
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>
    </div>
  );
}
