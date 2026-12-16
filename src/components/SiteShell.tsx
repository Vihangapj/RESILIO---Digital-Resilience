"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  Sun,
  Moon,
  Menu,
  X,
  Gamepad2,
  Zap,
  Check,
  Volume2,
  VolumeX,
  Pencil,
  LogIn,
} from "lucide-react";
import { useResilience, PILLAR_ROUTES } from "@/context/ResilienceContext";
import PencilPreloader from "@/components/PencilPreloader";
import { sfx } from "@/utils/soundEffects";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [replaySketch, setReplaySketch] = useState(false);

  const {
    mounted,
    theme,
    toggleTheme,
    soundEnabled,
    toggleSound,
    user,
    completedPillars,
    xp,
    level,
    rankTitle,
    resetAll,
    toast,
  } = useResilience();

  const navItems = [
    { label: "Hub", href: "/" },
    { label: "Arcade", href: "/arcade", isArcade: true },
    ...PILLAR_ROUTES.map((p) => ({
      label: p.shortName,
      href: p.href,
      num: p.num,
      id: p.id,
    })),
    { label: "Pledge", href: "/pledge" },
  ];

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <header className="border-b-2 border-[var(--border)] bg-[var(--surface)]">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <div className="flex items-center gap-2.5 font-display text-lg font-extrabold tracking-wide">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-[var(--border)] bg-[var(--accent)] text-[var(--accent-ink)]">
                <Shield className="h-4 w-4" />
              </span>
              RESILIO
            </div>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <div className="neo-card rounded-2xl p-8">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              Digital Resilience Studio
            </p>
            <h1 className="mt-2 font-display text-3xl font-extrabold">
              Loading your interactive studio...
            </h1>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)] text-[var(--text)]">
      {/* Pencil Sketch Preloader Transition */}
      <PencilPreloader
        forceShow={replaySketch}
        onFinish={() => setReplaySketch(false)}
      />

      {/* XP / Badge Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="neo-card fixed right-4 bottom-4 z-50 flex items-center gap-2.5 rounded-xl bg-[var(--mint-soft)] px-4 py-3 text-sm font-bold text-[var(--text)]"
        >
          <Zap className="h-4 w-4 text-[var(--mint)]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Tactile Top Navigation */}
      <header className="sticky top-0 z-40 border-b-2 border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-4 sm:px-6">
          <Link
            href="/"
            onClick={() => sfx.click(soundEnabled)}
            className="flex shrink-0 items-center gap-2.5 font-display text-lg font-extrabold tracking-tight"
          >
            <span className="neo-btn flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
              <Shield className="h-4 w-4" />
            </span>
            <span>RESILIO</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const active = pathname === item.href;
              const isDone =
                "id" in item && item.id ? completedPillars.includes(item.id) : false;
              const isArcade = "isArcade" in item && item.isArcade;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => sfx.click(soundEnabled)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-semibold transition ${
                    active
                      ? "border-2 border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                      : isArcade
                      ? "bg-[var(--amber-soft)] text-[var(--text)] hover:opacity-85"
                      : "text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {isArcade && <Gamepad2 className="h-3.5 w-3.5 text-[var(--amber)]" />}
                  <span>{item.label}</span>
                  {isDone && (
                    <span className="h-2 w-2 rounded-full bg-[var(--mint)]" title="Completed" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <Link
              href="/arcade"
              onClick={() => sfx.click(soundEnabled)}
              className="neo-btn hidden items-center gap-1.5 rounded-xl bg-[var(--amber-soft)] px-2.5 py-1.5 font-mono text-xs font-bold sm:inline-flex"
              title={`Level ${level}: ${rankTitle}`}
            >
              <Zap className="h-3.5 w-3.5 text-[var(--amber)]" />
              <span>{xp} XP</span>
              <span className="opacity-70">Lv.{level}</span>
            </Link>

            <Link
              href="/pledge"
              onClick={() => sfx.click(soundEnabled)}
              className="neo-btn inline-flex h-9 items-center gap-1.5 rounded-xl bg-[var(--surface-muted)] px-2.5 font-mono text-xs font-bold"
              title="Resilience Passport Progress"
            >
              <span>{completedPillars.length}/6</span>
            </Link>

            <Link
              href="/login"
              onClick={() => sfx.click(soundEnabled)}
              className={`neo-btn inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-bold ${
                user ? "bg-[var(--mint-soft)]" : "bg-[var(--accent)] text-[var(--accent-ink)]"
              }`}
              title={user ? `Signed in as ${user.name}` : "Demo Student Login"}
            >
              {user ? (
                <>
                  <span>{user.avatar}</span>
                  <span className="hidden max-w-[84px] truncate sm:inline">
                    {user.name.split(" ")[0]}
                  </span>
                </>
              ) : (
                <>
                  <LogIn className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Login</span>
                </>
              )}
            </Link>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? "Mute sounds" : "Enable sounds"}
              title={soundEnabled ? "Sound Effects: ON" : "Sound Effects: OFF"}
              className="neo-btn flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--text)]"
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4 text-[var(--accent)]" />
              ) : (
                <VolumeX className="h-4 w-4 text-[var(--text-muted)]" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
              className="neo-btn flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--surface)] text-[var(--text)]"
            >
              {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                sfx.click(soundEnabled);
                setMenuOpen((prev) => !prev);
              }}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="neo-btn flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--surface)] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            className="border-t-2 border-[var(--border)] bg-[var(--surface)] p-3 lg:hidden"
            aria-label="Mobile Navigation"
          >
            <div className="mb-2 flex items-center justify-between rounded-xl border-2 border-[var(--border)] bg-[var(--amber-soft)] px-3 py-2 font-mono text-xs font-bold">
              <span>
                Lv.{level} · {rankTitle}
              </span>
              <span>{xp} XP</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => {
                const active = pathname === item.href;
                const isDone =
                  "id" in item && item.id ? completedPillars.includes(item.id) : false;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      sfx.click(soundEnabled);
                      setMenuOpen(false);
                    }}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-3 text-sm font-semibold ${
                      active
                        ? "border-2 border-[var(--border)] bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "bg-[var(--surface-muted)] text-[var(--text-soft)]"
                    }`}
                  >
                    <span className="truncate">
                      {"num" in item && item.num && (
                        <span className="mr-1.5 font-mono text-xs text-[var(--accent)]">
                          {item.num}
                        </span>
                      )}
                      {item.label}
                    </span>
                    {isDone && <Check className="h-4 w-4 shrink-0 text-[var(--mint)]" />}
                  </Link>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        {/* Top Route Transition Sweep */}
        <motion.div
          key={`bar-${pathname}`}
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 1, opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          style={{ transformOrigin: "left" }}
          className="fixed top-16 right-0 left-0 z-30 h-1 bg-[var(--accent)] pointer-events-none"
        />

        {/* Smooth Page-to-Page Transition */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-[var(--border)] bg-[var(--surface)] py-10">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 md:grid-cols-3">
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 font-display text-base font-extrabold"
            >
              <Shield className="h-4 w-4 text-[var(--accent)]" /> RESILIO
            </Link>
            <p className="mt-2.5 text-sm text-[var(--text-muted)]">
              An interactive Next.js studio &amp; arcade built for the Inter-School Web Development Competition under the theme{" "}
              <strong>Digital Resilience</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                sfx.click(soundEnabled);
                setReplaySketch(true);
              }}
              className="neo-btn mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-muted)] px-3 py-1.5 text-xs font-bold"
            >
              <Pencil className="h-3.5 w-3.5 text-[var(--accent)]" /> Replay Pencil Intro
            </button>
          </div>

          <div>
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
              Explore All 9 Pages
            </h4>
            <ul className="mt-2.5 grid grid-cols-2 gap-1.5 text-sm font-medium text-[var(--text-soft)]">
              <li>
                <Link href="/" className="hover:text-[var(--accent)]">
                  Hub Overview
                </Link>
              </li>
              <li>
                <Link href="/arcade" className="hover:text-[var(--accent)]">
                  Resilience Arcade
                </Link>
              </li>
              {PILLAR_ROUTES.map((p) => (
                <li key={p.id}>
                  <Link href={p.href} className="hover:text-[var(--accent)]">
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/pledge" className="hover:text-[var(--accent)]">
                  My Pledge
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-[var(--text-muted)]">
              100% Client-Side
            </h4>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
              Your XP, high scores, custom rules, and labs run locally in your browser via{" "}
              <code>localStorage</code>.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-2.5 text-xs font-bold text-[var(--coral)] underline underline-offset-4"
            >
              Reset All Progress &amp; XP
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
