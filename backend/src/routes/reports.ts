import { Router } from "express";
import { query } from "../config/db";
import { requireAdmin, requireAuth } from "../middleware/auth";

const router = Router();

// Public non-sensitive platform snapshot for the architecture & portfolio metrics
router.get("/public", async (_req, res, next) => {
  try {
    const [productsRes, projectsRes, blogRes, reportsRes] = await Promise.all([
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM products WHERE is_active = TRUE"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM projects"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM blog_posts WHERE published = TRUE"),
      query("SELECT id, report_type, period_label, title, metrics, created_at FROM reports ORDER BY created_at DESC LIMIT 6"),
    ]);

    return res.json({
      counts: {
        products: Number(productsRes.rows[0]?.count || 0),
        projects: Number(projectsRes.rows[0]?.count || 0),
        blogPosts: Number(blogRes.rows[0]?.count || 0),
      },
      snapshots: reportsRes.rows,
    });
  } catch (err) {
    return next(err);
  }
});

// Executive dashboard full SQL report (Admin / CEO only)
router.get("/summary", requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const [usersRes, ordersRes, revenueRes, ticketsRes, reportsRes] = await Promise.all([
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM users"),
      query<{ count: string }>("SELECT COUNT(*)::text AS count FROM orders"),
      query<{ total_bdt: string }>(
        "SELECT COALESCE(SUM(total_amount), 0)::text AS total_bdt FROM orders WHERE currency = 'BDT' AND status != 'cancelled'"
      ),
      query<{ open_count: string }>(
        "SELECT COUNT(*)::text AS open_count FROM support_tickets WHERE status = 'open'"
      ),
      query("SELECT * FROM reports ORDER BY created_at DESC LIMIT 20"),
    ]);

    return res.json({
      summary: {
        totalUsers: Number(usersRes.rows[0]?.count || 0),
        totalOrders: Number(ordersRes.rows[0]?.count || 0),
        revenueBdt: Number(revenueRes.rows[0]?.total_bdt || 0),
        openTickets: Number(ticketsRes.rows[0]?.open_count || 0),
      },
      reports: reportsRes.rows,
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
