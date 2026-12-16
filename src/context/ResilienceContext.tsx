"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { sfx } from "@/utils/soundEffects";

export interface DigitalRule {
  id: string;
  text: string;
  checked: boolean;
}

export const PILLAR_ROUTES = [
  { id: "safety", num: "01", name: "Digital Rules", shortName: "Rules", href: "/safety" },
  { id: "kindness", num: "02", name: "Be Kind Online", shortName: "Kindness", href: "/kindness" },
  { id: "balance", num: "03", name: "Screen Balance", shortName: "Balance", href: "/balance" },
  { id: "scams", num: "04", name: "Spot Scams", shortName: "Scams", href: "/scams" },
  { id: "passwords", num: "05", name: "Strong Passwords", shortName: "Passwords", href: "/passwords" },
  { id: "detox", num: "06", name: "Digital Detox", shortName: "Detox", href: "/detox" },
] as const;

const STORAGE_KEY = "resilio_studio_v2";

const DEFAULT_RULES: DigitalRule[] = [
  { id: "r1", text: "Keep social profiles private and review followers regularly.", checked: false },
  { id: "r2", text: "Never share my home address, phone number, or live location publicly.", checked: false },
  { id: "r3", text: "Ask permission before posting photos or videos of friends.", checked: false },
  { id: "r4", text: "Sign out of shared school or library computers after every session.", checked: false },
  { id: "r5", text: "Check with a trusted adult if a stranger messages me online.", checked: false },
];

export interface HighScores {
  phishCatcher: number;
  detoxFilter: number;
  memoryMatch: number;
  vaultDefense: number;
  emojiDecoder: number;
  urlSpotter: number;
}

export interface DemoUser {
  name: string;
  school: string;
  avatar: string;
}

interface ResilienceContextValue {
  mounted: boolean;
  theme: "light" | "dark";
  toggleTheme: () => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  user: DemoUser | null;
  loginDemo: (u: DemoUser) => void;
  logoutDemo: () => void;
  completedPillars: string[];
  completePillar: (id: string) => void;
  xp: number;
  level: number;
  rankTitle: string;
  addXp: (amount: number, reason?: string) => void;
  highScores: HighScores;
  updateHighScore: (game: keyof HighScores, score: number) => void;
  rules: DigitalRule[];
  toggleRule: (id: string) => void;
  addRule: (text: string) => void;
  pledgeName: string;
  setPledgeName: (v: string) => void;
  pledgeSchool: string;
  setPledgeSchool: (v: string) => void;
  resetAll: () => void;
  toast: string | null;
}

const ResilienceContext = createContext<ResilienceContextValue | null>(null);

function getRank(xp: number): { level: number; title: string } {
  if (xp >= 500) return { level: 5, title: "Resilience Master" };
  if (xp >= 340) return { level: 4, title: "Cyber Guardian" };
  if (xp >= 200) return { level: 3, title: "Shield Defender" };
  if (xp >= 90) return { level: 2, title: "Digital Scout" };
  return { level: 1, title: "Digital Rookie" };
}

export function ResilienceProvider({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [completedPillars, setCompletedPillars] = useState<string[]>([]);
  const [xp, setXp] = useState(0);
  const [highScores, setHighScores] = useState<HighScores>({
    phishCatcher: 0,
    detoxFilter: 0,
    memoryMatch: 0,
    vaultDefense: 0,
    emojiDecoder: 0,
    urlSpotter: 0,
  });
  const [rules, setRules] = useState<DigitalRule[]>(DEFAULT_RULES);
  const [pledgeName, setPledgeName] = useState("");
  const [pledgeSchool, setPledgeSchool] = useState("");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme === "light" || parsed.theme === "dark") {
          setTheme(parsed.theme);
          document.documentElement.setAttribute("data-theme", parsed.theme);
        }
        if (typeof parsed.soundEnabled === "boolean") setSoundEnabled(parsed.soundEnabled);
        if (parsed.user && typeof parsed.user.name === "string") {
          setUser({
            name: parsed.user.name,
            school: String(parsed.user.school || ""),
            avatar: String(parsed.user.avatar || "🛡️"),
          });
        }
        if (Array.isArray(parsed.completedPillars)) setCompletedPillars(parsed.completedPillars);
        if (typeof parsed.xp === "number") setXp(parsed.xp);
        if (parsed.highScores) {
          setHighScores({
            phishCatcher: Number(parsed.highScores.phishCatcher) || 0,
            detoxFilter: Number(parsed.highScores.detoxFilter) || 0,
            memoryMatch: Number(parsed.highScores.memoryMatch) || 0,
            vaultDefense: Number(parsed.highScores.vaultDefense) || 0,
            emojiDecoder: Number(parsed.highScores.emojiDecoder) || 0,
            urlSpotter: Number(parsed.highScores.urlSpotter) || 0,
          });
        }
        if (Array.isArray(parsed.rules) && parsed.rules.length > 0) setRules(parsed.rules);
        if (typeof parsed.pledgeName === "string") setPledgeName(parsed.pledgeName);
        if (typeof parsed.pledgeSchool === "string") setPledgeSchool(parsed.pledgeSchool);
      }
    } catch {
      // Ignore storage errors
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme,
          soundEnabled,
          user,
          completedPillars,
          xp,
          highScores,
          rules,
          pledgeName,
          pledgeSchool,
        })
      );
    } catch {
      // Ignore quota errors
    }
  }, [theme, soundEnabled, user, completedPillars, xp, highScores, rules, pledgeName, pledgeSchool, mounted]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      sfx.click(soundEnabled);
      return next;
    });
  }, [soundEnabled]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) sfx.click(true);
      return next;
    });
  }, []);

  const addXp = useCallback(
    (amount: number, reason?: string) => {
      if (amount <= 0) return;
      setXp((prev) => prev + amount);
      if (reason) showToast(`+${amount} XP · ${reason}`);
    },
    [showToast]
  );

  const completePillar = useCallback(
    (id: string) => {
      setCompletedPillars((prev) => {
        if (prev.includes(id)) return prev;
        const meta = PILLAR_ROUTES.find((p) => p.id === id);
        setXp((x) => x + 50);
        sfx.levelUp(soundEnabled);
        if (meta) showToast(`+50 XP · Unlocked ${meta.num} ${meta.name}!`);
        return [...prev, id];
      });
    },
    [showToast, soundEnabled]
  );

  const updateHighScore = useCallback((game: keyof HighScores, score: number) => {
    setHighScores((prev) => {
      if (score <= prev[game]) return prev;
      return { ...prev, [game]: score };
    });
  }, []);

  const toggleRule = useCallback(
    (id: string) => {
      sfx.click(soundEnabled);
      setRules((prev) => {
        const updated = prev.map((r) => (r.id === id ? { ...r, checked: !r.checked } : r));
        if (updated.filter((r) => r.checked).length >= 3) completePillar("safety");
        return updated;
      });
    },
    [completePillar, soundEnabled]
  );

  const addRule = useCallback(
    (text: string) => {
      sfx.success(soundEnabled);
      setRules((prev) => {
        const updated = [...prev, { id: `custom-${Date.now()}`, text, checked: true }];
        if (updated.filter((r) => r.checked).length >= 3) completePillar("safety");
        return updated;
      });
    },
    [completePillar, soundEnabled]
  );

  const loginDemo = useCallback(
    (nextUser: DemoUser) => {
      setUser(nextUser);
      setPledgeName((prev) => prev || nextUser.name);
      setPledgeSchool((prev) => prev || nextUser.school);
      sfx.levelUp(soundEnabled);
      setXp((x) => (x === 0 ? 15 : x));
      showToast(`Signed in as ${nextUser.name}!`);
    },
    [soundEnabled, showToast]
  );

  const logoutDemo = useCallback(() => {
    sfx.click(soundEnabled);
    setUser(null);
    showToast("Signed out of demo session");
  }, [soundEnabled, showToast]);

  const resetAll = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setUser(null);
    setCompletedPillars([]);
    setXp(0);
    setHighScores({
      phishCatcher: 0,
      detoxFilter: 0,
      memoryMatch: 0,
      vaultDefense: 0,
      emojiDecoder: 0,
      urlSpotter: 0,
    });
    setRules(DEFAULT_RULES);
    setPledgeName("");
    setPledgeSchool("");
  }, []);

  const { level, title: rankTitle } = getRank(xp);

  return (
    <ResilienceContext.Provider
      value={{
        mounted,
        theme,
        toggleTheme,
        soundEnabled,
        toggleSound,
        user,
        loginDemo,
        logoutDemo,
        completedPillars,
        completePillar,
        xp,
        level,
        rankTitle,
        addXp,
        highScores,
        updateHighScore,
        rules,
        toggleRule,
        addRule,
        pledgeName,
        setPledgeName,
        pledgeSchool,
        setPledgeSchool,
        resetAll,
        toast,
      }}
    >
      {children}
    </ResilienceContext.Provider>
  );
}

export function useResilience() {
  const ctx = useContext(ResilienceContext);
  if (!ctx) throw new Error("useResilience must be used inside ResilienceProvider");
  return ctx;
}
