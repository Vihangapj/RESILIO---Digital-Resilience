"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PencilPreloaderProps {
  forceShow?: boolean;
  onFinish?: () => void;
}

export default function PencilPreloader({ forceShow = false, onFinish }: PencilPreloaderProps) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (forceShow) {
      setVisible(true);
      setProgress(0);
    } else {
      try {
        const seen = sessionStorage.getItem("resilio_preloader_seen");
        if (!seen) {
          setVisible(true);
          sessionStorage.setItem("resilio_preloader_seen", "1");
        } else {
          return;
        }
      } catch {
        setVisible(true);
      }
    }

    const start = Date.now();
    const duration = 2100;

    const timer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed >= duration) {
        clearInterval(timer);
        setTimeout(() => {
          setVisible(false);
          onFinish?.();
        }, 280);
      }
    }, 30);

    return () => clearInterval(timer);
  }, [forceShow, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -28 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--bg)] px-4"
          style={{
            backgroundImage:
              "radial-gradient(rgba(100,116,139,0.16) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="relative w-full max-w-md">
            {/* Animated Pencil Sketch Wireframe */}
            <svg
              viewBox="0 0 400 260"
              className="w-full overflow-visible"
              aria-hidden="true"
            >
              {/* Outer Browser Frame */}
              <motion.rect
                x="20"
                y="20"
                width="360"
                height="210"
                rx="14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="1140"
                initial={{ strokeDashoffset: 1140 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              />

              {/* Header Divider Line */}
              <motion.line
                x1="20"
                y1="56"
                x2="380"
                y2="56"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="360"
                initial={{ strokeDashoffset: 360 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.45, delay: 0.45 }}
              />

              {/* Hero Title Lines */}
              <motion.line
                x1="44"
                y1="92"
                x2="195"
                y2="92"
                stroke="var(--accent)"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray="160"
                initial={{ strokeDashoffset: 160 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.45, delay: 0.75 }}
              />
              <motion.line
                x1="44"
                y1="112"
                x2="170"
                y2="112"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="130"
                initial={{ strokeDashoffset: 130 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.4, delay: 0.9 }}
              />

              {/* Shield Illustration Sketch */}
              <motion.path
                d="M295 76 L340 92 V124 C340 150 320 166 295 174 C270 166 250 150 250 124 V92 L295 76 Z"
                fill="none"
                stroke="var(--mint)"
                strokeWidth="2.8"
                strokeLinejoin="round"
                strokeDasharray="340"
                initial={{ strokeDashoffset: 340 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.75, delay: 1.05 }}
              />
              <motion.path
                d="M280 124 L291 135 L312 112"
                fill="none"
                stroke="var(--mint)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="60"
                initial={{ strokeDashoffset: 60 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.35, delay: 1.55 }}
              />

              {/* 3 Bento Cards */}
              {[44, 152, 260].map((xPos, i) => (
                <motion.rect
                  key={xPos}
                  x={xPos}
                  y="186"
                  width="96"
                  height="30"
                  rx="7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="260"
                  initial={{ strokeDashoffset: 260 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 0.45, delay: 1.25 + i * 0.14 }}
                />
              ))}
            </svg>

            {/* Moving Pencil Icon Sketching Across the Canvas */}
            <motion.div
              className="pointer-events-none absolute top-0 left-0"
              initial={{ x: 24, y: 12, rotate: -10 }}
              animate={{
                x: [24, 340, 175, 290, 320],
                y: [12, 36, 90, 118, 185],
                rotate: [-10, 8, -14, 6, -8],
              }}
              transition={{ duration: 2.0, ease: "easeInOut" }}
            >
              <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                <path
                  d="M6 30 L9 21 L25 5 C26.5 3.5 29 3.5 30.5 5 L31 5.5 C32.5 7 32.5 9.5 31 11 L15 27 L6 30 Z"
                  fill="var(--amber)"
                  stroke="var(--border)"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M22 8 L28 14" stroke="var(--border)" strokeWidth="2" />
                <path d="M6 30 L10 28.5 L7.5 26 Z" fill="var(--border)" />
              </svg>
            </motion.div>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2 text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[var(--accent)]">
              Sketching Digital Resilience · {progress}%
            </p>
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onFinish?.();
              }}
              className="text-xs font-semibold text-[var(--text-muted)] underline underline-offset-4 hover:text-[var(--text)]"
            >
              Skip Intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
