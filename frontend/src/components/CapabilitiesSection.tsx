import { Code2, ShoppingCart, Globe, Server, Palette, SearchCheck } from "lucide-react";

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Custom Web Apps & SaaS",
    desc: "End-to-end web applications, client portals, booking engines, and custom business dashboards tailored to your workflow.",
    tags: ["React / Next.js", "TypeScript", "Vue", "Full-Stack"],
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce & Online Stores",
    desc: "High-converting storefronts, multi-vendor marketplaces, custom checkouts, inventory management, and bKash / SSLCommerz / Stripe integration.",
    tags: ["Custom Commerce", "WooCommerce", "Shopify", "Payments"],
  },
  {
    icon: Globe,
    title: "Business, Corporate & CMS Sites",
    desc: "Credible company websites, agency portals, news & blog platforms, and landing pages built for clarity and fast mobile loading.",
    tags: ["WordPress", "Headless CMS", "Corporate", "Landing Pages"],
  },
  {
    icon: Server,
    title: "Backend, APIs & Databases",
    desc: "Secure authentication, REST & GraphQL APIs, third-party integrations, payment webhooks, and scalable relational or NoSQL databases.",
    tags: ["Node.js / Express", "PHP / Laravel", "PostgreSQL", "MySQL / MongoDB"],
  },
  {
    icon: Palette,
    title: "UI/UX & Responsive Frontend",
    desc: "Human-centered interface design, accessible component systems, dark/light themes, and pixel-accurate implementation across every device.",
    tags: ["UI/UX Design", "Tailwind CSS", "Design Systems", "Responsive"],
  },
  {
    icon: SearchCheck,
    title: "Speed, Technical SEO & Support",
    desc: "Core Web Vitals optimization, Schema.org structured data, security hardening, server deployment, and long-term technical maintenance.",
    tags: ["Technical SEO", "Core Web Vitals", "DevOps / VPS", "Maintenance"],
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-border/60">
      <div className="mb-12 max-w-2xl">
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Full-Spectrum Web Development
        </span>
        <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          Every Type of Web Project, Built Right
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
          From clean business websites and WordPress/Shopify stores to complex custom web
          applications, SaaS platforms, and backend APIs — I choose the right technology for your
          goals, budget, and timeline.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CAPABILITIES.map((cap) => {
          const Icon = cap.icon;
          return (
            <div
              key={cap.title}
              className="rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-primary/25 bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-heading text-lg font-semibold text-foreground">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{cap.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
