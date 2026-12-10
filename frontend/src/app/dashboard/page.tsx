"use client";

import { FormEvent, useEffect, useState } from "react";
import { Database, LogOut, ShieldCheck, Users, ShoppingBag, MessageSquare, BarChart3 } from "lucide-react";
import { API_BASE } from "@/lib/api";

interface UserInfo {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

interface SummaryData {
  summary: {
    totalUsers: number;
    totalOrders: number;
    revenueBdt: number;
    openTickets: number;
  };
}

interface OrderRow {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  total_amount: string;
  currency: string;
  status: string;
  created_at: string;
}

interface TicketRow {
  id: string;
  name: string;
  email: string;
  subject: string;
  status: string;
  created_at: string;
}

export default function DashboardPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<UserInfo | null>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [summary, setSummary] = useState<SummaryData["summary"] | null>(null);
  const [orders, setOrders] = useState<OrderRow[]>([]);
  const [tickets, setTickets] = useState<TicketRow[]>([]);

  useEffect(() => {
    const savedToken = localStorage.getItem("shahed_jwt");
    const savedUser = localStorage.getItem("shahed_user");
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch(`${API_BASE}/reports/summary`, { headers }).then((r) => (r.ok ? r.json() : null)),
      fetch(`${API_BASE}/orders`, { headers }).then((r) => (r.ok ? r.json() : null)),
      fetch(`${API_BASE}/tickets`, { headers }).then((r) => (r.ok ? r.json() : null)),
    ])
      .then(([rep, ord, tkt]) => {
        if (rep?.summary) setSummary(rep.summary);
        if (ord?.orders) setOrders(ord.orders);
        if (tkt?.tickets) setTickets(tkt.tickets);
      })
      .catch(() => {});
  }, [token]);

  async function handleAuth(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const endpoint = mode === "login" ? "/auth/login" : "/auth/register";
      const body = mode === "login" ? { email, password } : { fullName, email, password };
      const res = await fetch(`${API_BASE}${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Authentication failed");
      localStorage.setItem("shahed_jwt", data.token);
      localStorage.setItem("shahed_user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reach Express API");
    } finally {
      setLoading(false);
    }
  }

  function logout() {
    localStorage.removeItem("shahed_jwt");
    localStorage.removeItem("shahed_user");
    setToken(null);
    setUser(null);
    setSummary(null);
    setOrders([]);
    setTickets([]);
  }

  if (!token || !user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20">
        <div className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-secondary">
              <ShieldCheck className="h-3.5 w-3.5" /> Express JWT Auth
            </span>
            <h1 className="mt-2 font-heading text-2xl font-semibold">
              {mode === "login" ? "CEO & Client Portal" : "Create Founder Account"}
            </h1>
            <p className="mt-1 text-xs text-muted-foreground">
              The very first registered account automatically receives the CEO/Admin role in PostgreSQL.
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-3">
            {mode === "register" && (
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name (e.g. Md Shahed)"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              />
            )}
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
            />
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 8 chars)"
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
            />

            {error && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
            >
              {loading ? "Authenticating..." : mode === "login" ? "Sign In" : "Register Account"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              setMode((m) => (m === "login" ? "register" : "login"));
              setError(null);
            }}
            className="w-full text-center font-mono text-xs text-muted-foreground hover:text-foreground"
          >
            {mode === "login"
              ? "Need to bootstrap your CEO account? Register →"
              : "Already registered? Sign in →"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-secondary">
            <Database className="h-3.5 w-3.5" /> PostgreSQL Live Control Center
          </span>
          <h1 className="mt-1 font-heading text-3xl font-semibold">
            Welcome, {user.fullName}
          </h1>
          <p className="font-mono text-xs text-muted-foreground">
            {user.email} · Role: {user.role.toUpperCase()}
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-xs font-mono text-muted-foreground hover:text-foreground"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      {summary && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card p-5">
            <Users className="h-4 w-4 text-primary" />
            <p className="mt-3 font-heading text-2xl font-semibold">{summary.totalUsers}</p>
            <p className="font-mono text-xs text-muted-foreground">Users in PostgreSQL</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <ShoppingBag className="h-4 w-4 text-primary" />
            <p className="mt-3 font-heading text-2xl font-semibold">{summary.totalOrders}</p>
            <p className="font-mono text-xs text-muted-foreground">Total Orders</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <BarChart3 className="h-4 w-4 text-secondary" />
            <p className="mt-3 font-heading text-2xl font-semibold">
              ৳{summary.revenueBdt.toLocaleString()}
            </p>
            <p className="font-mono text-xs text-muted-foreground">Booked Revenue (BDT)</p>
          </div>
          <div className="rounded-xl border border-border bg-card p-5">
            <MessageSquare className="h-4 w-4 text-primary" />
            <p className="mt-3 font-heading text-2xl font-semibold">{summary.openTickets}</p>
            <p className="font-mono text-xs text-muted-foreground">Open Support Tickets</p>
          </div>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="font-heading text-lg font-semibold">Recent Orders</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-muted-foreground">No orders recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="rounded-lg border border-border/70 bg-background p-3.5 text-sm">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-primary">{o.order_number}</span>
                    <span className="uppercase text-secondary">{o.status}</span>
                  </div>
                  <p className="mt-1 font-medium">{o.customer_name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {o.customer_email} · {o.currency} {Number(o.total_amount).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="font-heading text-lg font-semibold">Recent Project Inquiries</h2>
          {tickets.length === 0 ? (
            <p className="text-sm text-muted-foreground">No inquiries submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <div key={t.id} className="rounded-lg border border-border/70 bg-background p-3.5 text-sm">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-foreground font-medium">{t.name}</span>
                    <span className="uppercase text-primary">{t.status}</span>
                  </div>
                  <p className="mt-1 text-foreground/90">{t.subject}</p>
                  <p className="font-mono text-xs text-muted-foreground">{t.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
