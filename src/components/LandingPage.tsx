import { Link } from "react-router-dom";
import { SEO } from "./SEO";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { GlobalSearch, useGlobalSearch } from "./GlobalSearch";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { SmartImage } from "@/components/ui/smart-image";
import { SOCIAL_LINKS } from "@/lib/identity";
import heroPortrait from "@/assets/hero-portrait.jpg";

export interface FAQ {
  q: string;
  a: string;
}

export interface LandingPageProps {
  slug: string;
  title: string;
  description: string;
  h1: string;
  tagline: string;
  intro: string;
  keywords: string[];
  highlights: { title: string; body: string }[];
  about?: string;
  services?: string[];
  faqs?: FAQ[];
  ctaHref?: string;
  ctaLabel?: string;
  image?: string;
}

const SITE = "https://shahed.com.bd";
const DEFAULT_IMG = heroPortrait;

export const LandingPage = ({
  slug,
  title,
  description,
  h1,
  tagline,
  intro,
  keywords,
  highlights,
  about,
  services,
  faqs,
  ctaHref = "/contact",
  ctaLabel = "যোগাযোগ করুন",
  image = DEFAULT_IMG,
}: LandingPageProps) => {
  const { open, setOpen } = useGlobalSearch();
  const canonical = `${SITE}${slug}`;

  const jsonLd: object[] = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      url: canonical,
      inLanguage: ["bn", "en"],
      keywords: keywords.join(", "),
      primaryImageOfPage: image,
      isPartOf: { "@type": "WebSite", name: "Md Shahed", url: SITE },
      about: {
        "@type": "Person",
        "@id": `${SITE}/#person`,
        name: "Md Shahed",
        alternateName: ["MD Shahed", "Md. Shahed", "Mohammad Shahed", "Shahed", "শাহেদ", "Shahed IT"],
        url: SITE,
        image,
        jobTitle: "CEO & Founder of Shahed IT · Senior Full-Stack Web Developer",
        sameAs: [
          SOCIAL_LINKS.facebook,
          SOCIAL_LINKS.linkedin,
          SOCIAL_LINKS.x,
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.threads,
          SOCIAL_LINKS.github,
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rajshahi",
          addressCountry: "BD",
        },
      },
      mainEntity: { "@id": `${SITE}/#person` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: h1, item: canonical },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title={title}
        description={description}
        canonical={canonical}
        image={image}
        type="profile"
        keywords={keywords.join(", ")}
        author="Md Shahed"
        jsonLd={jsonLd}
      />
      <Navbar onOpenSearch={() => setOpen(true)} />

      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="container mx-auto px-6 py-10 md:py-16 border-b border-border">
          <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{h1}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
                <MapPin className="h-3 w-3 text-primary" /> Rajshahi, Bangladesh · {tagline}
              </p>
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-foreground">
                {h1}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                {intro}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to={ctaHref.startsWith("/#") ? "/contact" : ctaHref}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                >
                  {ctaLabel} <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/timeline"
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-foreground/30 transition-colors"
                >
                  Timeline দেখুন
                </Link>
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Read the Blog →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-border bg-card overflow-hidden max-w-sm mx-auto lg:ml-auto">
                <SmartImage
                  src={image}
                  fallbackSrc={DEFAULT_IMG}
                  alt={`${h1} — Md Shahed, Rajshahi, Bangladesh`}
                  loading="eager"
                  className="aspect-square w-full object-cover object-top"
                  fallbackMessage="Portrait লোড করা যায়নি"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="container mx-auto px-6 py-14 border-b border-border">
          <h2 className="font-heading mb-8 text-2xl font-semibold md:text-3xl">
            A thoughtful approach to building digital systems
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-xl border border-border bg-card p-6">
                <div className="mb-3 flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <h3 className="font-heading text-base font-semibold">{h.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{h.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        {about && (
          <section className="container mx-auto px-6 py-14 border-b border-border">
            <div className="rounded-xl border border-border bg-card p-6 md:p-8 max-w-4xl">
              <h2 className="font-heading mb-4 text-2xl font-semibold">The thinking behind the work</h2>
              <p className="leading-relaxed text-muted-foreground whitespace-pre-line">{about}</p>
            </div>
          </section>
        )}

        {/* Services */}
        {services && services.length > 0 && (
          <section className="container mx-auto px-6 py-14 border-b border-border">
            <h2 className="font-heading mb-6 text-2xl font-semibold md:text-3xl">Capabilities built around your goals</h2>
            <ul className="grid gap-3 sm:grid-cols-2">
              {services.map((s) => (
                <li key={s} className="flex items-start gap-3 rounded-lg border border-border bg-card p-4">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                  <span className="text-sm leading-relaxed text-foreground/90">{s}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQ */}
        {faqs && faqs.length > 0 && (
          <section className="container mx-auto px-6 py-14 border-b border-border">
            <h2 className="font-heading mb-6 text-2xl font-semibold md:text-3xl">Questions founders often ask</h2>
            <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-5 max-w-3xl">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        )}

        {/* Keywords */}
        <section className="container mx-auto px-6 pt-14">
          <div className="rounded-xl border border-border bg-card p-6">
            <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mb-3">
              Related Topics
            </h2>
            <div className="flex flex-wrap gap-2">
              {keywords.map((k) => (
                <span key={k} className="font-mono text-xs px-2.5 py-1 rounded border border-border bg-background text-muted-foreground">
                  {k}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </div>
  );
};
