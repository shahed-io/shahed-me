import type { Metadata } from "next";
import Link from "next/link";
import { getProducts } from "@/lib/api";
import { getServicesJsonLd } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: {
    absolute: "Web Development Services in Bangladesh | Md Shahed",
  },
  description:
    "Web development services by Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Bangladesh: custom web apps, SaaS, e-commerce, WordPress & technical SEO.",
  alternates: {
    canonical: "/services",
  },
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
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-12">
      <JsonLd data={getServicesJsonLd()} />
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
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Md Shahed
          </Link>{" "}
          (Senior Web Developer · CEO &amp; Founder of Shahed IT).
        </p>
        <p className="mt-2 max-w-2xl text-xs sm:text-sm text-slate-500">
          বাংলায় সার্ভিস: কাস্টম ওয়েব অ্যাপ, ই-কমার্স স্টোর (bKash/SSLCommerz), WordPress ওয়েবসাইট ও টেকনিক্যাল SEO।
        </p>
      </div>

      <section className="space-y-6">
        <h2 className="font-heading text-2xl font-bold text-slate-900">
          Service Packages
        </h2>
        <ServiceOrderGrid products={products} />
      </section>

      <section className="grid gap-6 border-t border-slate-200 pt-12 sm:grid-cols-2 lg:grid-cols-3">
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
            id: "ui-ux-seo",
            title: "UI/UX & Technical SEO",
            desc: "Core Web Vitals optimization, Schema.org structured data, clean canonicals, and accessible responsive interfaces.",
          },
        ].map((item) => (
          <Link
            key={item.id}
            id={item.id}
            href="/contact"
            className="group scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <h2 className="font-heading text-lg font-bold text-slate-900 group-hover:text-blue-700">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
            <span className="mt-4 inline-block font-mono text-xs font-semibold text-blue-600 group-hover:underline">
              Discuss this service →
            </span>
          </Link>
        ))}
      </section>
    </div>
  );
}
