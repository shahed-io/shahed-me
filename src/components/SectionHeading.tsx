interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  accent?: string;
  subtitle?: string;
  align?: "left" | "center";
  index?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  accent,
  subtitle,
  align = "left",
  index,
}: SectionHeadingProps) => (
  <div className={`mb-12 md:mb-16 ${align === "center" ? "text-center mx-auto max-w-2xl" : "max-w-2xl"}`}>
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground mb-4 ${
        align === "center" ? "justify-center" : ""
      }`}
    >
      {index && <span className="text-primary font-medium">{index}</span>}
      {index && <span className="h-px w-6 bg-border" aria-hidden="true" />}
      <span>{eyebrow}</span>
    </div>
    <h2 className="font-heading text-3xl sm:text-4xl md:text-[2.75rem] font-semibold tracking-tight leading-[1.12] text-foreground">
      {title}{" "}
      {accent && <span className="font-editorial text-primary font-normal">{accent}</span>}
    </h2>
    {subtitle && (
      <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);
