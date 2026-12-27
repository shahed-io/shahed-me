import type { ReactNode } from "react";
import Link from "next/link";

export type PolicyTone = "blue" | "indigo" | "violet" | "emerald" | "amber" | "rose";

export type PolicySection = {
  id: string;
  title: string;
  tone: PolicyTone;
  body: ReactNode;
};

const TONE_CLASS: Record<PolicyTone, string> = {
  blue: "policy-card-blue",
  indigo: "policy-card-indigo",
  violet: "policy-card-violet",
  emerald: "policy-card-emerald",
  amber: "policy-card-amber",
  rose: "policy-card-rose",
};

const CHIP_CLASS: Record<PolicyTone, string> = {
  blue: "policy-chip-blue",
  indigo: "policy-chip-indigo",
  violet: "policy-chip-violet",
  emerald: "policy-chip-emerald",
  amber: "policy-chip-amber",
  rose: "policy-chip-rose",
};

export default function PolicyDocument({
  kicker,
  title,
  accent,
  intro,
  updated,
  sections,
  relatedHref,
  relatedLabel,
}: {
  kicker: string;
  title: string;
  accent: string;
  intro: ReactNode;
  updated: string;
  sections: PolicySection[];
  relatedHref: string;
  relatedLabel: string;
}) {
  return (
    <article className="policy-doc">
      <header className="policy-hero">
        <p className="policy-kicker">{kicker}</p>
        <h1 className="policy-title">
          {title} <span className="text-rainbow">{accent}</span>
        </h1>
        <p className="policy-updated">Last updated: {updated}</p>
        <div className="policy-intro">{intro}</div>
        <nav className="policy-toc" aria-label="Policy sections">
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`} className={`policy-chip ${CHIP_CLASS[section.tone]}`}>
              {section.title}
            </a>
          ))}
        </nav>
      </header>

      <div className="policy-sections">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className={`policy-card ${TONE_CLASS[section.tone]}`}>
            <h2>{section.title}</h2>
            <div className="policy-card-body">{section.body}</div>
          </section>
        ))}
      </div>

      <p className="policy-related">
        Related page:{" "}
        <Link href={relatedHref} className="font-semibold text-blue-700 hover:underline">
          {relatedLabel}
        </Link>
      </p>
    </article>
  );
}
