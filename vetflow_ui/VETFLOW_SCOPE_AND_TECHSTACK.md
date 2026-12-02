# VetFlow — Project Scope & Technology Stack

> **VetFlow** is a **Point-of-Sale (POS) + Inventory Management System for veterinary clinics** that operate across **multiple branches**. It serves three distinct domains — **public/marketing**, **client (pet owner)**, and **staff (veterinarian / clinic employee)** — from a single unified platform.

---

## 1. Product Scope

### 1.1 What VetFlow Is
A cloud-based operating system for modern veterinary practice. It unifies:

- **Client self-service portal** — pet registration, appointment booking, booking history, rescheduling/cancellation.
- **Staff clinical cockpit** — daily schedule timeline, patient registry, inventory & pharmacy tracking, low-stock alerts.
- **POS & Billing** — service-based pricing, payment processing, insurance claims, financial reporting.
- **Inventory Management** — real-time batch/stock tracking, expiry prevention, auto-reorder, multi-branch stock sync.
- **Multi-branch architecture** — each branch has its own inventory, staff, and schedule, all managed centrally.

### 1.2 Core Feature Modules

| Module | Description | Status |
| :--- | :--- | :--- |
| Marketing Landing Page | Hero, metrics, feature showcase, booking CTA | ✅ Built (UI) |
| Client Auth / Login | Pet owner sign-in | ⏳ Planned |
| Pet Registry | Register / edit / search pets (Dog, Cat, Rabbit + breeds) | ✅ Built (UI, mock) |
| Appointment Booking | 4-step intake wizard (pet → service → specialist → date/time) | ✅ Built (UI, mock) |
| Booking History | Ledger with filters, status badges, detail modal | ✅ Built (UI, mock) |
| Reschedule / Cancel | Date/time picker, 24h cancellation policy | ✅ Built (UI, mock) |
| Staff Login | Clinic staff authentication | ✅ Built (UI, mock) |
| Staff Dashboard | Weekly timeline cockpit, patient cards, search | ✅ Built (UI, mock) |
| Inventory & Pharmacy | Stock levels, batch tracking, critical alerts | ✅ Built (UI, mock) |
| POS / Billing | Service pricing, checkout, claims engine | ⏳ Planned |
| Medical Records (SOAP) | Clinical notes, vaccination/allergy records | ⏳ Planned |
| Multi-branch Management | Branch-scoped inventory, staff, reporting | ⏳ Planned |
| Notifications | SMS / email / push reminders | ⏳ Planned |
| **Telegram Notifications** | Billing, reports & low-stock alerts pushed to owner + staff Telegram chats | ⏳ Planned |
| **AI Workflow Assistant** | AI drafted SOAP notes, visit summaries, billing/report narration | ⏳ Planned |
| User & Pet API | CRUD endpoints backed by PostgreSQL | 🟡 Partial (API) |

> ✅ = implemented in the `vetflow_ui` front-end (currently driven by mock data)
> 🟡 = scaffolded in `vetflow_api` (Next.js route handlers + Prisma)
> ⏳ = planned / not yet implemented

### 1.3 Domain Separation (Routing Architecture)

| Route Path | Owner | Purpose |
| :--- | :--- | :--- |
| `/` | Public / Marketing | Marketing overview, pricing, features |
| `/home` | Client | Client landing / dashboard entry |
| `/pets` | Client | Pet registry (passport-style cards) |
| `/pets/register` | Client | Register a new pet |
| `/booking` | Client | Booking history ledger |
| `/booking/schedule` | Client | 4-step appointment intake wizard |
| `/booking/confirmation` | Client | Booking confirmation screen |
| `/dashboard` | Client | Booking history / action list |
| `/staff/login` | Staff | Staff authentication |
| `/staff/dashboard` | Staff | Daily schedule cockpit + patient registry |

Client routes live under `(client)`, public under `(public)`, staff under `staff` to keep URLs clean and domain-separated.

### 1.4 Design System
- **Primary teal:** `#005c55` (`--color-primary`)
- **Surface:** `#faf9f8` / `#f7f9fb`
- **Charcoal slate:** `#1a1c1c` (`--color-on-surface`)
- Material Symbols iconography, Outfit (headings) + Inter (body) fonts.
- Full Material-style color token set defined in `globals.css` (primary/secondary/tertiary/error/outline/surface families).

---

## 2. Monorepo Layout

```
Vetflow_v2/
├── vetflow_api/      # Headless backend (Next.js Route Handlers + Prisma + PostgreSQL)
├── vetflow_ui/       # Client-facing web app (Next.js App Router + Tailwind v4 + shadcn)
├── playwright/       # Playwright screenshot capture (scripts committed, results ignored)
├── drafts/           # Static HTML design mockups (landing, booking modals, schedule)
├── client-*.html     # Standalone HTML prototypes
└── .agents/AGENTS.md # Project standards (routing, SEO, UI rules)
```

The two apps now live in **one unified Git repository** (`Vetflow`). The `playwright/` folder holds UI screenshot scripts; its generated timestamped result folders are gitignored.

### 2.1 Screenshot Capture (`playwright/`)

Playwright is used to capture the UI into **timestamped folders** per group:

```
playwright/
├── playwright.config.ts     # committed
├── package.json             # committed (@playwright/test)
├── landing/landing.spec.ts  # committed script
├── staff/staff.spec.ts      # committed script
└── utils/timestamp.ts       # committed helper
# Generated (gitignored):
#   playwright/landing/10-41PM - 12Dec2026/landing-full.jpg
#   playwright/staff/10-41PM - 12Dec2026/staff-login-full.jpg
```

Run: `cd playwright && npm install && npx playwright install chromium`, start the UI (`cd vetflow_ui && npm run dev`), then `npm run capture`. Scripts are version-controlled; generated results are not.

---

## 3. Technology Stack (Backend → Frontend)

### 3.1 Backend — `vetflow_api`

| Layer | Technology | Version | Notes |
| :--- | :--- | :--- | :--- |
| Runtime | **Node.js** | ≥ 20 | `@types/node ^20` |
| Framework | **Next.js** (Route Handlers / headless API) | `16.2.10` | App Router `src/app/**/route.ts` |
| Language | **TypeScript** | `^5` | `tsconfig.json`, `next-env.d.ts` |
| ORM | **Prisma** | `^7.8.0` | `prisma/schema.prisma` |
| Prisma Adapter | **@prisma/adapter-pg** | `^7.8.0` | PostgreSQL driver adapter |
| DB Driver | **pg** (node-postgres) | `^8.22.0` | `Pool` + `PrismaPg` adapter |
| Database | **PostgreSQL** | — | `DATABASE_URL` env |
| Config | **prisma.config.ts** | — | `dotenv/config`, schema path, migrations |
| Lint | **ESLint** + `eslint-config-next` | `^9` / `16.2.10` | |

**Backend structure:**
```
vetflow_api/
├── prisma/
│   ├── schema.prisma        # User, Pet models (PostgreSQL)
│   └── migrations/
├── prisma.config.ts
└── src/
    ├── app/
    │   ├── route.ts         # GET /  → health check
    │   ├── [slug]/route.ts  # dynamic GET
    │   └── users/route.ts   # GET/POST users (Prisma)
    └── lib/
        └── prisma.ts        # Prisma client singleton (pg adapter)
```

**Current Prisma models:**
- `User` — `id (uuid)`, `email (unique)`, `name`, `role` (USER/VET/ADMIN), timestamps, `pets[]`
- `Pet` — `id (uuid)`, `name`, `species`, `breed`, `age`, `ownerId → User`, timestamps

**API endpoints implemented:**
- `GET /` → `{ message: "Hello world!" }`
- `GET /users` → list users with pets
- `POST /users` → create user (`email` required)

### 3.2 Frontend — `vetflow_ui`

| Layer | Technology | Version | Notes |
| :--- | :--- | :--- | :--- |
| Framework | **Next.js** (App Router, RSC) | `16.2.10` | `src/app/` |
| UI Library | **React** / **React DOM** | `19.2.4` | |
| Language | **TypeScript** | `^5` | |
| Styling | **Tailwind CSS** | `^4` | `@tailwindcss/postcss`, CSS-first `@theme` |
| Component Kit | **shadcn** | `^4.13.1` | style `base-nova`, RSC, lucide icons |
| Headless UI | **@base-ui/react** | `^1.6.0` | accessible primitives |
| Styling utils | `class-variance-authority`, `clsx`, `tailwind-merge` | — | `cn()` in `lib/utils.ts` |
| Animation | **framer-motion** | `^12.42.2` | |
| Animation util | **tw-animate-css** | `^1.4.0` | |
| Icons | **lucide-react** | `^1.25.0` | + Google Material Symbols (CDN) |
| Lottie | **@lottiefiles/dotlottie-wc** | `0.9.14` (CDN) | interactive footer cat |
| Fonts | `next/font/google` — **Outfit**, **Inter** | — | `--font-outfit`, `--font-inter` |
| Lint | **ESLint** + `eslint-config-next` | `^9` / `16.2.10` | `npm run lint` |

**Frontend structure:**
```
vetflow_ui/
├── components.json          # shadcn config
├── postcss.config.mjs
├── eslint.config.mjs
├── public/                  # vetflow-logo.png
└── src/
    ├── app/
    │   ├── layout.tsx       # root layout, fonts, metadata
    │   ├── globals.css      # Tailwind v4 + full VetFlow color token system
    │   ├── page.tsx
    │   ├── (client)/        # client domain
    │   │   ├── home/        # client landing
    │   │   ├── pets/        # registry + register/
    │   │   ├── booking/     # history + schedule/ + confirmation/
    │   │   └── _components/ # ClientSidebar
    │   └── staff/
    │       └── login/       # staff auth + dashboard sections
    ├── components/
    │   ├── ClientSidebar.tsx
    │   ├── InteractiveLottieCat.tsx
    │   └── ui/button.tsx     # shadcn button
    └── lib/utils.ts
```

### 3.3 Shared / Cross-Cutting

| Concern | Technology |
| :--- | :--- |
| Repo host | Git (separate repos per folder) |
| Env config | `.env` (`DATABASE_URL`), `dotenv` |
| SEO | Next.js `metadata` exports, semantic HTML5, single `<h1>`/page |
| Styling tokens | Material 3-style CSS variables in `globals.css` |
| Icons | lucide-react + Material Symbols Outlined |
| API↔UI contract | JSON over Next.js Route Handlers (`{ success, data/error }`) |

---

## 4. Data Flow (Target Architecture)

```
┌─────────────┐      HTTP/JSON      ┌──────────────────┐     Prisma      ┌────────────┐
│  vetflow_ui │  ───────────────▶  │   vetflow_api    │ ──────────────▶ │ PostgreSQL │
│ (Next.js)   │  ◀───────────────  │ (Next.js Route)  │  ◀────────────── │            │
└─────────────┘                    └──────────────────┘                 └────────────┘
   React 19 / RSC                     Prisma 7 + pg adapter
   Tailwind v4 / shadcn
```

Currently the UI runs on **mock data** (hard-coded arrays in each page); the API + Prisma + PostgreSQL layer is scaffolded and ready to be wired in.

---

## 5. Standards & Conventions (from `.agents/AGENTS.md`)

- **Routing:** `(client)` / `(public)` / `staff` route groups for domain separation.
- **SEO:** every page exports `metadata`; one `<h1>` per page; semantic `<header>/<aside>/<main>/<section>/<footer>`; unique descriptive `id`s + `aria-label`s on interactive elements.
- **UI:** signature teal `#005c55`, soft surface `#f7f9fb`, charcoal `#191c1e`; smooth, non-distracting animations.
- **Next.js 16 note:** project pins Next `16.2.10` — consult `node_modules/next/dist/docs/` for breaking changes vs. prior knowledge.

---

## 6. Recommended Additions (for full POS + Inventory scope)

To complete the multi-branch POS/inventory vision, the following are not yet present and would be added:

- **Backend:** auth (JWT/session), RBAC middleware, branch/tenant model, full REST/CRUD for pets, appointments, inventory items, batches, transactions, invoices; Zod validation; rate limiting; migrations.
- **Database models:** `Branch`, `Appointment`, `Service`, `Staff`, `InventoryItem`, `StockBatch`, `Sale/Invoice`, `Payment`, `MedicalRecord`, `Notification`.
- **Frontend:** staff dashboard route, POS/checkout screen, inventory tables, branch switcher, charts (Chart.js/Recharts), React Hook Form + Zod, TanStack Query for server state, auth context.
- **AI + Notifications:** an AI service layer (summaries, SOAP drafts, report narration) and a **Telegram Bot** integration (Bot Token API) that pushes billing confirmations, daily/period reports, and low-stock/out-of-stock alerts to the **owner and employees** per branch, with opt-in chat mapping and queue/retry for delivery.
- **Infra:** unified monorepo tooling (pnpm/Turborepo), shared types package, CI, deployment (Vercel + managed Postgres).
```