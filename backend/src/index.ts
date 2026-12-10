import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import dotenv from "dotenv";
import { checkDbHealth } from "./config/db";
import authRoutes from "./routes/auth";
import productRoutes from "./routes/products";
import orderRoutes from "./routes/orders";
import reportRoutes from "./routes/reports";
import contentRoutes from "./routes/content";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 5000);

const defaultOrigins = [
  "http://localhost:3000",
  "https://shahed.com.bd",
  "https://www.shahed.com.bd",
];

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN
      ? process.env.CORS_ORIGIN.split(",").map((o) => o.trim())
      : defaultOrigins,
    credentials: true,
  })
);
app.use(express.json({ limit: "1mb" }));

// Health check endpoint (verifies Express + PostgreSQL connectivity)
app.get("/api/health", async (_req: Request, res: Response) => {
  const db = await checkDbHealth();
  res.status(db.ok ? 200 : 503).json({
    service: "shahed-me-backend",
    stack: "Node.js + Express.js + PostgreSQL",
    status: db.ok ? "healthy" : "degraded",
    database: db,
    timestamp: new Date().toISOString(),
  });
});

// Core API routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api", contentRoutes);

// 404 handler
app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: "API route not found" });
});

// Central error handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[Express Error]", err.message);
  res.status(500).json({
    error: process.env.NODE_ENV === "production" ? "Internal server error" : err.message,
  });
});

app.listen(PORT, () => {
  console.log(`[Shahed API] Express server running on http://localhost:${PORT}`);
});
