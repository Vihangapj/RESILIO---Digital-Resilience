"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ChevronRight } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";

interface PageHeaderProps {
  pillarId?: string;
  eyebrow: string;
  title: string;
  description: string;
  imageSrc?: string;
  imageAlt?: string;
}

export default function PageHeader({
  pillarId,
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
}: PageHeaderProps) {
  const { completedPillars } = useResilience();
  const isDone = pillarId ? completedPillars.includes(pillarId) : false;

  return (
    <section className="border-b-2 border-[var(--border)] bg-[var(--bg-elevated)] py-8 sm:py-11">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text-muted)]"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1 hover:text-[var(--accent)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Hub
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-50" />
            <span className="text-[var(--text)]">{eyebrow}</span>
          </nav>

          {pillarId && (
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border-2 border-[var(--border)] px-3 py-1 font-mono text-xs font-bold ${
                isDone
                  ? "bg-[var(--mint-soft)] text-[var(--text)]"
                  : "bg-[var(--surface)] text-[var(--text-muted)]"
              }`}
            >
              {isDone && <CheckCircle2 className="h-3.5 w-3.5 text-[var(--mint)]" />}
              {isDone ? "Completed (+50 XP)" : "Lab In Progress"}
            </span>
          )}
        </div>

        <div className={`grid items-center gap-6 ${imageSrc ? "lg:grid-cols-12" : ""}`}>
          <div className={imageSrc ? "lg:col-span-7" : "max-w-3xl"}>
            <span className="inline-block rounded-lg border-2 border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
              {eyebrow}
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              {title}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {description}
            </p>
          </div>

          {imageSrc && (
            <div className="neo-card overflow-hidden rounded-2xl lg:col-span-5">
              <img
                src={imageSrc}
                alt={imageAlt || title}
                className="h-44 w-full object-cover sm:h-52"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
