import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { useGlobalSearch, GlobalSearch } from "@/components/GlobalSearch";

const SERVICES = [
  {
    num: "01",
    title: "Full-Stack Web Applications",
    desc: "Production Next.js, Node.js, Express.js, and PostgreSQL applications architected for speed, clean code, and reliable scaling.",
  },
  {
    num: "02",
    title: "E-Commerce Platforms",
    desc: "Custom storefronts and WooCommerce builds integrated with bKash, SSLCommerz, Stripe, inventory management, and reporting.",
  },
  {
    num: "03",
    title: "Backend APIs & Databases",
    desc: "Secure RESTful Express APIs, JWT/RBAC authentication, and normalized PostgreSQL schemas for users, products, orders, and analytics.",
  },
  {
    num: "04",
    title: "UI/UX & Brand Systems",
    desc: "Editorial, human-crafted interfaces and visual brand systems designed to earn immediate customer trust.",
  },
  {
    num: "05",
    title: "Technical SEO & Performance",
    desc: "Core Web Vitals optimization, Schema.org structured data, semantic architecture, and Google Search Console readiness.",
  },
  {
    num: "06",
    title: "Long-Term Maintenance & Advisory",
    desc: "Ongoing support, database backups, security updates, and technical leadership for growing teams.",
  },
];

const Services = () => {
  const { open, setOpen } = useGlobalSearch();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Services — Md Shahed | Shahed IT Web Engineering"
        description="Full-stack web development, Next.js, Node.js, Express.js, PostgreSQL, e-commerce, UI/UX, and technical SEO services by Md Shahed (Shahed IT)."
        canonical="https://shahed.com.bd/services"
      />
      <Navbar onOpenSearch={() => setOpen(true)} />

      <main className="pt-28 pb-20">
        <section className="container mx-auto px-6">
          <SectionHeading
            index="SERVICES"
            eyebrow="What I Offer"
            title="Engineering & product"
            accent="capabilities."
            subtitle="Clear scope, senior-level execution, and transparent communication from discovery through launch."
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.num}
                className="rounded-xl border border-border bg-card p-6 sm:p-7 hover:border-foreground/20 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono text-xs text-primary">{service.num}</span>
                  <h2 className="font-heading text-lg font-semibold text-foreground mt-3 mb-2.5">
                    {service.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-xl border border-border bg-card p-7 sm:p-9 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-semibold text-foreground">
                Have a project in mind?
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Share your goals and timeline — I'll respond with a practical architecture and next steps.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity shrink-0"
            >
              Start a Conversation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Services;
