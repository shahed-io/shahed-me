import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProducts } from "@/lib/api";
import { getServicesJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import RevealWords from "@/components/RevealWords";

export const metadata: Metadata = {
  title: {
    absolute: "Web Development Services in Bangladesh | Md Shahed",
  },
  description:
    "Web development services by Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Bangladesh: custom web apps, SaaS, e-commerce, WordPress & technical SEO.",
  alternates: pageAlternates("/services"),
  openGraph: {
    title: "Web Development Services in Bangladesh | Md Shahed",
    description:
      "Custom web apps, SaaS, e-commerce stores, WordPress, corporate websites, APIs, and technical SEO by Md Shahed.",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Services in Bangladesh | Md Shahed",
    description:
      "Custom web apps, SaaS, e-commerce stores, WordPress, corporate websites, APIs, and technical SEO by Md Shahed.",
  },
};

export default async function ServicesPage() {
  const { products } = await getProducts();

  return (
    <div className="page-shell py-16 space-y-12">
      <JsonLd data={getServicesJsonLd()} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <ScrollReveal>
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
          Web Development Services
        </span>
        <RevealWords
          className="mt-2 font-heading text-[clamp(1.75rem,4.8vw,2.5rem)] font-bold tracking-tight text-slate-900"
          words={[
            { text: "End-to-End", className: "text-blue-600" },
            { text: "Web", className: "text-violet-600" },
            { text: "Solutions.", className: "font-serif italic font-normal text-emerald-600" },
          ]}
        />
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 lg:max-w-4xl">
          From <span className="tone-blue">custom web applications</span> and high-converting{" "}
          <span className="tone-emerald">e-commerce stores</span> to{" "}
          <span className="tone-amber">WordPress</span>, corporate websites, and{" "}
          <span className="tone-violet">technical SEO</span> — select a package or request a custom
          scope with{" "}
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Md Shahed
          </Link>{" "}
          (<span className="tone-indigo">Senior Web Developer</span> · CEO &amp; Founder of Shahed IT).
        </p>
        <p lang="bn" className="font-bangla mt-2 max-w-2xl text-sm text-slate-600 lg:max-w-4xl">
          বাংলায় সার্ভিস: কাস্টম ওয়েব অ্যাপ, ই-কমার্স স্টোর (bKash/SSLCommerz), WordPress ওয়েবসাইট ও
          টেকনিক্যাল SEO।
        </p>
      </div>
      </ScrollReveal>

      <section className="space-y-6">
        <h2 className="font-heading text-2xl font-bold text-slate-900">
          Service <span className="text-blue-600">Packages</span>
        </h2>
        <ServiceOrderGrid products={products} />
      </section>

      <section className="space-y-6 border-t border-slate-200 pt-12">
        <h2 className="font-heading text-2xl font-bold text-slate-900">
          All <span className="text-violet-600">Services</span>
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            id: "custom-web-apps",
            title: "Custom Web Apps & SaaS",
            desc: "Tailor-made React, Next.js, and TypeScript applications, client portals, and SaaS dashboards engineered for speed and scale.",
          },
          {
            id: "ecommerce",
            title: "E-Commerce & Gateways",
            desc: "High-converting online stores with bKash, Nagad, SSLCommerz, and Stripe checkout, courier tracking, and inventory control.",
          },
          {
            id: "business-websites",
            title: "WordPress & Corporate Sites",
            desc: "Fast, editable WordPress and corporate websites built to establish credibility and convert visitors into qualified leads.",
          },
          {
            id: "backend-apis",
            title: "Backend APIs & Databases",
            desc: "Secure Node.js/Express and PostgreSQL/MySQL architectures with role-based auth, webhooks, and clean REST APIs.",
          },
          {
            id: "ui-ux",
            title: "UI/UX & Responsive Frontend",
            desc: "Human-centered interface design, accessible component systems, crisp typography, and pixel-accurate implementation across every device.",
          },
          {
            id: "seo-support",
            title: "Speed, Technical SEO & Support",
            desc: "Core Web Vitals optimization, Schema.org structured data, clean canonicals, security hardening, and long-term technical maintenance.",
          },
        ].map((item, idx) => (
          <ScrollReveal key={item.id} delay={idx * 70}>
          <Link
            id={item.id}
            href="/contact"
            data-press
            className="group scroll-mt-24 flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div>
              <h3 className="font-heading text-lg font-bold text-slate-900 group-hover:text-blue-700">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
            <span className="btn-glow btn-glow-solid btn-glow-sm btn-glow-visual mt-4">
              <span className="btn-glow-label">Discuss this service</span>
              <ArrowUpRight className="btn-glow-arrow" aria-hidden="true" />
            </span>
          </Link>
          </ScrollReveal>
        ))}
        </div>
      </section>
    </div>
  );
}
