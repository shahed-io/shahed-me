import type { Metadata } from "next";
import { getProjects } from "@/lib/api";
import Tilt3DCard from "@/components/Tilt3DCard";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Portfolio & Case Studies",
  description:
    "Production web applications, e-commerce platforms, and enterprise portals engineered by Md Shahed and Shahed IT in Bangladesh.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Portfolio & Case Studies | Md Shahed",
    description:
      "Production web applications, e-commerce platforms, and enterprise portals engineered by Md Shahed.",
    url: "/projects",
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio & Case Studies | Md Shahed",
    description:
      "Production web applications, e-commerce platforms, and enterprise portals engineered by Md Shahed.",
  },
};

export default async function ProjectsPage() {
  const { projects } = await getProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-10">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-600">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
          Portfolio &amp; Case Studies
        </span>
        <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-900">
          Selected Web <span className="font-serif italic font-normal text-blue-600">Projects.</span>
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((proj) => (
          <Tilt3DCard key={proj.id} maxTilt={5} className="rounded-2xl h-full">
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
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="font-semibold text-indigo-600">{proj.client_or_ventures}</span>
                    <span className="text-slate-500">{proj.year}</span>
                  </div>
                  <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">{proj.title}</h2>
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
                </div>
              </div>
            </article>
          </Tilt3DCard>
        ))}
      </div>
    </div>
  );
}
