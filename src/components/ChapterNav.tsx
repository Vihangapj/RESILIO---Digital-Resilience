"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award } from "lucide-react";
import { PILLAR_ROUTES } from "@/context/ResilienceContext";

export default function ChapterNav({ currentId }: { currentId: string }) {
  const idx = PILLAR_ROUTES.findIndex((p) => p.id === currentId);
  const prev = idx > 0 ? PILLAR_ROUTES[idx - 1] : null;
  const next = idx >= 0 && idx < PILLAR_ROUTES.length - 1 ? PILLAR_ROUTES[idx + 1] : null;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
      <div className="flex flex-col justify-between gap-3 border-t-2 border-[var(--border)] pt-6 sm:flex-row sm:items-center">
        {prev ? (
          <Link
            href={prev.href}
            className="neo-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--accent)]" />
            <span>
              {prev.num} {prev.name}
            </span>
          </Link>
        ) : (
          <Link
            href="/"
            className="neo-btn inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--surface)] px-4 py-2.5 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4 text-[var(--accent)]" /> Back to Hub
          </Link>
        )}

        {next ? (
          <Link
            href={next.href}
            className="neo-btn inline-flex min-h-[44px] items-center justify-between gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-[var(--accent-ink)] sm:justify-center"
          >
            <span>
              Next: {next.num} {next.name}
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        ) : (
          <Link
            href="/pledge"
            className="neo-btn inline-flex min-h-[44px] items-center justify-between gap-2 rounded-xl bg-[var(--mint)] px-5 py-2.5 text-sm font-bold text-slate-950 sm:justify-center"
          >
            <span className="inline-flex items-center gap-2">
              <Award className="h-4 w-4" /> Claim Your Pledge Certificate
            </span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </div>
  );
}
