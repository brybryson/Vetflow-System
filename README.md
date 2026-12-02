# VetFlow 🐾

> **VetFlow** is a multi-branch **Point-of-Sale (POS) + Inventory Management System for veterinary clinics**, built as a unified operating system that connects pet owners, clinic staff, and administrators in one platform.

VetFlow harmonizes clinical excellence with operational precision — replacing fragmented paper records, phone-tag scheduling, and disconnected inventory sheets with a single, beautifully simple workspace. Each clinic branch runs its own inventory, staff roster, and schedule, while everything is managed centrally.

---

## 📑 Table of Contents

1. [Overview](#-overview)
2. [Key Features](#-key-features)
3. [Architecture](#-architecture)
4. [Tech Stack](#-tech-stack)
5. [Project Structure](#-project-structure)
6. [Getting Started](#-getting-started)
7. [Environment Variables](#-environment-variables)
8. [Design System](#-design-system)
9. [Roadmap](#-roadmap)
10. [Project Standards](#-project-standards)
11. [License & Ownership](#-license--ownership)

---

## 🎯 Overview

VetFlow serves **three distinct domains** from one codebase:

| Domain | Who it's for | What they do |
| :--- | :--- | :--- |
| **Public / Marketing** | Prospective customers | Learn about features, pricing, and get started |
| **Client Portal** | Pet owners | Register pets, book appointments, manage visits, view records |
| **Staff Cockpit** | Veterinarians & clinic staff | Daily schedule, patient registry, inventory & pharmacy alerts |

The system is designed from the ground up for **multi-branch clinic operations**, with branch-scoped data, centralized reporting, and role-based access.

---

## ✨ Key Features

### 🐶 Client Portal
- **Pet Registry** — passport-style pet profiles (Dog, Cat, Rabbit + full breed catalog), photo upload with client-side image compression, editable identity records, search & filter.
- **Appointment Booking** — a guided 4-step intake wizard: *Select Patient → Reason for Visit → Select Specialist → Date & Time*.
- **Booking History** — a filterable ledger with status badges (Confirmed / Completed / Cancelled) and a rich detail modal.
- **Reschedule & Cancel** — interactive date/time pickers with a 24-hour cancellation policy.
- **Medical Records** — vaccination, allergy, and clinical history timeline *(planned)*.

### 🩺 Staff Cockpit
- **Staff Authentication** — secure clinic staff login.
- **Daily Schedule Timeline** — a live weekly roadmap with time-axis, "NOW" indicator, lunch/closed states, and color-coded event types (surgery, outpatient, dental, info).
- **Patient Registry** — searchable patient cards with live status (Stable / Observation / Urgent).
- **Inventory & Pharmacy** — real-time stock accuracy, low-stock & out-of-stock alerts, in-transit tracking, batch management *(expanding)*.

### 💳 POS & Inventory (Core Scope)
- Service-based pricing and checkout.
- Payment processing + insurance claims engine.
- Real-time batch/stock tracking with expiry prevention and auto-reorder.
- Multi-branch stock sync and centralized financial reporting.

---

## 🏗️ Architecture

VetFlow uses a **decoupled, two-app architecture** with a shared JSON contract:

```
┌─────────────┐      HTTP / JSON      ┌──────────────────┐     Prisma      ┌────────────┐
│  vetflow_ui │  ───────────────▶   │   vetflow_api    │ ──────────────▶ │ PostgreSQL │
│  (Next.js)  │  ◀───────────────   │  (Next.js API)   │  ◀────────────── │            │
└─────────────┘                       └──────────────────┘                 └────────────┘
   React 19 / RSC                       Prisma 7 + pg adapter
   Tailwind v4 / shadcn
```

- **`vetflow_ui`** — the customer-facing web application (Next.js App Router, React 19, Tailwind v4, shadcn/ui).
- **`vetflow_api`** — a headless backend built on Next.js Route Handlers, Prisma ORM, and PostgreSQL.

> The UI currently runs on rich mock data; the API + Prisma + PostgreSQL layer is scaffolded and ready to be wired in.

---

## 🧰 Tech Stack

### Frontend — `vetflow_ui`
| Concern | Technology |
| :--- | :--- |
| Framework | Next.js `16.2.10` (App Router, RSC) |
| UI | React / React DOM `19.2.4` |
| Language | TypeScript `^5` |
| Styling | Tailwind CSS `^4` (`@tailwindcss/postcss`) |
| Components | shadcn `^4.13.1` (style `base-nova`) + `@base-ui/react` `^1.6.0` |
| Utilities | `class-variance-authority`, `clsx`, `tailwind-merge` |
| Animation | framer-motion `^12.42.2`, `tw-animate-css` |
| Icons | lucide-react `^1.25.0` + Google Material Symbols |
| Lottie | `@lottiefiles/dotlottie-wc` (interactive footer cat) |
| Fonts | next/font — Outfit (headings), Inter (body) |

### Backend — `vetflow_api`
| Concern | Technology |
| :--- | :--- |
| Framework | Next.js `16.2.10` (Route Handlers) |
| Language | TypeScript `^5` |
| ORM | Prisma `^7.8.0` |
| Adapter | `@prisma/adapter-pg` `^7.8.0` |
| Driver | `pg` (node-postgres) `^8.22.0` |
| Database | PostgreSQL |
| Config | `prisma.config.ts` + `dotenv` |

### Shared
- **Git** — one unified repository (`Vetflow`).
- **Env** — `.env` with `DATABASE_URL`.
- **SEO** — Next.js `metadata` exports, semantic HTML5, one `<h1>` per page.
- **API contract** — JSON over Route Handlers (`{ success, data | error }`).

---

## 📁 Project Structure

```
Vetflow/
├── README.md                       # this file
├── VETFLOW_SCOPE_AND_TECHSTACK.md  # detailed scope & stack reference
├── vetflow_ui/                     # customer-facing web app
│   └── src/
│       ├── app/
│       │   ├── layout.tsx          # root layout, fonts, metadata
│       │   ├── globals.css         # Tailwind v4 + VetFlow color tokens
│       │   ├── (client)/           # client domain (home, pets, booking)
│       │   └── staff/login/        # staff auth + dashboard sections
│       ├── components/             # ClientSidebar, Lottie cat, ui/button
│       └── lib/utils.ts
├── vetflow_api/                    # headless backend
│   ├── prisma/schema.prisma        # User, Pet models
│   ├── prisma.config.ts
│   └── src/
│       ├── app/                    # route handlers (/, /users, [slug])
│       └── lib/prisma.ts           # Prisma client singleton
└── drafts/                         # static HTML design mockups
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 20
- A running PostgreSQL instance

### 1. Backend
```bash
cd vetflow_api
npm install
npx prisma migrate dev      # create tables
npm run dev                 # http://localhost:3000
```

### 2. Frontend
```bash
cd vetflow_ui
npm install
npm run dev                 # http://localhost:3000
```

> Each app defaults to port 3000 — run them one at a time, or set `PORT` for one of them.

---

## 🔐 Environment Variables

`vetflow_api/.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/vetflow"
```

---

## 🎨 Design System

| Token | Value |
| :--- | :--- |
| Primary teal | `#005c55` |
| Surface | `#faf9f8` / `#f7f9fb` |
| Charcoal slate | `#1a1c1c` |
| Error | `#ba1a1a` |

A full Material 3-style token set (primary / secondary / tertiary / error / outline / surface families) lives in `vetflow_ui/src/app/globals.css`. Fonts: **Outfit** for headings, **Inter** for body. Icons: **lucide-react** + **Material Symbols**.

---

## 🗺️ Roadmap

### ✅ Done
- Marketing landing page, client home, pet registry, booking wizard, booking history, reschedule/cancel, staff login + dashboard UI.
- Backend scaffold: Next.js API, Prisma, PostgreSQL, `User`/`Pet` models, `/users` endpoint.

### 🟡 In Progress
- Wire UI to the API (replace mock data with live endpoints).
- Expand Prisma schema: `Branch`, `Appointment`, `Service`, `Staff`, `InventoryItem`, `StockBatch`, `Sale/Invoice`, `Payment`, `MedicalRecord`.

### ⏳ Planned
- Authentication (JWT/session) + role-based access control.
- Full POS / checkout + insurance claims.
- Inventory batch tracking, expiry alerts, auto-reorder, multi-branch sync.
- Notifications (SMS / email / push).
- Branch switcher, dashboards & charts (Chart.js / Recharts).
- Server-state management with TanStack Query; forms with React Hook Form + Zod.

### 💡 Ideas
- AI-assisted SOAP note drafting from ambient voice capture.
- Predictive inventory reordering based on historical consumption.
- Client-facing prescription refill portal synced with the clinic pharmacy.
- Wearable / vital-monitoring integration for post-op recovery.
- Referral specialist record sharing.

---

## 📐 Project Standards

- **Routing:** `(client)` / `(public)` / `staff` route groups for clean domain separation.
- **SEO:** every page exports `metadata`; single `<h1>`; semantic `<header>/<aside>/<main>/<section>/<footer>`; unique descriptive `id`s + `aria-label`s.
- **UI:** signature teal, soft surfaces, smooth non-distracting animations.
- **Next.js 16:** consult `node_modules/next/dist/docs/` for breaking changes vs. earlier versions.

See `.agents/AGENTS.md` and `VETFLOW_SCOPE_AND_TECHSTACK.md` for the full standard.

---

## 📜 License & Ownership

VetFlow is released under the **MIT License** — see [LICENSE](./LICENSE). VetFlow is an independent, personally-owned project; all code and original design assets are the author's own. Third-party libraries retain their respective licenses.