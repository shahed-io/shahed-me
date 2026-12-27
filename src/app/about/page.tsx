import Link from "next/link";
import type { Metadata } from "next";
import { PERSON, SITE_ORIGIN, SKILLS, SOCIAL_LINKS } from "@/lib/identity";
import { ArrowUpRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { getProfilePageJsonLd, getWebPageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";
import RevealWords from "@/components/RevealWords";

export const metadata: Metadata = {
  title: {
    absolute: "About Md Shahed | Senior Web Developer in Rajshahi, Bangladesh",
  },
  description:
    "About Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Rajshahi, Bangladesh. Career milestones, skills, and contact since 2019.",
  alternates: pageAlternates("/about"),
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
      "Expanded into full-stack web systems and custom e-commerce storefronts for businesses in Bangladesh and abroad.",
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
    <div className="page-shell py-16 space-y-12">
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
            Founder Biography
          </span>
          <RevealWords
            className="font-heading text-[clamp(1.85rem,5.4vw,3rem)] font-bold tracking-tight text-slate-900"
            words={[
              { text: "About", className: "text-blue-600" },
              { text: "Md", className: "text-violet-600" },
              { text: "Shahed.", className: "text-slate-900" },
            ]}
          />
          <p className="font-heading text-[clamp(1.1rem,3.2vw,1.5rem)] font-bold tracking-tight leading-snug">
            <span className="text-emerald-700">Senior Web Developer in Bangladesh</span>
            <span className="text-slate-400"> · </span>
            <span className="text-indigo-700">CEO &amp; Founder of Shahed IT</span>
          </p>
          <p className="text-base leading-relaxed text-slate-600">
            <span className="tone-blue">{PERSON.name}</span> (
            <span lang="bn" className="font-bangla tone-rose">
              মোঃ শাহেদ
            </span>
            ) is a <span className="tone-indigo">Senior Web Developer in Bangladesh</span> and{" "}
            <span className="tone-emerald">CEO &amp; Founder of Shahed IT</span> (established in{" "}
            <span className="tone-amber">2019</span> in Rajshahi). Serving clients in Dhaka, Rajshahi,
            Chattogram, Sylhet, and across Bangladesh, he builds custom web apps, SaaS platforms,
            e-commerce stores, WordPress websites, REST APIs, and technical SEO systems.
          </p>
          <p className="text-base leading-relaxed text-slate-600">
            <Link href="/" className="font-semibold text-blue-600 hover:underline">
              Md Shahed
            </Link>{" "}
            (also written as Md. Shahed, MD Shahed, Shahed,{" "}
            <span lang="bn" className="font-bangla tone-rose">
              মোঃ শাহেদ
            </span>
            , or{" "}
            <span lang="bn" className="font-bangla tone-rose">
              শাহেদ
            </span>
            ) partners with businesses across{" "}
            <span className="tone-emerald">Dhaka</span>, <span className="tone-amber">Rajshahi</span>,{" "}
            <span className="tone-violet">Chattogram</span>, <span className="tone-rose">Sylhet</span>,
            and worldwide — focusing on clean system architecture, reliable PostgreSQL &amp; Node.js
            APIs, fast Next.js interfaces, and crawl-clean technical SEO rather than bloated templates.
          </p>
          <p className="text-base leading-relaxed text-slate-600">
            Outside of <span className="tone-blue">software engineering</span>, product architecture,
            and leading client builds at <span className="tone-emerald">Shahed IT</span>, I stay
            grounded in the heritage, rivers, and quiet landscapes of{" "}
            <span className="tone-amber">North Bengal</span> — from Bogura and Rangpur to the tea
            gardens of Tetulia, Panchagarh — often documenting the journey through photography.
          </p>
          <div className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50/80 via-white to-amber-50/70 p-5">
            <p lang="bn" className="font-bangla text-[12px] font-semibold tracking-wide text-rose-700">
              সংক্ষিপ্ত পরিচয় (বাংলা)
            </p>
            <p lang="bn" className="font-bangla mt-2 text-[15px] leading-relaxed text-slate-700">
              {PERSON.bioBn}
            </p>
          </div>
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
              href={SOCIAL_LINKS.githubWork}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-mono font-semibold text-slate-800 hover:bg-slate-100"
            >
              GitHub · shahed-me <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-mono font-semibold text-slate-800 hover:bg-slate-100"
            >
              GitHub · shahed-io <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-mono font-semibold text-indigo-700 hover:bg-indigo-100"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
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

      <section className="space-y-6 border-t border-slate-200 pt-12">
        <ScrollReveal>
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600">
              Skills
            </span>
            <h2 className="mt-1 font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              Tools I use as a <span className="text-blue-600">Senior Web Developer</span>
            </h2>
          </div>
        </ScrollReveal>
        <div className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold text-slate-900">
          Contact <span className="text-blue-600">Md Shahed</span>
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Email{" "}
          <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
            {SOCIAL_LINKS.emailRaw}
          </a>{" "}
          or WhatsApp <span className="tone-emerald">{SOCIAL_LINKS.phoneDisplay}</span>. Based in{" "}
          <span className="tone-amber">{PERSON.location}</span>, serving clients across Bangladesh.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Start a Project <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-100"
          >
            WhatsApp Chat
          </a>
        </div>
      </section>
    </div>
  );
}
