"use client";

import { FormEvent, useState } from "react";
import { Send, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { API_BASE, parseApiResponse } from "@/lib/api";
import { SOCIAL_LINKS } from "@/lib/identity";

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
      const data = await parseApiResponse<{ ticket?: { id?: string } }>(res);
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
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl card-elevated p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Full Name *
          </label>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Email Address *
          </label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+880 1XXX-XXXXXX"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            Estimated Budget
          </label>
          <select
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
          >
            <option>BDT 20,000 – 50,000</option>
            <option>BDT 50,000 – 100,000</option>
            <option>BDT 100,000+</option>
            <option>USD $500 – $2,000+</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
          Project Subject *
        </label>
        <input
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="e.g. Custom E-Commerce Store, Corporate Website, or Web Application"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
          Project Details *
        </label>
        <textarea
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your goals, timeline, and required features..."
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
        />
      </div>

      {status && (
        <div
          className={`space-y-2.5 rounded-xl border p-3.5 text-sm font-medium ${
            status.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          <div className="flex items-start gap-2">
            {status.type === "ok" && (
              <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-emerald-600" />
            )}
            <span>{status.text}</span>
          </div>
          {status.type === "err" && (
            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href={`mailto:${SOCIAL_LINKS.emailRaw}?subject=${encodeURIComponent(subject || "Project Inquiry")}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nBudget: ${budgetRange}\n\n${message}`)}`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-blue-700 hover:bg-blue-50"
              >
                <Mail className="h-3.5 w-3.5" />
                Send via Email
              </a>
              <a
                href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(`Hi Md Shahed, I'm ${name || "interested in a project"} (${subject || "Web Project"}): ${message}`)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Send via WhatsApp
              </a>
            </div>
          )}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-60 transition-colors"
      >
        <Send className="h-4 w-4" />
        {loading ? "Sending..." : "Send Project Inquiry"}
      </button>
    </form>
  );
}
