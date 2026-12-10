import { getProjects } from "@/lib/api";

export const metadata = {
  title: "Projects",
  description: "Selected web applications, e-commerce platforms, and digital products built by Md Shahed.",
};

export default async function ProjectsPage() {
  const { projects } = await getProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-10 bg-white">
      <div>
        <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-700">
          Portfolio &amp; Case Studies
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-900">
          Selected <span className="font-serif italic font-normal text-emerald-600">Web Projects</span>
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((proj) => (
          <article
            key={proj.id}
            className="card-elevated overflow-hidden rounded-2xl flex flex-col"
          >
            {proj.image_url && (
              <img
                src={proj.image_url}
                alt={proj.title}
                className="aspect-[16/10] w-full object-cover border-b border-slate-100"
              />
            )}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="font-semibold text-blue-700">{proj.client_or_ventures}</span>
                  <span className="font-medium text-amber-700">{proj.year}</span>
                </div>
                <h2 className="mt-2 font-heading text-lg font-bold text-slate-900">{proj.title}</h2>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{proj.summary}</p>
              </div>
              <div className="space-y-3">
                {proj.impact_metric && (
                  <p className="font-mono text-xs font-semibold text-emerald-700">{proj.impact_metric}</p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {(proj.tech_stack || []).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] text-slate-700"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
