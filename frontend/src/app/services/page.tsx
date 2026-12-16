import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/api";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Web Development Services & Packages in Bangladesh",
  description:
    "Full-spectrum web development by Md Shahed & Shahed IT: custom web apps, SaaS, e-commerce stores, WordPress, corporate websites, APIs, and technical SEO.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Web Development Services & Packages in Bangladesh | Md Shahed",
    description:
      "Custom web apps, SaaS, e-commerce stores, WordPress, corporate websites, APIs, and technical SEO.",
    url: "/services",
  },
  twitter: {
    card: "summary_large_image",
    title: "Web Development Services & Packages in Bangladesh | Md Shahed",
    description:
      "Custom web apps, SaaS, e-commerce stores, WordPress, corporate websites, APIs, and technical SEO.",
  },
};

export default async function ServicesPage() {
  const { products } = await getProducts();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-12">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
          Web Development Services
        </span>
        <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-900">
          End-to-End Web{" "}
          <span className="font-serif italic font-normal text-blue-600">Solutions.</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
          From custom web applications and high-converting e-commerce stores to WordPress,
          corporate websites, and technical SEO — select a package or request a custom scope with{" "}
          <Link href="/about" className="font-semibold text-blue-600 hover:underline">
            Md Shahed
          </Link>
          .
        </p>
      </div>

      <ServiceOrderGrid products={products} />

      <section className="grid gap-6 border-t border-slate-200 pt-12 sm:grid-cols-2 lg:grid-cols-3">
        <div id="custom-web-apps" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-slate-900">Custom Web Apps &amp; SaaS</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Tailor-made React, Next.js, and TypeScript applications, client portals, and SaaS dashboards engineered for speed and scale.
          </p>
        </div>
        <div id="ecommerce" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-slate-900">E-Commerce &amp; Gateways</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            High-converting online stores with bKash, Nagad, SSLCommerz, and Stripe checkout, courier tracking, and inventory control.
          </p>
        </div>
        <div id="business-websites" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-slate-900">WordPress &amp; Corporate Sites</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Fast, editable WordPress and corporate websites built to establish credibility and convert visitors into qualified leads.
          </p>
        </div>
        <div id="backend-apis" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-slate-900">Backend APIs &amp; Databases</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Secure Node.js/Express and PostgreSQL/MySQL architectures with role-based auth, webhooks, and clean REST APIs.
          </p>
        </div>
        <div id="ui-ux-seo" className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="font-heading text-lg font-bold text-slate-900">UI/UX &amp; Technical SEO</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Core Web Vitals optimization, Schema.org structured data, clean canonicals, and accessible responsive interfaces.
          </p>
        </div>
      </section>
    </div>
  );
}
