"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles, ArrowRight, RotateCcw } from "lucide-react";
import { useResilience } from "@/context/ResilienceContext";
import { sfx } from "@/utils/soundEffects";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  link?: { label: string; href: string };
}

const QUICK_PROMPTS = [
  "Is this link a scam?",
  "Someone is bullying me online",
  "How to make a strong password?",
  "I feel tired from screens",
];

function getDummyAIResponse(query: string): Omit<ChatMessage, "id" | "role"> {
  const q = query.toLowerCase();

  if (q.includes("scam") || q.includes("phish") || q.includes("link") || q.includes("fake")) {
    return {
      text: "Use the S.I.F.T. rule! Stop before clicking, check the exact domain spelling (watch out for .xyz, .ru, or swapped letters like g00gle), and never enter an OTP or password from an urgent SMS or DM.",
      link: { label: "Open Scam Radar Lab", href: "/scams" },
    };
  }

  if (q.includes("bully") || q.includes("mean") || q.includes("kind") || q.includes("hate")) {
    return {
      text: "It is never your fault. Pause and don't reply in anger, take screenshots with dates and usernames, block & report the account, and talk to a trusted adult or teacher.",
      link: { label: "Practice in Upstander Lab", href: "/kindness" },
    };
  }

  if (q.includes("password") || q.includes("hack") || q.includes("2fa") || q.includes("account")) {
    return {
      text: "Combine 3–4 random words with numbers and symbols (like Cedar-Orbit-74!Lantern), use a unique password for every site, and turn on Two-Factor Authentication (2FA).",
      link: { label: "Test in Password Studio", href: "/passwords" },
    };
  }

  if (q.includes("screen") || q.includes("sleep") || q.includes("time") || q.includes("eye")) {
    return {
      text: "Try the 20–20–20 rule (every 20 mins, look 20 feet away for 20 seconds) and park your phone outside your bed area 45 minutes before sleep.",
      link: { label: "Open Screen Balance Lab", href: "/balance" },
    };
  }

  if (q.includes("detox") || q.includes("tired") || q.includes("stress") || q.includes("addict")) {
    return {
      text: "Take a 1-minute mindful reset! Mute non-human notifications, step away for a 15-minute offline walk, or try our guided 4-4-4-4 Box Breathing exercise.",
      link: { label: "Start 1-Min Breathing Reset", href: "/detox" },
    };
  }

  if (q.includes("privacy") || q.includes("rule") || q.includes("safe") || q.includes("wifi")) {
    return {
      text: "Keep social profiles private, turn off photo GPS location tags, never share your school timetable or address publicly, and avoid sensitive logins on open public Wi-Fi.",
      link: { label: "Build Your Digital Rules", href: "/safety" },
    };
  }

  if (q.includes("game") || q.includes("arcade") || q.includes("xp") || q.includes("play")) {
    return {
      text: "Jump into the Resilience Arcade! You can play Phish Catcher Radar, Notification Detox Tapper, Memory Match, Vault Defense, and more to earn XP.",
      link: { label: "Enter Resilience Arcade", href: "/arcade" },
    };
  }

  if (q.includes("hi") || q.includes("hello") || q.includes("hey")) {
    return {
      text: "Hey there! I'm Resilio AI, your Digital Resilience mentor. Ask me anything about online safety, scams, cyberbullying, passwords, screen balance, or digital detox!",
    };
  }

  return {
    text: "Great question! Digital resilience is all about recognizing risks, responding kindly and safely, and taking offline breaks to recover. Explore our 6 interactive labs or test your reflexes in the Arcade!",
    link: { label: "View All 6 Pillars", href: "/" },
  };
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi! I'm Resilio AI (Demo Mentor). Ask me about scams, cyberbullying, passwords, screen time, or digital detox!",
};

export default function DummyAIChat() {
  const { soundEnabled } = useResilience();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;

    sfx.click(soundEnabled);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply = getDummyAIResponse(trimmed);
      sfx.success(soundEnabled);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          ...reply,
        },
      ]);
      setTyping(false);
    }, 550);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 left-4 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.95 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="neo-card mb-3 flex w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl shadow-2xl"
          >
            {/* Chat Header */}
            <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)]">
                  <Bot className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-extrabold">Resilio AI</h3>
                  <span className="flex items-center gap-1 font-mono text-[10px] text-[var(--mint)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--mint)]" />
                    Demo Safety Mentor
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    sfx.click(soundEnabled);
                    setMessages([INITIAL_MESSAGE]);
                  }}
                  title="Reset chat"
                  aria-label="Reset chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sfx.click(soundEnabled);
                    setOpen(false);
                  }}
                  aria-label="Close AI chat"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--text-muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Message History */}
            <div
              ref={listRef}
              className="max-h-72 space-y-3 overflow-y-auto p-4 text-xs sm:text-sm"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[var(--accent)] font-semibold text-[var(--accent-ink)]"
                        : "border border-[var(--border)] bg-[var(--bg-elevated)] text-[var(--text-soft)]"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.link && (
                      <Link
                        href={msg.link.href}
                        onClick={() => {
                          sfx.click(soundEnabled);
                          setOpen(false);
                        }}
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[var(--accent)] underline underline-offset-4"
                      >
                        {msg.link.label} <ArrowRight className="h-3 w-3" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}

              {typing && (
                <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-xs text-[var(--text-muted)]">
                  <Sparkles className="h-3.5 w-3.5 animate-pulse text-[var(--accent)]" />
                  Thinking...
                </div>
              )}
            </div>

            {/* Quick Prompt Chips */}
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto border-t border-[var(--border-subtle)] px-3 py-2">
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  type="button"
                  onClick={() => sendMessage(qp)}
                  className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-soft)] transition hover:border-[var(--accent)]"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-[var(--border)] bg-[var(--bg-elevated)] p-2.5"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a digital safety question..."
                className="min-h-[38px] min-w-0 flex-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                aria-label="Send message"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] disabled:opacity-45"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Pill */}
      <button
        type="button"
        onClick={() => {
          sfx.click(soundEnabled);
          setOpen((prev) => !prev);
        }}
        className="neo-btn inline-flex h-11 items-center gap-2 rounded-full bg-[var(--surface)] px-4 text-xs font-bold shadow-xl backdrop-blur-xl sm:text-sm"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
          <Bot className="h-3.5 w-3.5" />
        </span>
        <span>{open ? "Close AI" : "Ask Resilio AI"}</span>
      </button>
    </div>
  );
}
