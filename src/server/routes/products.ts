import { Router } from "express";
import { z } from "zod";
import { query } from "../config/db";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = Router();

const createProductSchema = z.object({
  slug: z.string().min(2).max(140),
  name: z.string().min(2).max(180),
  category: z.string().min(2).max(80),
  summary: z.string().min(5),
  description: z.string().optional(),
  priceBdt: z.number().nonnegative(),
  priceUsd: z.number().nonnegative(),
  billingCycle: z.enum(["one_time", "monthly", "custom"]).default("one_time"),
  deliveryDays: z.number().int().positive().default(7),
  features: z.array(z.string()).default([]),
  imageUrl: z.string().optional(),
  isFeatured: z.boolean().default(false),
});

router.get("/", async (req, res, next) => {
  try {
    const category = typeof req.query.category === "string" ? req.query.category : undefined;
    const sql = category
      ? `SELECT * FROM products WHERE is_active = TRUE AND category = $1 ORDER BY is_featured DESC, created_at DESC`
      : `SELECT * FROM products WHERE is_active = TRUE ORDER BY is_featured DESC, created_at DESC`;
    const result = await query(sql, category ? [category] : []);
    return res.json({ products: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.get("/:slug", async (req, res, next) => {
  try {
    const result = await query(
      `SELECT * FROM products WHERE slug = $1 AND is_active = TRUE`,
      [req.params.slug]
    );
    if (!result.rows[0]) {
      return res.status(404).json({ error: "Product not found" });
    }
    return res.json({ product: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

router.post("/", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const parsed = createProductSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid product payload", details: parsed.error.flatten() });
    }
    const p = parsed.data;
    const result = await query(
      `INSERT INTO products (slug, name, category, summary, description, price_bdt, price_usd, billing_cycle, delivery_days, features, image_url, is_featured)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,$11,$12)
       RETURNING *`,
      [
        p.slug,
        p.name,
        p.category,
        p.summary,
        p.description || null,
        p.priceBdt,
        p.priceUsd,
        p.billingCycle,
        p.deliveryDays,
        JSON.stringify(p.features),
        p.imageUrl || null,
        p.isFeatured,
      ]
    );
    return res.status(201).json({ product: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

export default router;
