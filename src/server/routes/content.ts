import { Router } from "express";
import { z } from "zod";
import { query } from "../config/db";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = Router();

const ticketSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(180),
  phone: z.string().max(40).optional(),
  subject: z.string().min(3).max(200),
  message: z.string().min(10).max(4000),
  budgetRange: z.string().max(80).optional(),
});

router.get("/projects", async (_req, res, next) => {
  try {
    const result = await query(
      `SELECT * FROM projects ORDER BY sort_order ASC, created_at DESC`
    );
    return res.json({ projects: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.get("/blog", async (_req, res, next) => {
  try {
    const result = await query(
      `SELECT id, slug, title, excerpt, category, cover_image, read_time_minutes, published_at, updated_at
       FROM blog_posts WHERE published = TRUE ORDER BY published_at DESC`
    );
    return res.json({ posts: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.get("/blog/:slug", async (req, res, next) => {
  try {
    const result = await query(
      `SELECT * FROM blog_posts WHERE slug = $1 AND published = TRUE`,
      [req.params.slug]
    );
    if (!result.rows[0]) {
      return res.status(404).json({ error: "Article not found" });
    }
    return res.json({ post: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.post("/tickets", async (req, res, next) => {
  try {
    const parsed = ticketSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Please check your inquiry fields", details: parsed.error.flatten() });
    }
    const t = parsed.data;
    const result = await query(
      `INSERT INTO support_tickets (name, email, phone, subject, message, budget_range)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, status, created_at`,
      [
        t.name.trim(),
        t.email.trim().toLowerCase(),
        t.phone?.trim() || null,
        t.subject.trim(),
        t.message.trim(),
        t.budgetRange?.trim() || null,
      ]
    );
    return res.status(201).json({ ticket: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.get("/tickets", requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const result = await query(
      `SELECT * FROM support_tickets ORDER BY created_at DESC LIMIT 100`
    );
    return res.json({ tickets: result.rows });
  } catch (err) {
    return next(err);
  }
});

export default router;
