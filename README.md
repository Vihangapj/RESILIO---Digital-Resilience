# RESILIO — Digital Resilience Interactive Hub (Next.js Multi-Page App)

> **Inter-School Web Development Competition (Grades 6–13)**  
> **Theme:** *Digital Resilience*

- **Participant Name:** `J.H.M. Vihanga Pahasara Jayasundara`
- **School & Grade:** `Kekirawa Central College, Grade 10` 
- **Live Website URL:** `https://resilio-sigma.vercel.app/`

---

## Overview

**RESILIO** is a multi-page **Next.js 15 (App Router)** web application exploring **Digital Resilience** across **8 dedicated pages**: a central Bento Overview, six interactive module pages (one for each competition sub-theme), and a personalized **Digital Resilience Pledge Certificate**.

Designed with an eye-friendly **Midnight Ink** dark theme and **Warm Editorial Paper** light theme, RESILIO tracks student progress across all pages using a shared React Context persisted in `localStorage`.

---

## Multi-Page Architecture (8 Routes)

| Route | Title | Interactive Lab / Feature |
| --- | --- | --- |
| `/` | **Overview Hub** | Hero Shield, live 6-Pillar Passport progress, and Bento module directory |
| `/safety` | **Staying Safe Online** | **Lab 01:** Personal Digital Rules Builder + custom rule creator |
| `/kindness` | **Be Kind Online** | **Lab 02:** Upstander Response Simulator across student chat scenarios |
| `/balance` | **Balance Screen Time** | **Lab 03:** 24-Hour Screen & Sleep Visualizer + 20-20-20 & Sunset guides |
| `/scams` | **Think Before You Click** | **Lab 04:** S.I.F.T. Framework + Spot the Scam & Fake News Challenge |
| `/passwords` | **Strong Passwords** | **Lab 05:** 100% Client-Side Entropy Estimator & Passphrase Generator |
| `/detox` | **Digital Detox** | **Lab 06:** Guided 4-4-4-4 Box Breathing Orb + Offline Activity Spinner |
| `/pledge` | **My Pledge Certificate** | Live 6-stamp Passport summary + Printable PDF Pledge Certificate |

---

## Tech Stack & Project Structure

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + Custom Editorial Design System (`#0b0d11` / `#faf9f6` / `#14b8a6`)
- **Animations:** Framer Motion
- **Icons:** Lucide React

```text
web/
├── public/images/
│   ├── hero-shield.jpg
│   ├── safety-kindness.jpg
│   ├── balance-detox.jpg
│   └── scams-passwords.jpg
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   ├── page.tsx            # / (Home Hub)
│   │   ├── safety/page.tsx     # /safety
│   │   ├── kindness/page.tsx   # /kindness
│   │   ├── balance/page.tsx    # /balance
│   │   ├── scams/page.tsx      # /scams
│   │   ├── passwords/page.tsx  # /passwords
│   │   ├── detox/page.tsx      # /detox
│   │   └── pledge/page.tsx     # /pledge
│   ├── components/
│   │   ├── SiteShell.tsx       # Persistent header, mobile drawer, footer
│   │   ├── PageHeader.tsx      # Breadcrumbs & pillar completion badge
│   │   └── ChapterNav.tsx      # Previous / Next module navigation
│   └── context/
│       └── ResilienceContext.tsx
└── README.md
```

---

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## AI Tools Acknowledgement

- **AI Image Generation:** Nano Banana (Google DeepMind image generation) — used to generate the four cohesive 3D glassmorphic editorial illustrations in `public/images/` (`hero-shield.jpg`, `safety-kindness.jpg`, `balance-detox.jpg`, and `scams-passwords.jpg`).

---

