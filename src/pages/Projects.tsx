import { ArrowUpRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { SmartImage } from "@/components/ui/smart-image";
import { useGlobalSearch, GlobalSearch } from "@/components/GlobalSearch";
import { SOCIAL_LINKS } from "@/lib/identity";
import projectGrowth from "@/assets/project-growth-platform.jpg";
import projectIt from "@/assets/project-it-venture.jpg";
import projectEcom from "@/assets/project-ecommerce-brand.jpg";

const CASE_STUDIES = [
  {
    index: "01",
    category: "Full-Stack Commerce",
    title: "Multi-Vendor E-Commerce & Order Engine",
    desc: "End-to-end commerce platform built on Next.js, Node.js, Express.js, and PostgreSQL — handling product catalogs, carts, local payment gateways, and real-time reporting.",
    metrics: [
      { label: "Sales Lift", val: "+280%" },
      { label: "API Latency", val: "<60ms" },
    ],
    stack: ["Next.js", "Node.js", "Express.js", "PostgreSQL"],
    img: projectEcom,
    arch: "Next.js SSR storefront connected to an Express.js REST API with normalized PostgreSQL tables for Users, Products, Orders, and Financial Reports.",
  },
  {
    index: "02",
    category: "Growth & SEO Platform",
    title: "Digital Business Growth Platform",
    desc: "Scalable corporate web platform engineered with dynamic content models, technical SEO, and structured lead workflows for fast-growing businesses.",
    metrics: [
      { label: "Organic Traffic", val: "+310%" },
      { label: "Lighthouse", val: "99/100" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Technical SEO"],
    img: projectGrowth,
    arch: "Server-rendered architecture for sub-second first paint, paired with Schema.org JSON-LD and clean semantic markup.",
  },
  {
    index: "03",
    category: "Client Operations Portal",
    title: "Shahed IT Service & Client Delivery Portal",
    desc: "Unified client onboarding, milestone tracking, and support portal built for security, clarity, and predictable agency delivery.",
    metrics: [
      { label: "Conversions", val: "+145%" },
      { label: "Uptime", val: "99.9%" },
    ],
    stack: ["React", "Node.js", "Express.js", "PostgreSQL"],
    img: projectIt,
    arch: "Role-based Express.js authentication layer backed by ACID-compliant PostgreSQL schemas and audit trails.",
  },
];

const Projects = () => {
  const { open, setOpen } = useGlobalSearch();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Selected Work & Case Studies — Md Shahed | Shahed IT"
        description="Selected full-stack web engineering and e-commerce case studies by Md Shahed (Shahed IT) built with Next.js, Node.js, Express.js, and PostgreSQL."
        canonical="https://shahed.com.bd/projects"
      />
      <Navbar onOpenSearch={() => setOpen(true)} />

      <main className="pt-28 pb-20">
        <section className="container mx-auto px-6">
          <SectionHeading
            index="WORK"
            eyebrow="Selected Projects"
            title="Featured"
            accent="case studies."
            subtitle="Production systems built for clarity, performance, and measurable business outcomes."
          />

          <div className="space-y-8">
            {CASE_STUDIES.map((study) => (
              <article
                key={study.index}
                className="group rounded-xl border border-border bg-card overflow-hidden hover:border-foreground/20 transition-colors"
              >
                <div className="grid lg:grid-cols-12">
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                        <span className="text-primary">{study.index}</span>
                        <span>/</span>
                        <span className="uppercase tracking-wider">{study.category}</span>
                      </div>
                      <h2 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                        {study.title}
                      </h2>
                      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                        {study.desc}
                      </p>
                      <div className="rounded-lg border border-border bg-background/70 p-4">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                          Architecture
                        </p>
                        <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                          {study.arch}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-5">
                      <div className="grid grid-cols-2 gap-4 max-w-sm">
                        {study.metrics.map((m) => (
                          <div key={m.label} className="border-l-2 border-primary pl-3.5">
                            <div className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                              {m.val}
                            </div>
                            <div className="font-mono text-[11px] text-muted-foreground uppercase">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {study.stack.map((tech) => (
                          <span
                            key={tech}
                            className="font-mono text-[11px] px-2.5 py-1 rounded border border-border bg-background text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 min-h-[260px] lg:min-h-full border-t lg:border-t-0 lg:border-l border-border bg-muted overflow-hidden">
                    <SmartImage
                      src={study.img}
                      alt={study.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      fallbackMessage="Preview unavailable"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-14 pt-8 border-t border-border flex items-center justify-between flex-wrap gap-4">
            <p className="text-sm text-muted-foreground">
              Want to inspect code samples or discuss a custom architecture?
            </p>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-10 px-5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-foreground/30 transition-colors"
            >
              View GitHub (shahed-io) <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </section>
      </main>

      <Footer />
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Projects;
