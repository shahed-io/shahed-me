<div align="center">

# 🌐 Md Shahed

### Senior Full-Stack Web Developer & Official Agency Platform of Shahed IT

Designed & Developed by [Md Shahed](https://shahed.com.bd)

[![Status](https://img.shields.io/badge/STATUS-LIVE_%26_ACTIVE-6366F1?style=for-the-badge&labelColor=4B5563)](https://shahed.com.bd)
[![Next.js 15](https://img.shields.io/badge/NEXT.JS_15-SSR-000000?style=for-the-badge&logo=nextdotjs&logoColor=white&labelColor=4B5563)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/REACT_19-FRONTEND-0EA5E9?style=for-the-badge&logo=react&logoColor=61DAFB&labelColor=4B5563)](https://react.dev)

[![TypeScript](https://img.shields.io/badge/TYPESCRIPT-TYPE--SAFE-2563EB?style=for-the-badge&logo=typescript&logoColor=white&labelColor=4B5563)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/TAILWIND_CSS-STYLING-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white&labelColor=4B5563)](https://tailwindcss.com)
[![Express & PostgreSQL](https://img.shields.io/badge/EXPRESS_%2B_POSTGRESQL-BACKEND-10B981?style=for-the-badge&logo=postgresql&logoColor=white&labelColor=4B5563)](https://www.postgresql.org)

[🌐 Live Website](https://shahed.com.bd) • [About](#about) • [Tech Stack](#tech-stack) • [Structure](#structure) • [Features & Routes](#features-routes) • [Installation](#installation) • [Deployment](#deployment)

</div>

---

<a id="about"></a>

## 👨‍💻 About Md Shahed

**Md Shahed ([shahed.com.bd](https://shahed.com.bd))** হলো বাংলাদেশের একজন উদ্যোক্তা, **Shahed IT** (প্রতিষ্ঠিত ২০১৯)-এর CEO & Founder এবং Senior Full-Stack Web Developer-এর অফিশিয়াল ওয়েবসাইট ও ক্লায়েন্ট সার্ভিস প্ল্যাটফর্ম। দ্রুত SSR পারফরম্যান্স, ক্লিন হোয়াইট এডিটোরিয়াল UI/UX, নিরাপদ REST API এবং রিলেশনাল ডাটাবেসের মাধ্যমে দেশি ও আন্তর্জাতিক ক্লায়েন্টদের নির্ভরযোগ্য ওয়েব সলিউশন দেওয়াই এর মূল লক্ষ্য।

প্ল্যাটফর্মটি যেসব মূল বিষয়ের ওপর ভিত্তি করে তৈরি:

- 💻 Full-spectrum web development showcase (Custom Web Apps, SaaS, E-Commerce, WordPress & Corporate Sites)
- ⚡ Fast server-rendered Next.js 15 App Router pages with SEO & OpenGraph metadata
- 🛍️ Service & package catalog with direct client order request workflow
- 🔐 JWT-authenticated CEO & Client Portal for tracking orders, inquiries & revenue metrics
- ✍️ Built-in engineering journal & case study portfolio powered by PostgreSQL
- 🎨 Pure-white senior editorial UI/UX with accessible multi-color typography

---

<a id="tech-stack"></a>

## 🛠️ Tech Stack

| Layer | Technology | Role & Purpose |
| :--- | :--- | :--- |
| **Frontend** | Next.js 15 (App Router) + React 19 | SSR/ISR rendering, routing, SEO metadata & fast client transitions |
| **Language** | TypeScript 5 | End-to-end static type safety across frontend & backend |
| **Styling & UI** | Tailwind CSS 3 + Lucide Icons | Pure-white editorial design system, responsive grid & color-coded cards |
| **Backend API** | Node.js 20+ & Express.js 4 | Decoupled REST API, business logic, Helmet security & CORS |
| **Auth & Validation** | JWT (`jsonwebtoken`), `bcryptjs`, `zod` | Stateless role-based authentication (`ceo`, `admin`, `customer`) & payload validation |
| **Database** | PostgreSQL 16 (`pg` Pool) | Normalized relational storage for users, products, orders, reports, posts & tickets |
| **DevOps** | Docker & Docker Compose | One-command containerized PostgreSQL + Express API + Next.js stack |

---

<a id="structure"></a>

## 📂 Structure

```text
shahed-me/
├── public/                     # Portraits, project covers, favicon, sitemap, robots.txt
├── src/
│   ├── app/                    # Next.js 15 App Router pages: /, /about, /projects, /services, /blog, /contact, /dashboard
│   ├── components/             # Navbar, Footer, CapabilitiesSection, ServiceOrderGrid, ContactForm
│   ├── lib/                    # Canonical identity, social links & typed API client
│   └── server/                 # Node.js + Express.js REST API
│       ├── config/             # PostgreSQL connection pool (db.ts) & schema initializer (initDb.ts)
│       ├── middleware/         # JWT authentication & CEO/Admin RBAC guards
│       ├── routes/             # auth.ts, products.ts, orders.ts, reports.ts, content.ts
│       ├── app.ts              # Express app & /api/health endpoint
│       └── index.ts            # Standalone Express dev entrypoint (Port 5000)
├── database/                   # PostgreSQL SQL Schema & Initial Seed Data
│   ├── schema.sql              # Tables, constraints & performance indexes
│   └── seed.sql                # Initial services, portfolio case studies, blog posts & reports
├── scripts/
│   ├── build-static.js         # Static export helper
│   ├── dev.js                  # Unified local dev runner (Express API + Next.js)
│   └── postbuild.js            # Populates dist/ for Hostinger static fallback
├── Dockerfile                  # Unified single-container app build
├── docker-compose.yml          # Unified app + PostgreSQL orchestration
├── next.config.ts              # Root Next.js configuration
├── tailwind.config.ts          # Root Tailwind CSS configuration
├── tsconfig.json               # Next.js TypeScript configuration
├── tsconfig.server.json        # Express API TypeScript configuration
├── server.js                   # Unified Express + Next.js production entrypoint
└── package.json                # Single unified package.json for everything
```

---

<a id="features-routes"></a>

## ✨ Features & Routes

### Frontend Pages

| Route | Description |
| :--- | :--- |
| `/` | Editorial hero, credibility highlights, full-spectrum capabilities, featured work, packages, journal & inquiry form |
| `/about` | Founder biography, North Bengal story, verified profiles & Shahed IT milestones since 2019 |
| `/projects` | Production web development & e-commerce case studies with impact metrics |
| `/services` | Web development packages with interactive order submission modal |
| `/blog` & `/blog/[slug]` | Articles and field notes on web engineering, e-commerce performance & growth |
| `/contact` | Direct project inquiry form + email & WhatsApp channels |
| `/dashboard` | JWT-protected CEO & Client Portal displaying live users, orders, BDT revenue & open tickets |

### Backend REST API Endpoints

| Method & Endpoint | Access | Description |
| :--- | :--- | :--- |
| `GET /api/health` | Public | Express API & PostgreSQL live latency health check |
| `POST /api/auth/register` | Public | Register account (first account automatically receives `ceo` role) |
| `POST /api/auth/login` | Public | Authenticate user and issue 7-day JWT |
| `GET /api/auth/me` | Auth | Fetch current authenticated user profile |
| `GET /api/products` | Public | List active web development service packages |
| `POST /api/orders` | Public | Create transactional client order + order items in PostgreSQL |
| `GET /api/orders` | Auth | List all orders (`ceo`/`admin`) or own orders (`customer`) |
| `GET /api/projects` | Public | List portfolio case studies |
| `GET /api/blog` & `GET /api/blog/:slug` | Public | List published articles or fetch a single post by slug |
| `POST /api/tickets` & `GET /api/tickets` | Public / Admin | Submit project inquiry or review all client inquiries |
| `GET /api/reports/summary` | Admin / CEO | Aggregated SQL metrics for users, orders, revenue & open tickets |

---

<a id="installation"></a>

## ⚙️ Installation

### Option 1: Docker Compose (Recommended)

```bash
git clone https://github.com/shahed-io/shahed-me.git
cd shahed-me
docker compose up --build
```

- **Unified App (Frontend + API):** `http://localhost:3000`
- **API Health:** `http://localhost:3000/api/health`
- **PostgreSQL:** `localhost:5432` (`shahed_db`)

### Option 2: Local Node.js + Local PostgreSQL

1. **Install dependencies in the single root folder:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   - Copy `.env.example` → `.env` and set your PostgreSQL `DATABASE_URL` and `JWT_SECRET`.
3. **Initialize PostgreSQL schema & seed data:**
   ```bash
   npm run db:init
   ```
4. **Start unified development (API + Next.js) with one command:**
   ```bash
   npm run dev
   ```

---

<a id="deployment"></a>

## 🚀 Deployment

### Hostinger Deployment Settings (Node.js Web App)

| Setting | Value |
| :--- | :--- |
| **Framework / Preset** | `Express` (or `Other` / Node.js — **not** `Vite`) |
| **Node version** | `20` |
| **Build command** | `npm run build` |
| **Entry file** | `server.js` |
| **Output directory** | *(leave empty / blank)* |
| **Start command** | `npm start` (runs `node server.js`) |

### Environment Variables

| Variable | Service | Example / Description |
| :--- | :--- | :--- |
| `PORT` | Unified Server | `3000` (injected automatically by Hostinger) |
| `DATABASE_URL` | Backend | `postgresql://user:password@host:5432/shahed_db` |
| `JWT_SECRET` | Backend | Strong random secret (minimum 32 characters) |
| `CORS_ORIGIN` | Backend | `https://shahed.com.bd` |
| `NEXT_PUBLIC_API_URL` | Frontend | Optional (defaults to `/api` on same domain) |

### Production Build & Start

```bash
# Typecheck & build both backend and frontend
npm run typecheck
npm run build

# Start unified Express + Next.js production server
npm start
```

---

<div align="center">

**Md Shahed — CEO & Founder of Shahed IT (Rajshahi, Bangladesh)**

[🌐 shahed.com.bd](https://shahed.com.bd) • [📘 Facebook](https://www.facebook.com/shahed.io) • [💼 LinkedIn](https://linkedin.com/in/info-shahedit) • [🐙 GitHub](https://github.com/shahed-io) • [✉️ ceo@shahed.com.bd](mailto:ceo@shahed.com.bd)

</div>
