import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Briefcase, Users, Layers } from "lucide-react";
import { IDENTITY_FAQS, PERSON, SITE_DESCRIPTION, SITE_ORIGIN, SITE_TITLE, SOCIAL_LINKS } from "@/lib/identity";
import { getBlogPosts, getProducts, getProjects } from "@/lib/api";
import { getFaqJsonLd, getProfilePageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";
import Tilt3DCard from "@/components/Tilt3DCard";
import ScrollReveal from "@/components/ScrollReveal";
import RevealWords from "@/components/RevealWords";

export const metadata: Metadata = {
  title: {
    absolute: SITE_TITLE,
  },
  description: SITE_DESCRIPTION,
  alternates: pageAlternates("/"),
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_ORIGIN,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
};

const POST_BADGES = [
  "bg-indigo-50 text-indigo-700 border-indigo-200",
  "bg-emerald-50 text-emerald-700 border-emerald-200",
  "bg-amber-50 text-amber-800 border-amber-200",
];

export default async function HomePage() {
  const [{ projects }, { products }, { posts }] = await Promise.all([
    getProjects(),
    getProducts(),
    getBlogPosts(),
  ]);

  return (
    <div className="bg-white">
      <JsonLd data={getProfilePageJsonLd(SITE_ORIGIN)} />
      <JsonLd data={getFaqJsonLd(IDENTITY_FAQS)} />
      {/* HERO */}
      <section className="page-shell pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <ScrollReveal variant="fade">
            <div className="inline-flex max-w-full items-start gap-2 rounded-full border border-emerald-200 bg-emerald-50/90 px-3.5 py-1.5 font-mono text-[11px] font-medium leading-snug text-emerald-800 sm:items-center sm:text-xs">
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse sm:mt-0" />
              <span>Available for New Web Projects &amp; Technical Consulting</span>
            </div>
            </ScrollReveal>

            <RevealWords
              className="font-heading text-[clamp(1.85rem,5.8vw,3.3rem)] font-bold tracking-tight leading-[1.12] text-slate-900"
              words={[
                { text: PERSON.name },
                { text: "—" },
                { text: "Senior", className: "font-serif italic font-normal text-blue-600" },
                { text: "Web", className: "text-indigo-600" },
                { text: "Developer", className: "text-violet-600" },
                { text: "in" },
                { text: "Bangladesh.", className: "text-rainbow" },
              ]}
            />

            <ScrollReveal delay={80}>
            <p className="font-heading text-[clamp(1.15rem,3.4vw,1.75rem)] font-bold tracking-tight leading-snug">
              <span className="text-indigo-700">CEO</span>
              <span className="text-slate-400"> &amp; </span>
              <span className="text-violet-700">Founder</span>
              <span className="text-slate-500"> of </span>
              <span className="text-emerald-700">Shahed IT</span>
            </p>
            </ScrollReveal>

            <ScrollReveal delay={140}>
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600 lg:max-w-2xl">
              I&apos;m <strong className="text-slate-900 font-semibold">{PERSON.name}</strong>{" "}
              (<span className="text-rose-600 font-semibold">মোঃ শাহেদ</span>),{" "}
              <span className="text-blue-700 font-semibold">Senior Web Developer</span> in Bangladesh and{" "}
              <span className="text-indigo-700 font-semibold">CEO &amp; Founder of Shahed IT</span>.
              Based in <span className="text-amber-700 font-semibold">Rajshahi</span> and serving clients in{" "}
              <span className="text-emerald-700 font-semibold">Dhaka</span>,{" "}
              <span className="text-violet-700 font-semibold">Chattogram</span>,{" "}
              <span className="text-rose-700 font-semibold">Sylhet</span>, and across
              Bangladesh since{" "}
              <span className="text-amber-700 font-semibold">{PERSON.foundedYear}</span>, I&apos;ve
              built <span className="text-blue-700 font-medium">custom web apps</span>,{" "}
              <span className="text-indigo-700 font-medium">SaaS platforms</span>,{" "}
              <span className="text-emerald-700 font-medium">e-commerce stores</span>, WordPress &amp; corporate
              websites, REST APIs, and <span className="text-violet-700 font-medium">technical SEO</span> systems.
            </p>
            </ScrollReveal>

            <ScrollReveal delay={200}>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 hover:bg-blue-700 transition-colors"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700 transition-colors"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-100 bg-indigo-50/60 px-3.5 py-2.5 font-mono text-xs font-medium text-indigo-700 hover:bg-indigo-100/70 transition-colors"
              >
                fb.com/shahed.io ({PERSON.followers})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            </ScrollReveal>
          </div>

          <ScrollReveal variant="right" className="lg:col-span-5">
            <Tilt3DCard maxTilt={6} className="rounded-3xl">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-3 shadow-xl shadow-slate-900/5">
                <img
                  src="/images/md-shahed-senior-web-developer-bangladesh.jpg"
                  alt="Md Shahed (মোঃ শাহেদ) — Senior Web Developer in Bangladesh, CEO & Founder of Shahed IT"
                  width={800}
                  height={1000}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-2xl object-cover lg:max-h-[min(68vh,680px)]"
                />
                <div className="mt-3 space-y-1.5 px-2.5 py-1">
                  <p className="font-heading text-sm font-bold text-slate-900">{PERSON.name}</p>
                  <p className="text-xs font-semibold text-blue-700">
                    Senior Web Developer in Bangladesh
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-medium text-indigo-700">CEO &amp; Founder of Shahed IT</p>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      Rajshahi, BD
                    </span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>
          </ScrollReveal>
        </div>

        {/* CREDIBILITY STRIP (Multi-Color Accent Cards on Pure White) */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <ScrollReveal delay={0}>
          <Link
            href="/about"
            className="group block h-full rounded-2xl border border-blue-100 bg-blue-50/40 p-5 hover:border-blue-300 hover:bg-blue-50/70 transition-colors"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <Briefcase className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900 group-hover:text-blue-700">
              CEO &amp; Founder, Shahed IT
            </p>
            <p className="mt-0.5 text-xs font-medium text-blue-700">2019 – Present (7+ Years) →</p>
          </Link>
          </ScrollReveal>

          <ScrollReveal delay={80}>
          <Link
            href="/services"
            className="group block h-full rounded-2xl border border-violet-100 bg-violet-50/40 p-5 hover:border-violet-300 hover:bg-violet-50/70 transition-colors"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
              <Layers className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900 group-hover:text-violet-700">
              All-In-One Web Development
            </p>
            <p className="mt-0.5 text-xs font-medium text-violet-700">
              Apps · E-Commerce · WordPress · SEO →
            </p>
          </Link>
          </ScrollReveal>

          <ScrollReveal delay={160}>
          <Link
            href="/contact"
            className="group block h-full rounded-2xl border border-amber-100 bg-amber-50/40 p-5 hover:border-amber-300 hover:bg-amber-50/70 transition-colors"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
              <MapPin className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900 group-hover:text-amber-800">
              {PERSON.location}
            </p>
            <p className="mt-0.5 text-xs font-medium text-amber-800">
              Serving Dhaka, Rajshahi &amp; All BD · {PERSON.languages} →
            </p>
          </Link>
          </ScrollReveal>

          <ScrollReveal delay={240}>
          <a
            href={SOCIAL_LINKS.facebook}
            target="_blank"
            rel="noreferrer"
            className="group block h-full rounded-2xl border border-emerald-100 bg-emerald-50/40 p-5 hover:border-emerald-300 hover:bg-emerald-50/70 transition-colors"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
              <Users className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900 group-hover:text-emerald-700">
              {PERSON.followers} Community Followers
            </p>
            <p className="mt-0.5 text-xs font-medium text-emerald-700">
              facebook.com/shahed.io ↗
            </p>
          </a>
          </ScrollReveal>
        </div>
      </section>

      {/* FULL-SPECTRUM WEB DEVELOPMENT CAPABILITIES */}
      <CapabilitiesSection />

      {/* SELECTED WORK */}
      <section className="page-shell py-20">
        <ScrollReveal>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Selected Work
            </span>
            <RevealWords
              as="h2"
              className="mt-2 font-heading text-[clamp(1.6rem,4.2vw,2.25rem)] font-bold tracking-tight text-slate-900"
              words={[
                { text: "Systems" },
                { text: "Shipped", className: "text-blue-600" },
                { text: "to" },
                { text: "Production.", className: "font-serif italic font-normal text-emerald-600" },
              ]}
            />
          </div>
          <Link
            href="/projects"
            className="text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
          >
            All Projects →
          </Link>
        </div>
        </ScrollReveal>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((proj, idx) => (
            <ScrollReveal key={proj.id} delay={idx * 90} className="h-full">
            <Tilt3DCard maxTilt={5} className="rounded-2xl h-full">
              <article className="group h-full overflow-hidden rounded-2xl card-elevated flex flex-col transition-all">
                {proj.image_url && (
                  <div className="overflow-hidden border-b border-slate-100">
                    <img
                      src={proj.image_url}
                      alt={proj.title}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-semibold text-indigo-600">{proj.client_or_ventures}</span>
                      <span className="text-slate-500">{proj.year}</span>
                    </div>
                    <h3 className="mt-2 font-heading text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{proj.summary}</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    {proj.impact_metric && (
                      <p className="inline-block rounded-md bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700">
                        {proj.impact_metric}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-1.5">
                      {(proj.tech_stack || []).slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-600 hover:underline"
                    >
                      View Case Study <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            </Tilt3DCard>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* SERVICES & PACKAGES */}
      <section className="bg-slate-50/70 border-y border-slate-200/80">
        <div className="page-shell py-20">
          <ScrollReveal>
          <div className="mb-10">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
              Services &amp; Packages
            </span>
            <RevealWords
              as="h2"
              className="mt-2 font-heading text-[clamp(1.6rem,4.2vw,2.25rem)] font-bold tracking-tight text-slate-900"
              words={[
                { text: "Transparent", className: "text-blue-600" },
                { text: "Scope," },
                { text: "Direct", className: "text-violet-600" },
                { text: "Execution.", className: "font-serif italic font-normal text-amber-600" },
              ]}
            />
          </div>
          </ScrollReveal>
          <ServiceOrderGrid products={products} />
        </div>
      </section>

      {/* HUMAN STORY & NORTH BENGAL ROOTS */}
      <section className="page-shell py-20">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <ScrollReveal variant="left" className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-2.5 shadow-lg shadow-slate-900/5">
              <img
                src="/images/about-portrait.jpg"
                alt="Md Shahed — Rajshahi, Bangladesh"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal variant="right" className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-rose-600">
              <span className="h-1.5 w-1.5 rounded-full bg-rose-600" />
              Beyond the Screen
            </span>
            <RevealWords
              as="h2"
              className="font-heading text-[clamp(1.6rem,4.2vw,2.25rem)] font-bold tracking-tight text-slate-900"
              words={[
                { text: "Rooted" },
                { text: "in" },
                { text: "Rajshahi", className: "text-amber-600" },
                { text: "&" },
                { text: "North", className: "text-emerald-700" },
                { text: "Bengal", className: "text-blue-600" },
              ]}
            />
            <p className="text-base leading-relaxed text-slate-600">
              Outside of <span className="tone-blue">software engineering</span>,{" "}
              <span className="tone-indigo">product architecture</span>, and leading client builds at{" "}
              <span className="tone-emerald">Shahed IT</span>, I stay grounded in the heritage, rivers,
              and quiet landscapes of <span className="tone-amber">North Bengal</span> — from Bogura
              and Rangpur to the tea gardens of Tetulia, Panchagarh — often documenting the journey
              through <span className="tone-violet">photography</span>.
            </p>
            <div className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50/80 via-white to-amber-50/70 p-5 shadow-sm">
              <p lang="bn" className="font-bangla text-[12px] font-semibold tracking-wide text-rose-700">
                বাংলা পরিচিতি
              </p>
              <p lang="bn" className="font-bangla mt-2 text-[15px] leading-relaxed text-slate-700">
                {PERSON.bioBn}
              </p>
              <p lang="bn" className="font-bangla mt-3 text-sm leading-relaxed text-slate-600">
                নামের রূপ: <span className="tone-blue">Md Shahed</span>, Md. Shahed, MD Shahed, Shahed,{" "}
                <span className="tone-rose">মোঃ শাহেদ</span>, শাহেদ।
              </p>
            </div>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >
              Read full founder story <ArrowRight className="h-4 w-4" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* JOURNAL PREVIEW */}
      <section className="bg-slate-50/70 border-y border-slate-200/80">
        <div className="page-shell py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-violet-600">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-600" />
                Journal
              </span>
              <RevealWords
              as="h2"
              className="mt-2 font-heading text-3xl font-bold tracking-tight text-slate-900"
              words={[
                { text: "Notes" },
                { text: "on" },
                { text: "Web", className: "text-blue-600" },
                { text: "Engineering", className: "text-indigo-600" },
                { text: "&" },
                { text: "Growth.", className: "font-serif italic font-normal text-violet-600" },
              ]}
            />
            </div>
            <Link href="/blog" className="text-sm font-semibold text-blue-600 hover:underline">
              All Articles →
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((post, idx) => (
              <ScrollReveal key={post.id} delay={idx * 90}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block h-full rounded-2xl card-elevated p-6 transition-all"
              >
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                    POST_BADGES[idx % POST_BADGES.length]
                  }`}
                >
                  {post.category} · {post.read_time_minutes} min
                </span>
                <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
                <p className="mt-4 font-mono text-[11px] text-slate-500">
                  By <span className="font-semibold text-slate-700">{PERSON.name}</span>
                  {post.published_at
                    ? ` · ${new Date(post.published_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}`
                    : ""}
                </p>
              </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* DIRECT CONTACT */}
      <section className="page-shell py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Start a Project
            </span>
            <RevealWords
              as="h2"
              className="font-heading text-[clamp(1.6rem,4.2vw,2.25rem)] font-bold tracking-tight text-slate-900"
              words={[
                { text: "Let's" },
                { text: "build" },
                { text: "your" },
                { text: "next", className: "text-violet-600" },
                { text: "web", className: "text-blue-600" },
                { text: "product.", className: "font-serif italic font-normal text-emerald-600" },
              ]}
            />
            <p className="text-sm leading-relaxed text-slate-600">
              Share your project goals, timeline, and ideas — whether you need a{" "}
              <span className="tone-blue">custom web app</span>, an{" "}
              <span className="tone-emerald">e-commerce store</span>, a{" "}
              <span className="tone-amber">WordPress/business site</span>, or{" "}
              <span className="tone-violet">technical SEO</span>. Prefer direct chat? Reach me on
              WhatsApp or email.
            </p>
            <div className="space-y-3 pt-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 font-mono text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-slate-500">
                  Email:{" "}
                  <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
                    {SOCIAL_LINKS.emailRaw}
                  </a>
                </p>
                <CopyEmailButton email={SOCIAL_LINKS.emailRaw} />
              </div>
              <p className="text-slate-500">
                Phone:{" "}
                <a href={SOCIAL_LINKS.phone} className="font-semibold text-slate-900 hover:underline">
                  {SOCIAL_LINKS.phoneDisplay}
                </a>{" "}
                ·{" "}
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  WhatsApp Chat ↗
                </a>
              </p>
              <p className="text-slate-500">
                Location: <span className="font-semibold text-slate-900">{PERSON.location}</span>
              </p>
              <div className="pt-1">
                <Link href="/contact" className="font-semibold text-blue-600 hover:underline">
                  Open full contact page →
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* IDENTITY & BANGLADESH FAQ */}
      <section className="border-t border-slate-200/80 bg-slate-50/70">
        <div className="page-shell py-16 space-y-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-indigo-600">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
              Identity &amp; Coverage · পরিচয় ও সেবা
            </span>
            <RevealWords
              as="h2"
              className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
              words={[
                { text: "Frequently", className: "text-blue-600" },
                { text: "Asked", className: "text-violet-600" },
                { text: "Questions", className: "text-emerald-600" },
              ]}
            />
          </div>

          <div className="space-y-3">
            {IDENTITY_FAQS.map((item) => (
              <details
                key={item.question}
                open
                className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer list-none font-heading text-base font-bold text-slate-900 flex items-center justify-between gap-4">
                  <span className="text-indigo-800">{item.question}</span>
                </summary>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
