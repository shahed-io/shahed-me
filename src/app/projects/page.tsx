import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/lib/api";
import { SITE_ORIGIN } from "@/lib/identity";
import { getWebPageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import Tilt3DCard from "@/components/Tilt3DCard";
import Breadcrumbs from "@/components/Breadcrumbs";
import ScrollReveal from "@/components/ScrollReveal";
import RevealWords from "@/components/RevealWords";

export const metadata: Metadata = {
  title: {
    absolute: "Projects & Case Studies | Md Shahed",
  },
  description:
    "Web applications, e-commerce storefronts, and business portals engineered by Md Shahed — CEO & Founder of Shahed IT and Senior Web Developer in Bangladesh.",
  alternates: pageAlternates("/projects"),
  openGraph: {
    title: "Projects & Case Studies | Md Shahed",
    description:
      "Web applications, e-commerce storefronts, and business portals engineered by Md Shahed — Senior Web Developer in Bangladesh.",
    url: "/projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects & Case Studies | Md Shahed",
    description:
      "Web applications, e-commerce storefronts, and business portals engineered by Md Shahed — Senior Web Developer in Bangladesh.",
  },
};

export default async function ProjectsPage() {
  const { projects } = await getProjects();

  return (
    <div className="page-shell py-16 space-y-10">
      <JsonLd
        data={getWebPageJsonLd({
          type: "CollectionPage",
          url: `${SITE_ORIGIN}/projects`,
          name: "Projects & Case Studies | Md Shahed",
          description:
            "Web applications, e-commerce storefronts, and business portals engineered by Md Shahed — Senior Web Developer in Bangladesh.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />
      <ScrollReveal>
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          Portfolio &amp; Case Studies
        </span>
        <RevealWords
          className="mt-2 font-heading text-[clamp(1.75rem,4.8vw,2.5rem)] font-bold tracking-tight text-slate-900"
          words={[
            { text: "Projects", className: "text-blue-600" },
            { text: "&" },
            { text: "Case", className: "text-violet-600" },
            { text: "Studies.", className: "font-serif italic font-normal text-emerald-600" },
          ]}
        />
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 lg:max-w-4xl">
          Selected <span className="tone-blue">web systems</span> and platforms built by{" "}
          <Link href="/" className="font-semibold text-blue-600 hover:underline">
            Md Shahed
          </Link>{" "}
          — <span className="tone-indigo">Senior Web Developer</span> &amp; CEO,{" "}
          <span className="tone-emerald">Shahed IT</span>.
        </p>
      </div>
      </ScrollReveal>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((proj, idx) => (
          <ScrollReveal key={proj.id} delay={idx * 80} className="h-full">
          <Tilt3DCard maxTilt={5} className="rounded-2xl h-full">
            <article className="group relative h-full overflow-hidden rounded-2xl card-elevated flex flex-col transition-all">
              <div className="absolute inset-x-0 top-0 z-10 h-1 bg-gradient-to-r from-blue-600 via-violet-600 to-emerald-500" />
              {proj.image_url && (
                <div className="overflow-hidden border-b border-slate-100">
                  <img
                    src={proj.image_url}
                    alt={`${proj.title} — Senior Web Developer Md Shahed`}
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
                  <div className="flex justify-between gap-3 font-mono text-[11px]">
                    <span className="font-semibold text-indigo-600">{proj.client_or_ventures}</span>
                    <span className="shrink-0 text-slate-500">{proj.year}</span>
                  </div>
                  <h2 className="mt-2 font-heading text-lg font-bold text-slate-900 group-hover:text-blue-700 transition-colors">{proj.title}</h2>
                  <p className="mt-1 font-mono text-[11px] font-medium text-slate-500">
                    Role: <span className="text-slate-700">{proj.role}</span>
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{proj.summary}</p>
                </div>
                <div className="space-y-3">
                  {proj.impact_metric && (
                    <p className="inline-block rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-700">
                      {proj.impact_metric}
                    </p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {(proj.tech_stack || []).map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {proj.live_url && (
                    <div className="pt-1">
                      <a
                        href={proj.live_url}
                        target={proj.live_url.startsWith("http") ? "_blank" : undefined}
                        rel={proj.live_url.startsWith("http") ? "noreferrer" : undefined}
                        className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-blue-600 hover:underline"
                      >
                        Inspect Scope / Live Link
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </article>
          </Tilt3DCard>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
