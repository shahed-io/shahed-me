import { Terminal, Globe, Server, Database, ShoppingBag } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { useGlobalSearch, GlobalSearch } from "@/components/GlobalSearch";

const DISCIPLINES = [
  {
    icon: <Globe className="w-4 h-4 text-primary" />,
    title: "Frontend & UI Engineering",
    desc: "Fast, accessible, responsive web interfaces built for business websites, dashboards, and web applications.",
    tools: ["Next.js", "React", "Vue", "TypeScript", "JavaScript (ES6+)", "HTML5 / CSS3", "Tailwind CSS"],
  },
  {
    icon: <Server className="w-4 h-4 text-primary" />,
    title: "Backend & API Development",
    desc: "Secure server-side engineering, authentication, payment webhooks, and custom business logic across modern stacks.",
    tools: ["Node.js", "Express.js", "PHP / Laravel", "REST & GraphQL APIs", "JWT & RBAC Auth", "Webhooks"],
  },
  {
    icon: <Database className="w-4 h-4 text-primary" />,
    title: "Databases & Cloud Deployment",
    desc: "Clean data modeling, query optimization, backups, and reliable VPS / cloud hosting for growing platforms.",
    tools: ["PostgreSQL", "MySQL", "MongoDB", "Supabase / Firebase", "Docker", "Linux & Nginx"],
  },
  {
    icon: <ShoppingBag className="w-4 h-4 text-primary" />,
    title: "E-Commerce, CMS & Growth",
    desc: "Complete online stores, WordPress/Shopify builds, payment gateways, and technical SEO that drive revenue.",
    tools: ["WordPress", "WooCommerce", "Shopify", "bKash / SSLCommerz / Stripe", "Technical SEO", "Figma"],
  },
];

const Skills = () => {
  const { open, setOpen } = useGlobalSearch();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Skills & Capabilities — Md Shahed | Full-Spectrum Web Developer"
        description="Complete web development capabilities of Md Shahed: custom web apps, SaaS, e-commerce, WordPress, Shopify, backend APIs, databases, UI/UX, and technical SEO."
        canonical="https://shahed.com.bd/skills"
      />
      <Navbar onOpenSearch={() => setOpen(true)} />

      <main className="pt-28 pb-20 space-y-24">
        <section className="container mx-auto px-6">
          <SectionHeading
            index="CAPABILITIES"
            eyebrow="All-In-One Web Development"
            title="Full-spectrum web"
            accent="engineering skills."
            subtitle="From custom web apps and SaaS platforms to WordPress, WooCommerce, Shopify, corporate sites, APIs, and technical SEO."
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
