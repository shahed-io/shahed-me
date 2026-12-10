"use client";

import { FormEvent, useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { API_BASE } from "@/lib/api";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [budgetRange, setBudgetRange] = useState("BDT 50,000 – 100,000");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch(`${API_BASE}/tickets`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, subject, budgetRange, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || "Could not submit inquiry");
      }
      setStatus({
        type: "ok",
        text: `Inquiry received (#${String(data.ticket?.id || "").slice(0, 8)}). Thank you — I will reply within 24 hours.`,
      });
      setName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setStatus({
        type: "err",
        text:
          err instanceof Error
            ? err.message
            : "Could not send inquiry right now. Please try WhatsApp or email directly.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-border bg-card p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
            Full Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1XXX-XXXXXX"
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
            Estimated Budget
          </label>
          <select
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            <option>BDT 20,000 – 50,000</option>
            <option>BDT 50,000 – 100,000</option>
            <option>BDT 100,000+</option>
            <option>USD $500 – $2,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
          Project Subject *
        </label>
        <input
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Custom E-Commerce Store, Corporate Website, or Web Application"
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-mono uppercase tracking-wider text-muted-foreground mb-1.5">
          Project Details *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your goals, timeline, and required features..."
          className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none"
        />
      </div>

      {status && (
        <div
          className={`flex items-start gap-2 rounded-lg border p-3 text-sm ${
            status.type === "ok"
              ? "border-secondary/40 bg-secondary/10 text-secondary"
              : "border-red-500/40 bg-red-500/10 text-red-300"
          }`}
        >
          {status.type === "ok" && <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />}
          <span>{status.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60 transition-opacity"
      >
        <Send className="h-4 w-4" />
        {loading ? "Sending..." : "Send Project Inquiry"}
      </button>
    </form>
  );
}
