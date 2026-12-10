"use client";

import { FormEvent, useState } from "react";
import { Check, ShoppingBag, X } from "lucide-react";
import { API_BASE, Product } from "@/lib/api";

const CARD_ACCENTS = [
  {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    price: "text-blue-700",
    btn: "bg-blue-600 hover:bg-blue-700 text-white",
  },
  {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    price: "text-emerald-700",
    btn: "bg-emerald-600 hover:bg-emerald-700 text-white",
  },
  {
    badge: "bg-violet-50 text-violet-700 border-violet-200",
    price: "text-violet-700",
    btn: "bg-slate-900 hover:bg-violet-700 text-white",
  },
];

export default function ServiceOrderGrid({ products }: { products: Product[] }) {
  const [selected, setSelected] = useState<Product | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  async function placeOrder(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch(`${API_BASE}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          currency: "BDT",
          notes,
          items: [
            {
              productName: selected.name,
              quantity: 1,
              unitPrice: Number(selected.price_bdt),
            },
          ],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to place order");
      setFeedback({
        ok: true,
        message: `Order request ${data.order.order_number} received! Md Shahed will reach out shortly.`,
      });
      setCustomerName("");
      setCustomerEmail("");
      setCustomerPhone("");
      setNotes("");
    } catch (err) {
      setFeedback({
        ok: false,
        message: err instanceof Error ? err.message : "Could not submit order right now",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product, idx) => {
          const accent = CARD_ACCENTS[idx % CARD_ACCENTS.length];
          return (
            <div
              key={product.id}
              className="card-elevated flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <span
                  className={`inline-block rounded-full border px-3 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${accent.badge}`}
                >
                  {product.category}
                </span>
                <h3 className="mt-3 font-heading text-xl font-bold text-slate-900">
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {product.summary}
                </p>

                <div className="mt-5 flex items-baseline gap-2 border-y border-slate-100 py-3.5">
                  <span className={`font-heading text-2xl font-bold ${accent.price}`}>
                    ৳{Number(product.price_bdt).toLocaleString()}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    / ${Number(product.price_usd)} USD · ~{product.delivery_days}d
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {(product.features || []).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelected(product);
                  setFeedback(null);
                }}
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition-colors ${accent.btn}`}
              >
                <ShoppingBag className="h-4 w-4" />
                Order Package
              </button>
            </div>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-600">
                  Project Order Request
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold text-slate-900">
                  {selected.name}
                </h3>
                <p className="font-mono text-xs text-emerald-700 font-medium">
                  ৳{Number(selected.price_bdt).toLocaleString()} BDT (${Number(selected.price_usd)} USD)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={placeOrder} className="mt-5 space-y-3">
              <input
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Full Name *"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <input
                required
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Email Address *"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <input
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Brief requirements or domain name..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:bg-white focus:outline-none"
              />

              {feedback && (
                <div
                  className={`rounded-xl border p-3 text-xs ${
                    feedback.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-800"
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
              >
                {submitting ? "Creating Order..." : "Confirm Order Request"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
