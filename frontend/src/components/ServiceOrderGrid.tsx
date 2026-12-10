"use client";

import { FormEvent, useState } from "react";
import { Check, ShoppingBag, X } from "lucide-react";
import { API_BASE, Product } from "@/lib/api";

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
        message: err instanceof Error ? err.message : "Could not connect to Express API",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((product) => (
          <div
            key={product.id}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
                {product.category}
              </span>
              <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">
                {product.name}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {product.summary}
              </p>

              <div className="mt-5 flex items-baseline gap-2 border-y border-border/70 py-3">
                <span className="font-heading text-2xl font-semibold text-foreground">
                  ৳{Number(product.price_bdt).toLocaleString()}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  / ${Number(product.price_usd)} USD · ~{product.delivery_days}d
                </span>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {(product.features || []).map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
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
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-primary/50 bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              Order Package
            </button>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-primary">
                  Project Order Request
                </span>
                <h3 className="mt-1 font-heading text-lg font-semibold text-foreground">
                  {selected.name}
                </h3>
                <p className="font-mono text-xs text-muted-foreground">
                  ৳{Number(selected.price_bdt).toLocaleString()} BDT (${Number(selected.price_usd)} USD)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-md p-1 text-muted-foreground hover:text-foreground"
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
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              />
              <input
                required
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="Email Address *"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              />
              <input
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Phone / WhatsApp"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Brief requirements or domain name..."
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm"
              />

              {feedback && (
                <div
                  className={`rounded-lg border p-3 text-xs ${
                    feedback.ok
                      ? "border-secondary/40 bg-secondary/10 text-secondary"
                      : "border-red-500/40 bg-red-500/10 text-red-300"
                  }`}
                >
                  {feedback.message}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-lg bg-primary py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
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
