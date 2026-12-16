"use client";

import { FormEvent, useEffect, useState } from "react";
import { Database, LogOut, ShieldCheck, Users, ShoppingBag, MessageSquare, BarChart3 } from "lucide-react";
import { API_BASE, parseApiResponse } from "@/lib/api";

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
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("shahed_jwt");
        localStorage.removeItem("shahed_user");
      }
    }
  }, []);

  useEffect(() => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };

    Promise.all([
      fetch(`${API_BASE}/reports/summary`, { headers }).then((r) =>
        r.ok ? parseApiResponse<{ summary?: SummaryData["summary"] }>(r).catch(() => null) : null
      ),
      fetch(`${API_BASE}/orders`, { headers }).then((r) =>
        r.ok ? parseApiResponse<{ orders?: OrderRow[] }>(r).catch(() => null) : null
      ),
      fetch(`${API_BASE}/tickets`, { headers }).then((r) =>
        r.ok ? parseApiResponse<{ tickets?: TicketRow[] }>(r).catch(() => null) : null
      ),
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
      const data = await parseApiResponse<{ token: string; user: UserInfo }>(res);
      localStorage.setItem("shahed_jwt", data.token);
      localStorage.setItem("shahed_user", JSON.stringify(data.user));
      setToken(data.token);
      setUser(data.user);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reach backend server");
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
        <div className="rounded-2xl card-elevated p-6 sm:p-8 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" /> Secure Portal
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold text-slate-900">
              {mode === "login" ? "CEO & Client Portal" : "Create Account"}
            </h1>
            <p className="mt-1 text-xs text-slate-600">
              Sign in to manage projects, orders, reports, and client inquiries.
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-3">
            {mode === "register" && (
              <input
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Full Name (e.g. Md Shahed)"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
            )}
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Address"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
            <input
              required
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 8 chars)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
            />

            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
            >
              {loading ? "Signing in..." : mode === "login" ? "Sign In" : "Create Account"}
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              setMode((m) => (m === "login" ? "register" : "login"));
              setError(null);
            }}
            className="w-full text-center font-mono text-xs font-medium text-blue-600 hover:underline"
          >
            {mode === "login"
              ? "Need a new account? Register →"
              : "Already registered? Sign in →"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 space-y-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600">
            <Database className="h-3.5 w-3.5" /> Executive Control Center
          </span>
          <h1 className="mt-1 font-heading text-3xl font-bold text-slate-900">
            Welcome, {user.fullName}
          </h1>
          <p className="font-mono text-xs text-slate-500">
            {user.email} · Role: <span className="font-semibold text-blue-700">{user.role.toUpperCase()}</span>
          </p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-mono font-semibold text-slate-700 hover:bg-slate-50"
        >
          <LogOut className="h-3.5 w-3.5" /> Sign Out
        </button>
      </div>

      {summary && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-5">
            <Users className="h-5 w-5 text-blue-600" />
            <p className="mt-3 font-heading text-2xl font-bold text-slate-900">{summary.totalUsers}</p>
            <p className="font-mono text-xs font-medium text-blue-700">Registered Users</p>
          </div>
          <div className="rounded-2xl border border-violet-100 bg-violet-50/40 p-5">
            <ShoppingBag className="h-5 w-5 text-violet-600" />
            <p className="mt-3 font-heading text-2xl font-bold text-slate-900">{summary.totalOrders}</p>
            <p className="font-mono text-xs font-medium text-violet-700">Total Orders</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5">
            <BarChart3 className="h-5 w-5 text-emerald-600" />
            <p className="mt-3 font-heading text-2xl font-bold text-slate-900">
              ৳{summary.revenueBdt.toLocaleString()}
            </p>
            <p className="font-mono text-xs font-medium text-emerald-700">Booked Revenue (BDT)</p>
          </div>
          <div className="rounded-2xl border border-amber-100 bg-amber-50/40 p-5">
            <MessageSquare className="h-5 w-5 text-amber-600" />
            <p className="mt-3 font-heading text-2xl font-bold text-slate-900">{summary.openTickets}</p>
            <p className="font-mono text-xs font-medium text-amber-800">Open Inquiries</p>
          </div>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-2xl card-elevated p-6 space-y-4">
          <h2 className="font-heading text-lg font-bold text-slate-900">Recent Orders</h2>
          {orders.length === 0 ? (
            <p className="text-sm text-slate-500">No orders recorded yet.</p>
          ) : (
            <div className="space-y-3">
              {orders.map((o) => (
                <div key={o.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="font-semibold text-blue-700">{o.order_number}</span>
                    <span className="uppercase font-semibold text-emerald-700">{o.status}</span>
                  </div>
                  <p className="mt-1 font-semibold text-slate-900">{o.customer_name}</p>
                  <p className="font-mono text-xs text-slate-600">
                    {o.customer_email} · {o.currency} {Number(o.total_amount).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="rounded-2xl card-elevated p-6 space-y-4">
          <h2 className="font-heading text-lg font-bold text-slate-900">Recent Project Inquiries</h2>
          {tickets.length === 0 ? (
            <p className="text-sm text-slate-500">No inquiries submitted yet.</p>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <div key={t.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-sm">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-slate-900 font-semibold">{t.name}</span>
                    <span className="uppercase font-semibold text-amber-700">{t.status}</span>
                  </div>
                  <p className="mt-1 text-slate-800">{t.subject}</p>
                  <p className="font-mono text-xs text-slate-500">{t.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
