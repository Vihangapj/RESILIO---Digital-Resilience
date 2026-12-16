"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LogIn, LogOut, UserCheck, Shield, Sparkles, Award, Gamepad2, ArrowRight } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";
import PageHeader from "@/components/PageHeader";

const DEMO_ACCOUNTS = [
  { name: "Amaya Silva", school: "Grade 10 · Colombo", avatar: "🛡️" },
  { name: "Kasun Perera", school: "Grade 12 · Kandy", avatar: "🚀" },
  { name: "Nethmi Fernando", school: "Grade 8 · Galle", avatar: "🌿" },
];

const AVATARS = ["🛡️", "🚀", "🌿", "⚡", "🦉", "🎯"];

export default function LoginPage() {
  const {
    user,
    loginDemo,
    logoutDemo,
    xp,
    level,
    rankTitle,
    completedPillars,
    soundEnabled,
  } = useResilience();

  const [name, setName] = useState("");
  const [school, setSchool] = useState("");
  const [passcode, setPasscode] = useState("Resilient#2026");
  const [avatar, setAvatar] = useState("🛡️");
  const [error, setError] = useState("");

  const handleFormLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      sfx.error(soundEnabled);
      setError("Please enter a student name to continue.");
      return;
    }
    setError("");
    loginDemo({
      name: trimmedName,
      school: school.trim() || "Student Explorer",
      avatar,
    });
  };

  return (
    <div>
      <PageHeader
        eyebrow="Demo Student Portal"
        title={user ? `Welcome back, ${user.name}` : "Sign In to RESILIO Studio"}
        description="100% client-side dummy login for competition demos. Signing in personalizes your XP badge and automatically fills your Digital Resilience Pledge Certificate."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {user ? (
            <div className="neo-card rounded-2xl p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-[var(--border)] pb-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[var(--border)] bg-[var(--accent-soft)] text-3xl">
                    {user.avatar}
                  </div>
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[var(--mint-soft)] px-2 py-0.5 font-mono text-xs font-bold">
                      <UserCheck className="h-3.5 w-3.5 text-[var(--mint)]" /> Demo Session Active
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-extrabold">{user.name}</h2>
                    <p className="text-sm font-medium text-[var(--text-muted)]">{user.school}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={logoutDemo}
                  className="neo-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--coral-soft)] px-4 py-2 text-sm font-bold"
                >
                  <LogOut className="h-4 w-4 text-[var(--coral)]" /> Sign Out
                </button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                  <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                    RANK &amp; LEVEL
                  </span>
                  <p className="mt-1 font-display text-xl font-extrabold">
                    Lv.{level} · {rankTitle}
                  </p>
                </div>
                <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                  <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                    TOTAL XP
                  </span>
                  <p className="mt-1 font-display text-xl font-extrabold">{xp} XP</p>
                </div>
                <div className="rounded-xl border-2 border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                  <span className="font-mono text-xs font-bold text-[var(--text-muted)]">
                    LABS UNLOCKED
                  </span>
                  <p className="mt-1 font-display text-xl font-extrabold">
                    {completedPillars.length} / 6 Labs
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/arcade"
                  className="neo-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--amber-soft)] px-5 py-2.5 text-sm font-bold"
                >
                  <Gamepad2 className="h-4 w-4 text-[var(--amber)]" /> Play Arcade Games
                </Link>
                <Link
                  href="/pledge"
                  className="neo-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)]"
                >
                  <Award className="h-4 w-4" /> View Pledge Certificate <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Custom Dummy Login Form */}
              <div className="neo-card rounded-2xl p-6 sm:p-8 lg:col-span-7">
                <div className="flex items-center gap-2.5 border-b-2 border-[var(--border)] pb-4">
                  <Shield className="h-5 w-5 text-[var(--accent)]" />
                  <div>
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent)]">
                      Local Demo Account
                    </span>
                    <h2 className="font-display text-xl font-extrabold">
                      Student Sign In
                    </h2>
                  </div>
                </div>

                <form onSubmit={handleFormLogin} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Student Name *
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      maxLength={40}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Dilini Jayawardena"
                      className="min-h-[44px] w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-school"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      School / Grade (Optional)
                    </label>
                    <input
                      id="demo-school"
                      type="text"
                      maxLength={50}
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      placeholder="e.g., Grade 10 · Colombo"
                      className="min-h-[44px] w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-pass"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
                    >
                      Demo Passphrase (Never Use Real Passwords)
                    </label>
                    <input
                      id="demo-pass"
                      type="password"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      className="min-h-[44px] w-full rounded-xl border-2 border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 font-mono text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                    <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                      {passcode.length >= 10
                        ? "✓ Good demo passphrase length"
                        : "Tip: Use 10+ characters for strong accounts"}
                    </p>
                  </div>

                  <div>
                    <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Choose Avatar
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {AVATARS.map((av) => (
                        <button
                          key={av}
                          type="button"
                          onClick={() => {
                            sfx.click(soundEnabled);
                            setAvatar(av);
                          }}
                          className={`neo-btn flex h-11 w-11 items-center justify-center rounded-xl text-xl ${
                            avatar === av
                              ? "bg-[var(--accent-soft)]"
                              : "bg-[var(--surface-muted)]"
                          }`}
                        >
                          {av}
                        </button>
                      ))}
                    </div>
                  </div>

                  {error && (
                    <p className="rounded-lg bg-[var(--coral-soft)] px-3 py-2 text-xs font-bold text-[var(--coral)]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="neo-btn inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-bold text-[var(--accent-ink)]"
                  >
                    <LogIn className="h-4 w-4" /> Sign In (Demo)
                  </button>
                </form>
              </div>

              {/* 1-Click Demo Presets */}
              <div className="space-y-4 lg:col-span-5">
                <div className="neo-card rounded-2xl p-6">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--amber)]" />
                    <h3 className="font-display text-lg font-extrabold">
                      1-Click Demo Accounts
                    </h3>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-muted)]">
                    Want to test quickly? Pick any sample student profile below:
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {DEMO_ACCOUNTS.map((acc) => (
                      <button
                        key={acc.name}
                        type="button"
                        onClick={() => loginDemo(acc)}
                        className="neo-btn flex w-full items-center justify-between rounded-xl bg-[var(--surface-muted)] px-4 py-3 text-left"
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{acc.avatar}</span>
                          <div>
                            <p className="text-sm font-extrabold">{acc.name}</p>
                            <p className="font-mono text-xs text-[var(--text-muted)]">
                              {acc.school}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono text-xs font-bold text-[var(--accent)]">
                          Use →
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="neo-card rounded-2xl bg-[var(--mint-soft)] p-5">
                  <h4 className="font-display text-sm font-extrabold">
                    🔒 Privacy &amp; Safety Notice
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--text-soft)]">
                    This dummy login stores your demo profile strictly in your browser&apos;s{" "}
                    <code>localStorage</code>. No backend server or database is used.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
