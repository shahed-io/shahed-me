# Shahed.com.bd v2 — Full-Stack Rebuild

Rebuilt for **Md Shahed** (CEO & Founder of Shahed IT, Rajshahi, Bangladesh) with the merged Facebook (`facebook.com/shahed.io`) profile and the exact three-tier production architecture:

```
Frontend: Next.js (TypeScript + Tailwind CSS, App Router)
    ↓  API Request (JSON + JWT)
Backend: Node.js + Express.js (Auth + REST API + Business Logic + Zod)
    ↓  Database Query (Parameterized SQL via pg)
Database: PostgreSQL (Users, Products, Orders, Reports, Projects, Blog Posts, Support Tickets)
```

## Folder Structure

- `database/schema.sql` — PostgreSQL tables & indexes (`users`, `products`, `orders`, `order_items`, `reports`, `projects`, `blog_posts`, `support_tickets`)
- `database/seed.sql` — Initial seed data for Shahed IT services, portfolio projects, blog articles, and reports
- `backend/` — Node.js + Express.js + TypeScript REST API (`PORT=5000`)
- `frontend/` — Next.js 15 App Router frontend (`PORT=3000`)
- `docker-compose.yml` — One-command PostgreSQL 16 + Backend + Frontend stack

## Quick Start (Docker — Recommended)

```bash
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API Health: `http://localhost:5000/api/health`
- PostgreSQL: `localhost:5432` (`shahed_db`)

## Quick Start (Local Node.js + Local PostgreSQL)

1. Copy `.env.example` to `.env` in both `backend/` and `frontend/`, and set `DATABASE_URL` to your PostgreSQL instance.
2. Initialize the database schema & seed data:
   ```bash
   cd backend
   npm install
   npm run db:init
   npm run dev
   ```
3. Start the Next.js frontend:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
4. Visit `http://localhost:3000/dashboard` to register the first account (automatically assigned the `ceo` role).
