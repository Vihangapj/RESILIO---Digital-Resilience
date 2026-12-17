"use client";

import React from "react";
import Link from "next/link";
import { Trophy, Zap, Award } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import PageHeader from "@/components/PageHeader";
import { ScrollReveal3D, AuroraBackground } from "@/components/ReactBits";
import {
  PhishCatcherGame,
  DetoxFilterGame,
  ResilienceMemoryGame,
  VaultDefenseGame,
  CyberQuizBlitz,
  EmojiCyberDecoder,
  FakeUrlDetective,
} from "@/components/ArcadeGames";

export default function ArcadePage() {
  const { xp, level, rankTitle, highScores } = useResilience();

  return (
    <div className="relative overflow-hidden">
      <AuroraBackground />
      <PageHeader
        eyebrow="Resilience Arcade · 7 Mini-Games"
        title="Play, Defend & Level Up"
        description="Sharpen your digital reflexes with seven interactive mini-games—complete with synthesized Web Audio sound effects, XP rewards, and saved high scores."
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {/* Player Stats Banner */}
          <div className="neo-card mb-8 grid gap-4 rounded-2xl bg-[var(--amber-soft)] p-5 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[var(--border)] bg-[var(--surface)]">
                <Zap className="h-5 w-5 text-[var(--amber)]" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                  Current Rank
                </span>
                <p className="font-display text-lg font-extrabold">
                  Lv.{level} · {rankTitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[var(--border)] bg-[var(--surface)]">
                <Trophy className="h-5 w-5 text-[var(--accent)]" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                  Total XP Earned
                </span>
                <p className="font-display text-lg font-extrabold">{xp} XP</p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 sm:justify-end">
              <div className="text-left sm:text-right">
                <span className="font-mono text-xs font-bold uppercase text-[var(--text-muted)]">
                  Top Scores
                </span>
                <p className="font-mono text-xs font-bold">
                  Phish: {highScores.phishCatcher} · Emoji: {highScores.emojiDecoder} · URL:{" "}
                  {highScores.urlSpotter}
                </p>
              </div>
              <Link
                href="/pledge"
                className="neo-btn inline-flex h-10 items-center gap-1.5 rounded-xl bg-[var(--surface)] px-3.5 text-xs font-bold"
              >
                <Award className="h-4 w-4 text-[var(--mint)]" /> Pledge
              </Link>
            </div>
          </div>

          {/* 7 Mini-Games Grid with 3D Scroll Reveals */}
          <div className="grid gap-6 lg:grid-cols-2">
            <ScrollReveal3D delay={0.02}><PhishCatcherGame /></ScrollReveal3D>
            <ScrollReveal3D delay={0.06}><DetoxFilterGame /></ScrollReveal3D>
            <ScrollReveal3D delay={0.08}><ResilienceMemoryGame /></ScrollReveal3D>
            <ScrollReveal3D delay={0.12}><VaultDefenseGame /></ScrollReveal3D>
            <ScrollReveal3D delay={0.14}><EmojiCyberDecoder /></ScrollReveal3D>
            <ScrollReveal3D delay={0.18}><FakeUrlDetective /></ScrollReveal3D>
            <ScrollReveal3D delay={0.2} className="lg:col-span-2">
              <CyberQuizBlitz />
            </ScrollReveal3D>
          </div>
        </div>
      </section>
    </div>
  );
}
