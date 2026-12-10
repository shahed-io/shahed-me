import { Terminal, Globe, Server, Database, ShoppingBag } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { SystemArchitecture } from "@/components/SystemArchitecture";
import { useGlobalSearch, GlobalSearch } from "@/components/GlobalSearch";

const DISCIPLINES = [
  {
    icon: <Globe className="w-4 h-4 text-primary" />,
    title: "Frontend Engineering",
    desc: "Server-rendered and interactive interfaces tuned for speed, accessibility, and search visibility.",
    tools: ["Next.js", "React", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS"],
  },
  {
    icon: <Server className="w-4 h-4 text-primary" />,
    title: "Backend & API Development",
    desc: "Structured Node.js and Express.js servers with clean authentication, validation, and business logic.",
    tools: ["Node.js", "Express.js", "REST APIs", "JWT & Sessions", "RBAC Auth", "Zod Validation"],
  },
  {
    icon: <Database className="w-4 h-4 text-primary" />,
    title: "Database & Storage",
    desc: "Normalized relational design in PostgreSQL for users, products, orders, and business reporting.",
    tools: ["PostgreSQL", "SQL Optimization", "Relational Modeling", "Prisma / Drizzle", "Indexing", "Backups"],
  },
  {
    icon: <ShoppingBag className="w-4 h-4 text-primary" />,
    title: "Commerce, CMS & Growth",
    desc: "Practical business tools connecting web engineering directly to revenue and brand clarity.",
    tools: ["WooCommerce", "WordPress", "bKash / SSLCommerz", "Technical SEO", "Figma", "Git & Linux"],
  },
];

const Skills = () => {
  const { open, setOpen } = useGlobalSearch();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Skills & Architecture — Md Shahed | Next.js, Node.js, Express.js & PostgreSQL"
        description="Full-stack engineering stack and system architecture of Md Shahed: Next.js, TypeScript, Node.js, Express.js, PostgreSQL, and technical SEO."
        canonical="https://shahed.com.bd/skills"
      />
      <Navbar onOpenSearch={() => setOpen(true)} />

      <main className="pt-28 pb-20 space-y-24">
        <section className="container mx-auto px-6">
          <SectionHeading
            index="STACK"
            eyebrow="System Architecture"
            title="Production"
            accent="stack & architecture."
            subtitle="My standard full-stack blueprint — Next.js on the frontend, Node.js & Express.js on the API layer, and PostgreSQL for structured relational data."
          />
          <SystemArchitecture />
        </section>

        <section className="container mx-auto px-6">
          <SectionHeading
            index="DISCIPLINES"
            eyebrow="Technical Capabilities"
            title="Tools I ship with"
            accent="daily."
          />
          <div className="grid md:grid-cols-2 gap-6">
            {DISCIPLINES.map((d) => (
              <div key={d.title} className="rounded-xl border border-border bg-card p-6 sm:p-7">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-9 w-9 rounded-md border border-border bg-background flex items-center justify-center">
                    {d.icon}
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-foreground">{d.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">{d.desc}</p>
                <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                  {d.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded border border-border bg-background text-foreground/90"
                    >
                      <Terminal className="w-3 h-3 text-primary" />
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Skills;
