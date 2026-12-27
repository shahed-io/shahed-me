import Link from "next/link";
import { ArrowUpRight, Code2, ShoppingCart, Globe, Server, Palette, SearchCheck } from "lucide-react";
import Tilt3DCard from "./Tilt3DCard";
import ScrollReveal from "./ScrollReveal";
import RevealWords from "./RevealWords";

const CAPABILITIES = [
  {
    icon: Code2,
    href: "/services#custom-web-apps",
    title: "Custom Web Apps & SaaS",
    desc: "End-to-end web applications, client portals, booking engines, and custom business dashboards tailored to your workflow.",
    tags: ["React / Next.js", "TypeScript", "Vue", "Full-Stack"],
    iconBox: "bg-blue-50 text-blue-600 border-blue-200/80",
    titleColor: "text-slate-900 group-hover:text-blue-700",
    tagStyle: "bg-blue-50/70 text-blue-700 border-blue-200/70",
    topBar: "from-blue-500 to-indigo-500",
  },
  {
    icon: ShoppingCart,
    href: "/services#ecommerce",
    title: "E-Commerce & Online Stores",
    desc: "High-converting storefronts, multi-vendor marketplaces, custom checkouts, inventory management, and bKash / SSLCommerz / Stripe integration.",
    tags: ["Custom Commerce", "WooCommerce", "Shopify", "Payments"],
    iconBox: "bg-emerald-50 text-emerald-600 border-emerald-200/80",
    titleColor: "text-slate-900 group-hover:text-emerald-700",
    tagStyle: "bg-emerald-50/70 text-emerald-700 border-emerald-200/70",
    topBar: "from-emerald-500 to-teal-500",
  },
  {
    icon: Globe,
    href: "/services#business-websites",
    title: "Business, Corporate & CMS Sites",
    desc: "Credible company websites, agency portals, news & blog platforms, and landing pages built for clarity and fast mobile loading.",
    tags: ["WordPress", "Headless CMS", "Corporate", "Landing Pages"],
    iconBox: "bg-amber-50 text-amber-600 border-amber-200/80",
    titleColor: "text-slate-900 group-hover:text-amber-700",
    tagStyle: "bg-amber-50/70 text-amber-800 border-amber-200/70",
    topBar: "from-amber-500 to-orange-500",
  },
  {
    icon: Server,
    href: "/services#backend-apis",
    title: "Backend, APIs & Databases",
    desc: "Secure authentication, REST & GraphQL APIs, third-party integrations, payment webhooks, and scalable relational or NoSQL databases.",
    tags: ["Node.js / Express", "PHP / Laravel", "PostgreSQL", "MySQL / MongoDB"],
    iconBox: "bg-violet-50 text-violet-600 border-violet-200/80",
    titleColor: "text-slate-900 group-hover:text-violet-700",
    tagStyle: "bg-violet-50/70 text-violet-700 border-violet-200/70",
    topBar: "from-violet-500 to-purple-500",
  },
  {
    icon: Palette,
    href: "/services#ui-ux",
    title: "UI/UX & Responsive Frontend",
    desc: "Human-centered interface design, accessible component systems, crisp typography, and pixel-accurate implementation across every device.",
    tags: ["UI/UX Design", "Tailwind CSS", "Design Systems", "Responsive"],
    iconBox: "bg-rose-50 text-rose-600 border-rose-200/80",
    titleColor: "text-slate-900 group-hover:text-rose-700",
    tagStyle: "bg-rose-50/70 text-rose-700 border-rose-200/70",
    topBar: "from-rose-500 to-pink-500",
  },
  {
    icon: SearchCheck,
    href: "/services#seo-support",
    title: "Speed, Technical SEO & Support",
    desc: "Core Web Vitals optimization, Schema.org structured data, security hardening, server deployment, and long-term technical maintenance.",
    tags: ["Technical SEO", "Core Web Vitals", "DevOps / VPS", "Maintenance"],
    iconBox: "bg-sky-50 text-sky-600 border-sky-200/80",
    titleColor: "text-slate-900 group-hover:text-sky-700",
    tagStyle: "bg-sky-50/70 text-sky-700 border-sky-200/70",
    topBar: "from-sky-500 to-cyan-500",
  },
];

export default function CapabilitiesSection() {
  return (
    <section className="bg-slate-50/70 border-y border-slate-200/80">
      <div className="page-shell py-20">
        <ScrollReveal>
        <div className="mb-12 max-w-2xl lg:max-w-4xl">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
            Full-Spectrum Web Development
          </span>
          <RevealWords
            as="h2"
            className="mt-2.5 font-heading text-[clamp(1.6rem,4.2vw,2.25rem)] font-bold tracking-tight text-slate-900"
            words={[
              { text: "Every" },
              { text: "Type", className: "text-blue-600" },
              { text: "of" },
              { text: "Web", className: "text-violet-600" },
              { text: "Project,", className: "text-indigo-600" },
              { text: "Built", className: "text-emerald-600" },
              { text: "Right.", className: "font-serif italic font-normal text-amber-600" },
            ]}
          />
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
            From clean <span className="tone-amber">business websites</span> and WordPress/Shopify
            stores to complex <span className="tone-blue">custom web applications</span>,{" "}
            <span className="tone-indigo">SaaS platforms</span>, and{" "}
            <span className="tone-violet">backend APIs</span> — I choose the right technology for your
            goals, budget, and timeline.
          </p>
        </div>
        </ScrollReveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <ScrollReveal key={cap.title} delay={idx * 70} className="h-full">
              <Tilt3DCard maxTilt={5} className="rounded-2xl h-full">
                <Link
                  href={cap.href}
                  data-press
                  className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl card-elevated p-6 transition-all duration-200"
                >
                  <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cap.topBar}`} />
                  <div>
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${cap.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className={`mt-4 font-heading text-lg font-bold transition-colors ${cap.titleColor}`}>
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{cap.desc}</p>
                  </div>
                  <div className="mt-5 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {cap.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${cap.tagStyle}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="btn-glow btn-glow-solid btn-glow-sm btn-glow-visual">
                      <span className="btn-glow-label">Explore service</span>
                      <ArrowUpRight className="btn-glow-arrow" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Tilt3DCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
