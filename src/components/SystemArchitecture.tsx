import { useState } from "react";
import { ArrowDown, Database, Globe, Server, ShieldCheck, Layers, Cpu } from "lucide-react";

interface ArchLayer {
  id: "frontend" | "backend" | "database";
  step: string;
  badge: string;
  title: string;
  subtitle: string;
  connectorLabel?: string;
  accentBorder: string;
  accentBg: string;
  accentText: string;
  icon: React.ReactNode;
  responsibilities: string[];
  stack: string[];
}

const LAYERS: ArchLayer[] = [
  {
    id: "frontend",
    step: "LAYER 01",
    badge: "Client & SSR",
    title: "Frontend: Next.js",
    subtitle: "HTML + CSS + JavaScript / TypeScript",
    connectorLabel: "API Request (REST / JSON · Auth Headers)",
    accentBorder: "border-sky-500/30",
    accentBg: "bg-sky-500/[0.06]",
    accentText: "text-sky-400",
    icon: <Globe className="w-5 h-5 text-sky-400" />,
    responsibilities: [
      "Server-Side Rendering (SSR) & Static Generation for fast LCP and SEO",
      "Type-safe React components with Tailwind CSS & accessible UI primitives",
      "Client-side caching, optimistic mutations, and responsive mobile-first layouts",
    ],
    stack: ["Next.js", "React", "TypeScript", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    id: "backend",
    step: "LAYER 02",
    badge: "Application Server",
    title: "Backend: Node.js + Express.js",
    subtitle: "Authentication + API + Business Logic",
    connectorLabel: "Database Query (Parameterized SQL · Pooled Connections)",
    accentBorder: "border-emerald-500/30",
    accentBg: "bg-emerald-500/[0.06]",
    accentText: "text-emerald-400",
    icon: <Server className="w-5 h-5 text-emerald-400" />,
    responsibilities: [
      "JWT & session-based authentication, role-based access control (RBAC)",
      "Structured RESTful API endpoints with Zod schema validation & rate limiting",
      "Payment webhooks (bKash / SSLCommerz / Stripe), queues, and core business rules",
    ],
    stack: ["Node.js", "Express.js", "REST API", "JWT Auth", "Middleware", "Zod"],
  },
  {
    id: "database",
    step: "LAYER 03",
    badge: "Relational Data Store",
    title: "Database: PostgreSQL",
    subtitle: "Users + Products + Orders + Reports + Other Data",
    accentBorder: "border-violet-400/30",
    accentBg: "bg-violet-400/[0.06]",
    accentText: "text-violet-300",
    icon: <Database className="w-5 h-5 text-violet-300" />,
    responsibilities: [
      "Normalized relational schema for Users, Products, Orders, Invoices & Analytics",
      "ACID-compliant transactions, composite indexing, and fast reporting queries",
      "Automated backups, migrations, and row-level security best practices",
    ],
    stack: ["PostgreSQL", "SQL", "Prisma / Drizzle", "Indexes", "Transactions", "Backups"],
  },
];

export const SystemArchitecture = () => {
  const [activeId, setActiveId] = useState<ArchLayer["id"]>("frontend");
  const activeLayer = LAYERS.find((l) => l.id === activeId) ?? LAYERS[0];

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-start">
      {/* Interactive Vertical Architecture Diagram */}
      <div className="lg:col-span-7 rounded-xl border border-border bg-card/70 bg-grid-subtle p-5 sm:p-8">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
          <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
            <Layers className="w-3.5 h-3.5 text-primary" />
            <span>PRODUCTION_STACK.ARCH</span>
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">
            Click a layer to inspect
          </span>
        </div>

        <div className="flex flex-col">
          {LAYERS.map((layer, idx) => {
            const isActive = layer.id === activeId;
            return (
              <div key={layer.id} className="flex flex-col items-center">
                <button
                  type="button"
                  onClick={() => setActiveId(layer.id)}
                  className={`w-full text-left rounded-lg border p-5 transition-all duration-200 ${
                    isActive
                      ? `${layer.accentBorder} ${layer.accentBg} ring-1 ring-inset ring-white/10`
                      : "border-border bg-background/80 hover:border-foreground/25 hover:bg-card"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="h-10 w-10 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                        {layer.icon}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className={`font-mono text-[10px] tracking-wider ${layer.accentText}`}>
                            {layer.step}
                          </span>
                          <span className="text-[11px] text-muted-foreground">· {layer.badge}</span>
                        </div>
                        <h3 className="font-heading text-base sm:text-lg font-semibold text-foreground">
                          {layer.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                          {layer.subtitle}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`mt-1 h-2 w-2 rounded-full shrink-0 transition-colors ${
                        isActive ? "bg-primary" : "bg-border"
                      }`}
                    />
                  </div>
                </button>

                {idx < LAYERS.length - 1 && (
                  <div className="flex flex-col items-center py-2.5 text-muted-foreground">
                    <div className="h-3 w-px bg-border" />
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-border bg-background font-mono text-[11px] text-muted-foreground my-0.5">
                      <ArrowDown className="w-3 h-3 text-primary" />
                      <span>{layer.connectorLabel}</span>
                    </div>
                    <div className="h-3 w-px bg-border" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Technical Inspector Panel */}
      <div className="lg:col-span-5 rounded-xl border border-border bg-card p-6 sm:p-7 space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div>
            <p className={`font-mono text-[11px] uppercase tracking-wider ${activeLayer.accentText}`}>
              {activeLayer.step} · {activeLayer.badge}
            </p>
            <h3 className="font-heading text-xl font-semibold text-foreground mt-1">
              {activeLayer.title}
            </h3>
          </div>
          <div className="h-10 w-10 rounded-md border border-border bg-background flex items-center justify-center">
            {activeLayer.icon}
          </div>
        </div>

        <div className="space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-primary" />
            Engineering Responsibilities
          </p>
          <ul className="space-y-2.5">
            {activeLayer.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="pt-4 border-t border-border">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-3">
            Core Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {activeLayer.stack.map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs px-2.5 py-1 rounded-md border border-border bg-background text-foreground/90"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
