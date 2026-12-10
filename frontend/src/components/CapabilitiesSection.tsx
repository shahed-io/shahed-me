import { Code2, ShoppingCart, Globe, Server, Palette, SearchCheck } from "lucide-react";

const CAPABILITIES = [
  {
    icon: Code2,
    title: "Custom Web Apps & SaaS",
    desc: "End-to-end web applications, client portals, booking engines, and custom business dashboards tailored to your workflow.",
    tags: ["React / Next.js", "TypeScript", "Vue", "Full-Stack"],
    iconStyle: "bg-blue-50 text-blue-600 border-blue-200/80",
    titleAccent: "group-hover:text-blue-700",
    tagStyle: "bg-blue-50/70 text-blue-700 border-blue-200/70",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce & Online Stores",
    desc: "High-converting storefronts, multi-vendor marketplaces, custom checkouts, inventory management, and bKash / SSLCommerz / Stripe integration.",
    tags: ["Custom Commerce", "WooCommerce", "Shopify", "Payments"],
    iconStyle: "bg-emerald-50 text-emerald-600 border-emerald-200/80",
    titleAccent: "group-hover:text-emerald-700",
    tagStyle: "bg-emerald-50/70 text-emerald-700 border-emerald-200/70",
  },
  {
    icon: Globe,
    title: "Business, Corporate & CMS Sites",
    desc: "Credible company websites, agency portals, news & blog platforms, and landing pages built for clarity and fast mobile loading.",
    tags: ["WordPress", "Headless CMS", "Corporate", "Landing Pages"],
    iconStyle: "bg-violet-50 text-violet-600 border-violet-200/80",
    titleAccent: "group-hover:text-violet-700",
    tagStyle: "bg-violet-50/70 text-violet-700 border-violet-200/70",
  },
  {
    icon: Server,
    title: "Backend, APIs & Databases",
    desc: "Secure authentication, REST & GraphQL APIs, third-party integrations, payment webhooks, and scalable relational or NoSQL databases.",
    tags: ["Node.js / Express", "PHP / Laravel", "PostgreSQL", "MySQL / MongoDB"],
    iconStyle: "bg-amber-50 text-amber-600 border-amber-200/80",
    titleAccent: "group-hover:text-amber-700",
    tagStyle: "bg-amber-50/70 text-amber-800 border-amber-200/70",
  },
  {
    icon: Palette,
    title: "UI/UX & Responsive Frontend",
    desc: "Human-centered interface design, accessible component systems, editorial typography, and pixel-accurate implementation across every device.",
    tags: ["UI/UX Design", "Tailwind CSS", "Design Systems", "Responsive"],
    iconStyle: "bg-rose-50 text-rose-600 border-rose-200/80",
    titleAccent: "group-hover:text-rose-700",
    tagStyle: "bg-rose-50/70 text-rose-700 border-rose-200/70",
  },
  {
    icon: SearchCheck,
    title: "Speed, Technical SEO & Support",
    desc: "Core Web Vitals optimization, Schema.org structured data, security hardening, server deployment, and long-term technical maintenance.",
    tags: ["Technical SEO", "Core Web Vitals", "DevOps / VPS", "Maintenance"],
    iconStyle: "bg-cyan-50 text-cyan-700 border-cyan-200/80",
    titleAccent: "group-hover:text-cyan-700",
    tagStyle: "bg-cyan-50/70 text-cyan-800 border-cyan-200/70",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-slate-200/80">
      <div className="mb-12 max-w-2xl">
        <span className="inline-flex items-center rounded-full bg-amber-50 border border-amber-200/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-700">
          Full-Spectrum Web Development
        </span>
        <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
          Every Type of Web Project,{" "}
          <span className="font-serif italic font-normal text-blue-600">Built Right</span>
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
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
              className="group card-elevated rounded-2xl p-6"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl border ${cap.iconStyle}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h3
                className={`mt-4 font-heading text-lg font-semibold text-slate-900 transition-colors ${cap.titleAccent}`}
              >
                {cap.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.desc}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {cap.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-medium ${cap.tagStyle}`}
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
