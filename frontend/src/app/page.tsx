import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, Briefcase, Users, Layers } from "lucide-react";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";
import { getBlogPosts, getProducts, getProjects } from "@/lib/api";
import CapabilitiesSection from "@/components/CapabilitiesSection";
import ServiceOrderGrid from "@/components/ServiceOrderGrid";
import ContactForm from "@/components/ContactForm";

export default async function HomePage() {
  const [{ projects }, { products }, { posts }] = await Promise.all([
    getProjects(),
    getProducts(),
    getBlogPosts(),
  ]);

  return (
    <div>
      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-16 pb-20 sm:pt-24 sm:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 font-mono text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-secondary" />
              <span>Available for Q1–Q2 2027 Architecture & Product Builds</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-foreground">
              Engineering{" "}
              <span className="font-serif italic font-normal text-primary">
                resilient
              </span>{" "}
              web platforms that scale businesses.
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-muted-foreground">
              I&apos;m <strong className="text-foreground font-medium">{PERSON.name}</strong> —{" "}
              {PERSON.role}. Since {PERSON.foundedYear}, I&apos;ve built every kind of web project
              — from custom web apps, SaaS, and e-commerce stores to WordPress, corporate sites,
              APIs, and technical SEO.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
              >
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-3 text-sm font-medium text-foreground hover:border-primary/50 transition-colors"
              >
                Explore Case Studies
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 font-mono text-xs text-muted-foreground hover:text-foreground"
              >
                fb.com/shahed.io ({PERSON.followers})
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-3">
              <img
                src="/images/hero-portrait.jpg"
                alt="Md Shahed — CEO & Founder of Shahed IT"
                className="aspect-[4/5] w-full rounded-xl object-cover"
              />
              <div className="mt-3 flex items-center justify-between px-2 py-1 font-mono text-xs text-muted-foreground">
                <span>{PERSON.name} · {PERSON.tagline}</span>
                <span className="text-secondary">Verified Founder</span>
              </div>
            </div>
          </div>
        </div>

        {/* CREDIBILITY STRIP (Facebook + Real Profile Metadata) */}
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-border bg-card/70 p-4">
            <Briefcase className="h-4 w-4 text-primary" />
            <p className="mt-2 font-heading text-sm font-semibold text-foreground">
              CEO & Founder, Shahed IT
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">2019 – Present (7+ Years)</p>
          </div>
          <div className="rounded-xl border border-border bg-card/70 p-4">
            <Layers className="h-4 w-4 text-primary" />
            <p className="mt-2 font-heading text-sm font-semibold text-foreground">
              All-In-One Web Development
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">Custom Apps · E-Commerce · WordPress · SEO</p>
          </div>
          <div className="rounded-xl border border-border bg-card/70 p-4">
            <MapPin className="h-4 w-4 text-primary" />
            <p className="mt-2 font-heading text-sm font-semibold text-foreground">
              {PERSON.location}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">Remote Worldwide · {PERSON.languages}</p>
          </div>
          <div className="rounded-xl border border-border bg-card/70 p-4">
            <Users className="h-4 w-4 text-primary" />
            <p className="mt-2 font-heading text-sm font-semibold text-foreground">
              {PERSON.followers} Community Followers
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">Verified Entrepreneur on Facebook</p>
          </div>
        </div>
      </section>

      {/* FULL-SPECTRUM WEB DEVELOPMENT CAPABILITIES */}
      <CapabilitiesSection />

      {/* SELECTED WORK */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-border/60">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              Selected Work
            </span>
            <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold tracking-tight">
              Systems Shipped to Production
            </h2>
          </div>
          <Link href="/projects" className="text-sm text-primary hover:underline">
            All Projects →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {projects.slice(0, 3).map((proj) => (
            <article
              key={proj.id}
              className="group overflow-hidden rounded-xl border border-border bg-card flex flex-col"
            >
              {proj.image_url && (
                <img
                  src={proj.image_url}
                  alt={proj.title}
                  className="aspect-[16/10] w-full object-cover border-b border-border/60 group-hover:scale-[1.02] transition-transform duration-300"
                />
              )}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                    <span>{proj.client_or_ventures}</span>
                    <span>{proj.year}</span>
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-semibold text-foreground">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {proj.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  {proj.impact_metric && (
                    <p className="font-mono text-xs text-secondary">{proj.impact_metric}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {(proj.tech_stack || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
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

      {/* SERVICES & PRODUCTS (Wired to Express /api/orders) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-border/60">
        <div className="mb-10">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            Products & Engineering Packages
          </span>
          <h2 className="mt-2 font-heading text-3xl sm:text-4xl font-semibold tracking-tight">
            Transparent Scope, Direct Execution
          </h2>
        </div>
        <ServiceOrderGrid products={products} />
      </section>

      {/* HUMAN STORY & NORTH BENGAL ROOTS */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-border/60">
        <div className="grid gap-10 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <img
              src="/images/about-portrait.jpg"
              alt="Md Shahed — Rajshahi, Bangladesh"
              className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              Beyond the Terminal
            </span>
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              Rooted in Rajshahi &amp; North Bengal
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {PERSON.humanStory}
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-primary hover:underline"
            >
              Read full founder story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* JOURNAL PREVIEW */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-border/60">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              Engineering Journal
            </span>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight">
              Notes on Architecture &amp; Growth
            </h2>
          </div>
          <Link href="/blog" className="text-sm text-primary hover:underline">
            All Articles →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group rounded-xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                {post.category} · {post.read_time_minutes} min read
              </span>
              <h3 className="mt-2 font-heading text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                {post.excerpt}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* DIRECT CONTACT */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-border/60">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-primary">
              Start a Build
            </span>
            <h2 className="font-heading text-3xl font-semibold tracking-tight">
              Let&apos;s architect your next product.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Share your project goals, timeline, and ideas — whether you need a custom web app,
              an e-commerce store, a WordPress/business site, or technical SEO. Prefer direct chat?
              Reach me on WhatsApp or email.
            </p>
            <div className="space-y-2 pt-2 font-mono text-xs text-muted-foreground">
              <p>Email: <a href={SOCIAL_LINKS.email} className="text-foreground hover:text-primary">{SOCIAL_LINKS.emailRaw}</a></p>
              <p>WhatsApp: <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noreferrer" className="text-foreground hover:text-primary">{SOCIAL_LINKS.phoneDisplay}</a></p>
              <p>Location: {PERSON.location}</p>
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
