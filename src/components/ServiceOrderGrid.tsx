"use client";

import { FormEvent, useState } from "react";
import { Check, Mail, MessageCircle, ShoppingBag, X } from "lucide-react";
import { API_BASE, parseApiResponse, Product } from "@/lib/api";
import { SOCIAL_LINKS } from "@/lib/identity";
import ScrollReveal from "@/components/ScrollReveal";

const CARD_THEMES = [
  {
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    accentBar: "from-blue-600 to-indigo-600",
    priceColor: "text-blue-700",
    checkColor: "text-blue-600",
    button:
      "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white hover:border-blue-600",
  },
  {
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    accentBar: "from-emerald-500 to-teal-600",
    priceColor: "text-emerald-700",
    checkColor: "text-emerald-600",
    button:
      "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white hover:border-emerald-600",
  },
  {
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    accentBar: "from-amber-500 to-orange-500",
    priceColor: "text-amber-700",
    checkColor: "text-amber-600",
    button:
      "border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-600 hover:text-white hover:border-amber-600",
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
      const data = await parseApiResponse<{ order: { order_number: string } }>(res);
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
        message: err instanceof Error ? err.message : "Could not submit request right now.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product, idx) => {
          const theme = CARD_THEMES[idx % CARD_THEMES.length];
          return (
            <ScrollReveal key={product.id} delay={idx * 90} className="h-full">
            <div
              className="relative overflow-hidden flex h-full flex-col justify-between rounded-2xl card-elevated p-6 transition-all"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.accentBar}`} />
              <div>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${theme.badge}`}
                >
                  {product.category}
                </span>
                <h3 className={`mt-3 font-heading text-xl font-bold ${theme.priceColor}`}>
                  {product.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {product.summary}
                </p>

                <div className="mt-5 flex items-baseline gap-2 border-y border-slate-100 py-3.5">
                  <span className={`font-heading text-2xl font-bold ${theme.priceColor}`}>
                    ৳{Number(product.price_bdt).toLocaleString()}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    / ${Number(product.price_usd)} USD · ~{product.delivery_days}d
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {(product.features || []).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className={`h-4 w-4 shrink-0 mt-0.5 ${theme.checkColor}`} />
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
                className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${theme.button}`}
              >
                <ShoppingBag className="h-4 w-4" />
                Order Package
              </button>
            </div>
            </ScrollReveal>
          );
        })}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4 backdrop-blur-sm">
          <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-600">
                  Project Order Request
                </span>
                <h3 className="mt-1 font-heading text-lg font-bold text-slate-900">
                  {selected.name}
                </h3>
                <p className="font-mono text-xs font-medium text-emerald-700">
                  ৳{Number(selected.price_bdt).toLocaleString()} BDT (${Number(selected.price_usd)} USD)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-800"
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
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <input
                required
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Email Address *"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <input
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Brief requirements or domain name..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
              />

              {feedback && (
                <div
                  className={`space-y-2 rounded-xl border p-3 text-xs font-medium ${
                    feedback.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-rose-200 bg-rose-50 text-rose-700"
                  }`}
                >
                  <p>{feedback.message}</p>
                  {!feedback.ok && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={`mailto:${SOCIAL_LINKS.emailRaw}?subject=${encodeURIComponent(`Order Request: ${selected.name}`)}&body=${encodeURIComponent(`Name: ${customerName}\nPhone: ${customerPhone}\n\n${notes}`)}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-blue-700 hover:bg-blue-50"
                      >
                        <Mail className="h-3 w-3" /> Email Order
                      </a>
                      <a
                        href={`${SOCIAL_LINKS.whatsapp}?text=${encodeURIComponent(`Hi Md Shahed, I'd like to order ${selected.name}. Name: ${customerName}, Email: ${customerEmail}. ${notes}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-700 hover:bg-emerald-50"
                      >
                        <MessageCircle className="h-3 w-3" /> WhatsApp Order
                      </a>
                    </div>
                  )}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-xl bg-blue-600 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60 transition-colors"
              >
                {submitting ? "Submitting Request..." : "Confirm Order Request"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
