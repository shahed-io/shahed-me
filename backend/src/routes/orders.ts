import { Router } from "express";
import { z } from "zod";
import { pool, query } from "../config/db";
import { AuthRequest, requireAdmin, requireAuth } from "../middleware/auth";

const router = Router();

const createOrderSchema = z.object({
  customerName: z.string().min(2).max(120),
  customerEmail: z.string().email().max(180),
  customerPhone: z.string().max(40).optional(),
  currency: z.enum(["BDT", "USD"]).default("BDT"),
  notes: z.string().max(2000).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().uuid().optional(),
        productName: z.string().min(2).max(180),
        quantity: z.number().int().positive().default(1),
        unitPrice: z.number().nonnegative(),
      })
    )
    .min(1),
});

router.post("/", async (req, res, next) => {
  const parsed = createOrderSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid order payload", details: parsed.error.flatten() });
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const data = parsed.data;
    const totalAmount = data.items.reduce(
      (sum, item) => sum + item.unitPrice * item.quantity,
      0
    );
    const orderNumber = `SHD-${Date.now().toString(36).toUpperCase()}`;

    const orderRes = await client.query(
      `INSERT INTO orders (order_number, customer_name, customer_email, customer_phone, currency, total_amount, notes)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        orderNumber,
        data.customerName.trim(),
        data.customerEmail.trim().toLowerCase(),
        data.customerPhone?.trim() || null,
        data.currency,
        totalAmount,
        data.notes?.trim() || null,
      ]
    );
    const order = orderRes.rows[0];

    for (const item of data.items) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, product_name, quantity, unit_price)
         VALUES ($1, $2, $3, $4, $5)`,
        [order.id, item.productId || null, item.productName, item.quantity, item.unitPrice]
      );
    }

    await client.query("COMMIT");
    return res.status(201).json({ order });
  } catch (err) {
    await client.query("ROLLBACK");
    return next(err);
  } finally {
    client.release();
  }
});

router.get("/", requireAuth, async (req: AuthRequest, res, next) => {
  try {
    const isAdmin = req.user?.role === "admin" || req.user?.role === "ceo";
    const result = isAdmin
      ? await query(`SELECT * FROM orders ORDER BY created_at DESC LIMIT 100`)
      : await query(
          `SELECT * FROM orders WHERE customer_email = $1 OR user_id = $2 ORDER BY created_at DESC`,
          [req.user!.email, req.user!.sub]
        );
    return res.json({ orders: result.rows });
  } catch (err) {
    return next(err);
  }
});

router.patch("/:id/status", requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const status = z
      .enum(["pending", "confirmed", "in_progress", "completed", "cancelled"])
      .safeParse(req.body?.status);
    if (!status.success) {
      return res.status(400).json({ error: "Invalid order status" });
    }
    const result = await query(
      `UPDATE orders SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
      [status.data, req.params.id]
    );
    if (!result.rows[0]) {
      return res.status(404).json({ error: "Order not found" });
    }
    return res.json({ order: result.rows[0] });
  } catch (err) {
    return next(err);
  }
});

export default router;
