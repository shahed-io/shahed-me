import Link from "next/link";
import type { Metadata } from "next";
import { PERSON, SITE_ORIGIN, SOCIAL_LINKS } from "@/lib/identity";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { getProfilePageJsonLd, getWebPageJsonLd } from "@/lib/schema";
import ScrollReveal from "@/components/ScrollReveal";
import RevealWords from "@/components/RevealWords";

export const metadata: Metadata = {
  title: {
    absolute: "About Md Shahed | Senior Web Developer in Rajshahi, Bangladesh",
  },
  description:
    "About Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Rajshahi, Bangladesh. Education, engineering background, and milestones since 2019.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Md Shahed | Senior Web Developer in Rajshahi, Bangladesh",
    description:
      "About Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Rajshahi, Bangladesh.",
    url: "/about",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Md Shahed | Senior Web Developer in Rajshahi, Bangladesh",
    description:
      "About Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Rajshahi, Bangladesh.",
  },
};

const MILESTONES = [
  {
    year: "2019",
    badge: "bg-blue-50 text-blue-700 border-blue-200",
    title: "Founded Shahed IT in Rajshahi",
    detail:
      "Started Shahed IT to help Bangladeshi businesses build fast, credible digital storefronts and custom web software.",
  },
  {
    year: "2020 – 2023",
    badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: "Full-Stack & E-Commerce Scaling",
    detail:
      "Expanded into full-stack web systems and custom e-commerce storefronts, shipping 30+ client websites and business platforms.",
  },
  {
    year: "2024 – Present",
    badge: "bg-amber-50 text-amber-800 border-amber-200",
    title: "Senior Web Developer & Full-Spectrum Engineering",
    detail:
      "Leading web architecture across custom Next.js/React web applications, SaaS dashboards, Bangladeshi e-commerce stores, WordPress/corporate sites, and technical SEO for clients locally and abroad.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-16 space-y-12 sm:px-6">
      <JsonLd data={getProfilePageJsonLd(`${SITE_ORIGIN}/about`)} />
      <JsonLd
        data={getWebPageJsonLd({
          type: "AboutPage",
          url: `${SITE_ORIGIN}/about`,
          name: "About Md Shahed | Senior Web Developer in Rajshahi, Bangladesh",
          description:
            "Biography of Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Rajshahi, Bangladesh.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "About Md Shahed", path: "/about" },
        ]}
      />
      <div className="grid gap-10 md:grid-cols-12 items-center">
        <ScrollReveal variant="left" className="md:col-span-5">
          <div className="rounded-3xl border border-slate-200 bg-white p-2.5 shadow-xl shadow-slate-900/5">
            <img
              src="/images/md-shahed-senior-web-developer-bangladesh.jpg"
              alt="Md Shahed (মোঃ শাহেদ) — Senior Web Developer in Bangladesh, CEO & Founder of Shahed IT"
              width={800}
              height={1000}
              decoding="async"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
          </div>
        </ScrollReveal>
        <ScrollReveal variant="right" className="md:col-span-7 space-y-5">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            Founder Biography · {PERSON.tagline}
          </span>
          <RevealWords
            className="font-heading text-[clamp(1.85rem,5.4vw,3rem)] font-bold tracking-tight text-slate-900"
            words={[
              { text: "Md", className: "text-blue-600" },
              { text: "Shahed.", className: "text-violet-600" },
            ]}
          />
          <p className="font-heading text-[clamp(1.1rem,3.2vw,1.5rem)] font-bold tracking-tight leading-snug">
            <span className="text-indigo-700">CEO &amp; Founder of Shahed IT</span>
            <span className="text-slate-400"> · </span>
            <span className="text-emerald-700">Senior Web Developer</span>
          </p>
          <p className="text-base leading-relaxed text-slate-600">{PERSON.bioShort}</p>
          <p className="text-base leading-relaxed text-slate-600">
            With an academic background in Computer Science &amp; Engineering from{" "}
            <strong className="font-semibold text-slate-800">{PERSON.education}</strong>,{" "}
            <Link href="/" className="font-semibold text-blue-600 hover:underline">
              Md Shahed
            </Link>{" "}
            (also written as Md. Shahed or শাহেদ) partners with businesses across Dhaka, Rajshahi,
            Chattogram, Sylhet, and worldwide — focusing on clean system architecture, reliable
            PostgreSQL &amp; Node.js APIs, fast Next.js interfaces, and crawl-clean technical SEO
            rather than bloated templates.
          </p>
          <p className="text-base leading-relaxed text-slate-600">{PERSON.humanStory}</p>
          <p className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 text-sm leading-relaxed text-slate-700">
            <strong className="font-semibold text-slate-900">সংক্ষিপ্ত পরিচয় (বাংলা):</strong>{" "}
            {PERSON.bioBn}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-mono font-semibold text-blue-700 hover:bg-blue-100"
            >
              Facebook ({PERSON.followers}) <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-mono font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-mono font-semibold text-slate-800 hover:bg-slate-100"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </ScrollReveal>
      </div>

      <section className="space-y-6 border-t border-slate-200 pt-12">
        <ScrollReveal>
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">
            Milestones
          </span>
          <RevealWords
            as="h2"
            className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-slate-900"
            words={[
              { text: "Journey", className: "text-blue-600" },
              { text: "Since", className: "text-violet-600" },
              { text: "2019", className: "text-emerald-600" },
            ]}
          />
        </div>
        </ScrollReveal>
        <div className="space-y-4">
          {MILESTONES.map((m, idx) => (
            <ScrollReveal key={m.year} delay={idx * 80}>
            <div className="rounded-2xl card-elevated p-6">
              <span
                className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-xs font-semibold ${m.badge}`}
              >
                {m.year}
              </span>
              <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">{m.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{m.detail}</p>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
