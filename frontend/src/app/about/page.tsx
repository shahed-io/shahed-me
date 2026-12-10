import { PERSON, SOCIAL_LINKS } from "@/lib/identity";
import { ArrowUpRight } from "lucide-react";

export const metadata = {
  title: "About",
  description: PERSON.bioShort,
};

const MILESTONES = [
  {
    year: "2019",
    title: "Founded Shahed IT in Rajshahi",
    detail:
      "Started Shahed IT to help Bangladeshi businesses build fast, credible digital storefronts and custom web software.",
  },
  {
    year: "2020 – 2023",
    title: "Full-Stack & E-Commerce Scaling",
    detail:
      "Expanded into full-stack web systems and custom e-commerce storefronts, shipping 30+ client websites and business platforms.",
  },
  {
    year: "2024 – Present",
    title: "100+ Delivered Web Projects & Full-Spectrum Engineering",
    detail:
      "Delivering complete web solutions across custom web applications, SaaS dashboards, e-commerce platforms, WordPress/corporate sites, and technical SEO for clients worldwide.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-16">
      <div className="grid gap-10 md:grid-cols-12 items-center">
        <div className="md:col-span-5">
          <img
            src="/images/profile-portrait.jpg"
            alt={PERSON.name}
            className="aspect-[4/5] w-full rounded-2xl border border-border object-cover"
          />
        </div>
        <div className="md:col-span-7 space-y-5">
          <span className="font-mono text-xs uppercase tracking-widest text-primary">
            Founder Biography · {PERSON.tagline}
          </span>
          <h1 className="font-heading text-4xl font-semibold tracking-tight">
            {PERSON.name}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {PERSON.bioShort}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">
            {PERSON.humanStory}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={SOCIAL_LINKS.facebook}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-mono text-foreground hover:border-primary/50"
            >
              Facebook ({PERSON.followers}) <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-mono text-foreground hover:border-primary/50"
            >
              LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-4 py-2 text-xs font-mono text-foreground hover:border-primary/50"
            >
              GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <section className="space-y-6 border-t border-border pt-12">
        <h2 className="font-heading text-2xl font-semibold">Timeline</h2>
        <div className="space-y-4">
          {MILESTONES.map((m) => (
            <div key={m.year} className="rounded-xl border border-border bg-card p-6">
              <span className="font-mono text-xs text-primary">{m.year}</span>
              <h3 className="mt-1 font-heading text-lg font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
