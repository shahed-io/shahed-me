import { Router } from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { query } from "../config/db";
import { AuthRequest, requireAuth, signToken } from "../middleware/auth";

const router = Router();

const registerSchema = z.object({
  fullName: z.string().min(2).max(120),
  email: z.string().email().max(180),
  password: z.string().min(8).max(128),
  phone: z.string().max(40).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

router.post("/register", async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid input", details: parsed.error.flatten() });
    }

    const { fullName, email, password, phone } = parsed.data;
    const normalizedEmail = email.trim().toLowerCase();

    const existing = await query("SELECT id FROM users WHERE email = $1", [normalizedEmail]);
    if (existing.rowCount && existing.rowCount > 0) {
      return res.status(409).json({ error: "An account with this email already exists" });
    }

    // First user automatically becomes CEO/admin so the founder can bootstrap easily
    const countRes = await query<{ count: string }>("SELECT COUNT(*)::text AS count FROM users");
    const role = Number(countRes.rows[0]?.count || "0") === 0 ? "ceo" : "customer";

    const passwordHash = await bcrypt.hash(password, 12);
    const inserted = await query<{
      id: string;
      full_name: string;
      email: string;
      role: "admin" | "ceo" | "editor" | "customer";
      phone: string | null;
      created_at: string;
    }>(
      `INSERT INTO users (full_name, email, password_hash, role, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, full_name, email, role, phone, created_at`,
      [fullName.trim(), normalizedEmail, passwordHash, role, phone?.trim() || null]
    );

    const user = inserted.rows[0];
    const token = signToken({
      sub: user.id,
      email: user.email,
      role: user.role,
      fullName: user.full_name,
    });

    return res.status(201).json({
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        createdAt: user.created_at,
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: "Invalid credentials payload" });
    }

    const normalizedEmail = parsed.data.email.trim().toLowerCase();
    const result = await query<{
      id: string;
      full_name: string;
      email: string;
      password_hash: string;
      role: "admin" | "ceo" | "editor" | "customer";
      is_active: boolean;
    }>(
      `SELECT id, full_name, email, password_hash, role, is_active
       FROM users WHERE email = $1`,
      [normalizedEmail]
    );

    const user = result.rows[0];
    if (!user || !user.is_active) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const match = await bcrypt.compare(parsed.data.password, user.password_hash);
    if (!match) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    const token = signToken({
      sub: user.id,
      email: user.email,
      role: user.role,
      fullName: user.full_name,
    });

    return res.json({
      token,
      user: {
        id: user.id,
        fullName: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return next(err);
  }
});

router.get("/me", requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const result = await query(
      `SELECT id, full_name, email, role, phone, avatar_url, created_at
       FROM users WHERE id = $1`,
      [req.user!.sub]
    );
    if (!result.rows[0]) {
      return res.status(404).json({ error: "User not found" });
    }
    return res.json({ user: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

export default router;
