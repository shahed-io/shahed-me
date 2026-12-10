import { getProjects } from "@/lib/api";

export const metadata = {
  title: "Projects",
  description: "Production systems and full-stack case studies engineered by Md Shahed.",
};

export default async function ProjectsPage() {
  const { projects } = await getProjects();

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Portfolio &amp; Case Studies
        </span>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">
          Selected Web Projects
        </h1>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {projects.map((proj) => (
          <article
            key={proj.id}
            className="overflow-hidden rounded-xl border border-border bg-card flex flex-col"
          >
            {proj.image_url && (
              <img
                src={proj.image_url}
                alt={proj.title}
                className="aspect-[16/10] w-full object-cover border-b border-border/60"
              />
            )}
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex justify-between font-mono text-[11px] text-muted-foreground">
                  <span>{proj.client_or_ventures}</span>
                  <span>{proj.year}</span>
                </div>
                <h2 className="mt-2 font-heading text-lg font-semibold">{proj.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{proj.summary}</p>
              </div>
              <div className="space-y-3">
                {proj.impact_metric && (
                  <p className="font-mono text-xs text-secondary">{proj.impact_metric}</p>
                )}
                <div className="flex flex-wrap gap-1.5">
                  {(proj.tech_stack || []).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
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
