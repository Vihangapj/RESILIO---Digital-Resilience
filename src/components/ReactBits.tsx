"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useVelocity } from "framer-motion";

/* ============================================================================
   1. BLUR TEXT (React Bits-inspired word-by-word blur-to-sharp reveal)
   ============================================================================ */
export function BlurText({
  text,
  className = "",
  delay = 0.045,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, filter: "blur(10px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          transition={{
            duration: 0.45,
            delay: idx * delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* ============================================================================
   2. DECRYPTED TEXT (React Bits-inspired cyber scramble-to-reveal)
   ============================================================================ */
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*";

export function DecryptedText({
  text,
  className = "",
  speed = 28,
}: {
  text: string;
  className?: string;
  speed?: number;
}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iteration += 0.5;
      if (iteration >= text.length) {
        setDisplay(text);
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <span className={className}>{display}</span>;
}

/* ============================================================================
   3. SHINY TEXT (React Bits-inspired subtle metallic shimmer)
   ============================================================================ */
export function ShinyText({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return <span className={`rb-shiny-text ${className}`}>{text}</span>;
}

/* ============================================================================
   4. SPOTLIGHT CARD (React Bits-inspired cursor radial spotlight)
   ============================================================================ */
export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(34, 211, 238, 0.16)",
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`rb-spotlight-card relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/* ============================================================================
   5. COUNT UP (React Bits-inspired smooth numeric counter)
   ============================================================================ */
export function CountUp({
  to,
  suffix = "",
  duration = 900,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(to * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

/* ============================================================================
   6. MAGNET (React Bits-inspired subtle magnetic hover wrapper)
   ============================================================================ */
export function Magnet({
  children,
  className = "",
  strength = 0.18,
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x, y });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: "transform 0.2s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}

/* ============================================================================
   7. CLICK SPARK (React Bits-inspired radial spark burst on click)
   ============================================================================ */
interface Spark {
  id: number;
  x: number;
  y: number;
}

export function ClickSpark({ children }: { children: React.ReactNode }) {
  const [sparks, setSparks] = useState<Spark[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const id = Date.now() + Math.random();
    setSparks((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setSparks((prev) => prev.filter((s) => s.id !== id));
    }, 450);
  };

  return (
    <div onClick={handleClick} className="relative min-h-screen">
      {children}
      <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden">
        {sparks.map((spark) => (
          <div
            key={spark.id}
            style={{ left: spark.x, top: spark.y }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.span
                key={i}
                initial={{ scale: 1, opacity: 0.9, x: 0, y: 0 }}
                animate={{
                  scale: 0,
                  opacity: 0,
                  x: Math.cos((i * Math.PI) / 4) * 24,
                  y: Math.sin((i * Math.PI) / 4) * 24,
                }}
                transition={{ duration: 0.42, ease: "easeOut" }}
                className="absolute h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   8. TILTED CARD (React Bits 3D Perspective Tilt + Specular Glass Glare)
   ============================================================================ */
export function TiltedCard({
  children,
  className = "",
  tiltStrength = 10,
}: {
  children: React.ReactNode;
  className?: string;
  tiltStrength?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(
    "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const isLight =
    typeof document !== "undefined" &&
    document.documentElement.getAttribute("data-theme") === "light";

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * tiltStrength * 2;
    const rotX = (0.5 - py) * tiltStrength * 2;
    setTransform(
      `perspective(1000px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: isLight ? 0.16 : 0.22 });
  };

  const handleLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setGlare((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform,
        transformStyle: "preserve-3d",
        transition: "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`relative ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: isLight
            ? `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(2,132,199,0.28), transparent 60%)`
            : `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.45), transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}

/* ============================================================================
   9. AURORA BACKGROUND (React Bits Fluid Animated Gradient Mesh)
   ============================================================================ */
export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -30, 25, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 left-1/4 h-[420px] w-[520px] rounded-full bg-cyan-500/15 blur-[130px]"
      />
      <motion.div
        animate={{
          x: [0, -55, 45, 0],
          y: [0, 35, -25, 0],
          scale: [1, 0.94, 1.1, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-12 right-1/6 h-[380px] w-[460px] rounded-full bg-emerald-500/12 blur-[130px]"
      />
      <motion.div
        animate={{
          x: [0, 35, -35, 0],
          y: [0, 25, -20, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 left-1/3 h-[340px] w-[420px] rounded-full bg-violet-500/12 blur-[130px]"
      />
    </div>
  );
}

/* ============================================================================
   10. 3D INTERACTIVE CYBER GLOBE CANVAS (60fps 3D Fibonacci Sphere)
   ============================================================================ */
export function CyberGlobe3D({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let animId = 0;
    let angleY = 0;
    let angleX = 0.25;
    let targetX = 0.25;

    const NUM_POINTS = 56;
    const points: { x: number; y: number; z: number }[] = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;

    for (let i = 0; i < NUM_POINTS; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / NUM_POINTS);
      points.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
      });
    }

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    const onMouseMove = (e: MouseEvent) => {
      const normY = e.clientY / window.innerHeight - 0.5;
      targetX = 0.25 + normY * 0.5;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove, { passive: true });

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      angleY += 0.0045;
      angleX += (targetX - angleX) * 0.05;

      const radius = Math.min(w, h) * 0.36;
      const cx = w * 0.5;
      const cy = h * 0.5;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const scale = 2.4 / (2.4 - z2);
        return {
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2,
          scale,
        };
      });

      const isLightTheme =
        document.documentElement.getAttribute("data-theme") === "light";

      // Draw 3D mesh edges
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.62) {
            const depth = (projected[i].z + projected[j].z + 2) / 4;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.strokeStyle = isLightTheme
              ? `rgba(2, 132, 199, ${(1 - dist / (radius * 0.62)) * 0.28 * depth})`
              : `rgba(34, 211, 238, ${(1 - dist / (radius * 0.62)) * 0.22 * depth})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      // Draw 3D nodes
      projected.forEach((pt, idx) => {
        const alpha = Math.max(0.2, (pt.z + 1) * 0.45);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 2.2 * pt.scale, 0, Math.PI * 2);
        if (isLightTheme) {
          ctx.fillStyle = idx % 7 === 0 ? `rgba(2, 132, 199, ${alpha})` : `rgba(5, 150, 105, ${alpha})`;
        } else {
          ctx.fillStyle = idx % 7 === 0 ? `rgba(34, 211, 238, ${alpha})` : `rgba(16, 185, 129, ${alpha})`;
        }
        ctx.fill();
      });

      // Draw flowing orbital arcs across key markers
      const markerPairs = [
        [3, 19],
        [11, 34],
        [22, 47],
      ];
      markerPairs.forEach(([a, b], idx) => {
        const p1 = projected[a];
        const p2 = projected[b];
        if (!p1 || !p2 || (p1.z < -0.2 && p2.z < -0.2)) return;
        const midX = (p1.x + p2.x) * 0.5;
        const midY = (p1.y + p2.y) * 0.5 - radius * (0.28 + idx * 0.05);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
        ctx.strokeStyle = isLightTheme
          ? "rgba(124, 58, 237, 0.38)"
          : "rgba(167, 139, 250, 0.38)";
        ctx.lineWidth = 1.4;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}

/* ============================================================================
   11. SCROLL REVEAL 3D (Smooth 3D perspective entrance on scroll)
   ============================================================================ */
export function ScrollReveal3D({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   12. DOTTED WAVES (3D Perspective Grid of Dots in Rolling Sine Waves)
   ============================================================================ */
export function DottedWavesBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let animId = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    resize();
    window.addEventListener("resize", resize);

    const COLS = 34;
    const ROWS = 18;

    const render = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const isLightTheme =
        document.documentElement.getAttribute("data-theme") === "light";

      time += 0.032;

      for (let r = 0; r < ROWS; r++) {
        const depth = r / ROWS; // 0 = far, 1 = near
        const perspective = 0.45 + depth * 0.75;
        const yBase = h * (0.28 + depth * 0.68);

        for (let c = 0; c < COLS; c++) {
          const xNorm = c / (COLS - 1) - 0.5;
          const x = w * 0.5 + xNorm * w * 1.15 * perspective;

          const wave1 = Math.sin(c * 0.35 + time) * 18;
          const wave2 = Math.cos(r * 0.45 + time * 0.8) * 14;
          const y = yBase + (wave1 + wave2) * perspective;

          const radius = (1.1 + depth * 1.9) * (0.85 + Math.sin(c * 0.3 + time) * 0.2);
          const alpha = (isLightTheme ? 0.2 : 0.14) + depth * 0.48;

          ctx.beginPath();
          ctx.arc(x, y, Math.max(0.6, radius), 0, Math.PI * 2);
          if (isLightTheme) {
            ctx.fillStyle =
              (c + r) % 3 === 0
                ? `rgba(124, 58, 237, ${alpha})`
                : `rgba(2, 132, 199, ${alpha})`;
          } else {
            ctx.fillStyle =
              (c + r) % 3 === 0
                ? `rgba(167, 139, 250, ${alpha})`
                : `rgba(34, 211, 238, ${alpha})`;
          }
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
    />
  );
}

/* ============================================================================
   13. SCROLL VELOCITY BANNER (React Bits Kinetic Marquee Driven by Scroll)
   ============================================================================ */
export function ScrollVelocityBanner({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 300 });
  const skew = useTransform(smoothVelocity, [-1500, 1500], [-6, 6]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden border-y border-[var(--border)] bg-[var(--bg-elevated)] py-4 ${className}`}>
      <motion.div
        style={{ skewX: skew }}
        className="flex w-max items-center gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "linear" }}
      >
        {repeated.map((text, idx) => (
          <span
            key={`${text}-${idx}`}
            className="flex items-center gap-6 font-display text-sm font-extrabold uppercase tracking-widest text-[var(--text-soft)] sm:text-base"
          >
            <span>{text}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ============================================================================
   14. TERMINAL REPLAY (React Bits Scripted CLI Session Window)
   ============================================================================ */
const TERMINAL_LINES = [
  { text: "$ resilio scan --theme digital-resilience", tone: "cmd", delay: 300 },
  { text: "→ Checking Pillar 01: Personal Digital Rules... OK", tone: "info", delay: 750 },
  { text: "→ Checking Pillar 02: Upstander Empathy Shield... ACTIVE", tone: "info", delay: 1150 },
  { text: "→ Checking Pillar 03: 20-20-20 & Screen Balance... BALANCED", tone: "info", delay: 1550 },
  { text: "→ Checking Pillar 04: S.I.F.T. Phishing Radar... ARMED", tone: "info", delay: 1950 },
  { text: "→ Checking Pillar 05: Passphrase Entropy & 2FA... FORTRESS", tone: "info", delay: 2350 },
  { text: "→ Checking Pillar 06: Mindful Detox Reset... READY", tone: "info", delay: 2750 },
  { text: "✓ System Resilient! 6/6 Pillars Verified in 812ms", tone: "success", delay: 3250 },
];

export function TerminalReplay({ className = "" }: { className?: string }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    setVisibleCount(0);
    const timers = TERMINAL_LINES.map((line, i) =>
      setTimeout(() => setVisibleCount(i + 1), line.delay)
    );
    return () => timers.forEach(clearTimeout);
  }, [runId]);

  return (
    <div
      className={`overflow-hidden rounded-2xl border border-[var(--border)] bg-[#090b10] shadow-2xl ${className}`}
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0f131c] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <span className="font-mono text-[11px] text-slate-400">resilio-audit — zsh</span>
        <button
          type="button"
          onClick={() => setRunId((r) => r + 1)}
          className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-cyan-300 hover:bg-white/10"
        >
          ↻ Replay
        </button>
      </div>

      <div className="min-h-[220px] space-y-1.5 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        {TERMINAL_LINES.slice(0, visibleCount).map((line, i) => (
          <motion.div
            key={`${runId}-${i}`}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className={
              line.tone === "cmd"
                ? "font-bold text-white"
                : line.tone === "success"
                ? "pt-1 font-bold text-emerald-400"
                : "text-slate-300"
            }
          >
            {line.text}
          </motion.div>
        ))}
        <span className="inline-block h-4 w-2 animate-pulse bg-cyan-400 align-middle" />
      </div>
    </div>
  );
}



