import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Briefcase, Users, Layers, CheckCircle2 } from "lucide-react";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";
import { getBlogPosts, getProducts, getProjects } from "@/lib/api";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";
import ContactForm from "@/components/ContactForm";

const POST_CATEGORY_COLORS = [
  "bg-blue-50 text-blue-700 border-blue-200",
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
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-3.5 py-1.5 font-mono text-xs text-emerald-800 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for Web Development &amp; Product Builds</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-slate-900">
              Engineering{" "}
              <span className="font-serif italic font-normal text-blue-600">
                resilient
              </span>{" "}
              web platforms that{" "}
              <span className="text-emerald-600">scale businesses.</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              I&apos;m <strong className="text-slate-900 font-semibold">{PERSON.name}</strong> —{" "}
              <span className="text-blue-700 font-medium">{PERSON.role}</span>. Since{" "}
              <span className="text-amber-700 font-semibold">{PERSON.foundedYear}</span>, I&apos;ve
              built every kind of web project — from custom web apps, SaaS, and e-commerce stores to
              WordPress, corporate sites, APIs, and technical SEO.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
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
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-2.5 font-mono text-xs text-slate-700 hover:border-blue-300 hover:text-blue-700 transition-colors"
              >
                fb.com/shahed.io ({PERSON.followers})
                <ArrowUpRight className="h-3.5 w-3.5 text-blue-600" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card-elevated relative overflow-hidden rounded-3xl p-3 bg-white">
              <img
                src="/images/hero-portrait.jpg"
                alt="Md Shahed — CEO & Founder of Shahed IT"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-2 py-1 font-mono text-xs">
                <span className="text-slate-700 font-medium">
                  {PERSON.name} · <span className="text-amber-700">{PERSON.tagline}</span>
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Verified
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* CREDIBILITY STRIP (Multi-Color Accent Icons on Crisp White Cards) */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card-elevated rounded-2xl p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 border border-blue-100">
              <Briefcase className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900">
              CEO &amp; Founder, Shahed IT
            </p>
            <p className="mt-0.5 text-xs text-blue-700 font-medium">2019 – Present (7+ Years)</p>
          </div>
          <div className="card-elevated rounded-2xl p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600 border border-violet-100">
              <Layers className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900">
              All-In-One Web Development
            </p>
            <p className="mt-0.5 text-xs text-violet-700 font-medium">Custom Apps · E-Commerce · WordPress · SEO</p>
          </div>
          <div className="card-elevated rounded-2xl p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600 border border-amber-100">
              <MapPin className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900">
              {PERSON.location}
            </p>
            <p className="mt-0.5 text-xs text-amber-700 font-medium">Remote Worldwide · {PERSON.languages}</p>
          </div>
          <div className="card-elevated rounded-2xl p-5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 border border-emerald-100">
              <Users className="h-4 w-4" />
            </div>
            <p className="mt-3 font-heading text-sm font-bold text-slate-900">
              {PERSON.followers} Community Followers
            </p>
            <p className="mt-0.5 text-xs text-emerald-700 font-medium">Verified Entrepreneur on Facebook</p>
          </div>
        </div>
      </section>

      {/* FULL-SPECTRUM WEB DEVELOPMENT CAPABILITIES */}
      <CapabilitiesSection />

      {/* SELECTED WORK */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-slate-200/80">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-700">
              Selected Work
            </span>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Systems Shipped to{" "}
              <span className="font-serif italic font-normal text-emerald-600">Production</span>
            </h2>
          </div>
          <Link href="/projects" className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline">
            All Projects →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((proj) => (
            <article
              key={proj.id}
              className="group card-elevated overflow-hidden rounded-2xl flex flex-col"
            >
              {proj.image_url && (
                <img
                  src={proj.image_url}
                  alt={proj.title}
                  className="aspect-[16/10] w-full object-cover border-b border-slate-100 group-hover:scale-[1.02] transition-transform duration-300"
                />
              )}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold text-blue-700">{proj.client_or_ventures}</span>
                    <span className="text-amber-700 font-medium">{proj.year}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {proj.impact_metric && (
                    <p className="font-mono text-xs font-semibold text-emerald-700">
                      {proj.impact_metric}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {(proj.tech_stack || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES & PACKAGES */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-slate-200/80">
        <div className="mb-10">
          <span className="inline-flex items-center rounded-full bg-violet-50 border border-violet-200/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-violet-700">
            Web Development Packages
          </span>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Transparent Scope,{" "}
            <span className="font-serif italic font-normal text-violet-600">Direct Execution</span>
          </h2>
        </div>
        <ServiceOrderGrid products={products} />
      </section>

      {/* HUMAN STORY & NORTH BENGAL ROOTS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-slate-200/80">
        <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-10 grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <img
              src="/images/about-portrait.jpg"
              alt="Md Shahed — Rajshahi, Bangladesh"
              className="aspect-[4/3] w-full rounded-2xl border border-slate-200 object-cover shadow-sm"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center rounded-full bg-rose-50 border border-rose-200/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-rose-700">
              Beyond the Terminal
            </span>
            <h2 className="font-heading text-3xl font-bold tracking-tight text-slate-900">
              Rooted in{" "}
              <span className="text-amber-600">Rajshahi</span> &amp;{" "}
              <span className="text-emerald-700">North Bengal</span>
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              {PERSON.humanStory}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              Read full founder story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* JOURNAL PREVIEW */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-slate-200/80">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-700">
              Journal
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-slate-900">
              Notes on Web Craft &amp;{" "}
              <span className="font-serif italic font-normal text-amber-600">Growth</span>
            </h2>
          </div>
          <Link href="/blog" className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline">
            All Articles →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post, idx) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group card-elevated rounded-2xl p-6"
            >
              <div className="flex items-center gap-2">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                    POST_CATEGORY_COLORS[idx % POST_CATEGORY_COLORS.length]
                  }`}
                >
                  {post.category}
                </span>
                <span className="font-mono text-[11px] text-slate-500">
                  {post.read_time_minutes} min read
                </span>
              </div>
              <h3 className="mt-3 font-heading text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* DIRECT CONTACT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-slate-200/80">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200/80 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-700">
              Start a Build
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
              Let&apos;s build your next{" "}
              <span className="font-serif italic font-normal text-blue-600">web product.</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Share your project goals, timeline, and ideas — whether you need a custom web app,
              an e-commerce store, a WordPress/business site, or technical SEO. Prefer direct chat?
              Reach me on WhatsApp or email.
            </p>
            <div className="space-y-2.5 pt-2 font-mono text-xs">
              <p className="text-slate-500">
                Email:{" "}
                <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
                  {SOCIAL_LINKS.emailRaw}
                </a>
              </p>
              <p className="text-slate-500">
                WhatsApp:{" "}
                <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noreferrer" className="font-semibold text-emerald-700 hover:underline">
                  {SOCIAL_LINKS.phoneDisplay}
                </a>
              </p>
              <p className="text-slate-500">
                Location: <span className="font-semibold text-amber-700">{PERSON.location}</span>
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
