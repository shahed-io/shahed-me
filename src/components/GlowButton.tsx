import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type GlowButtonProps = {
  children: ReactNode;
  icon?: ReactNode;
  href?: string;
  external?: boolean;
  tone?: "solid" | "soft";
  size?: "sm" | "md";
  block?: boolean;
  showArrow?: boolean;
  className?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export default function GlowButton({
  children,
  icon,
  href,
  external = false,
  tone = "solid",
  size = "md",
  block = false,
  showArrow = true,
  className = "",
  type = "button",
  ...buttonProps
}: GlowButtonProps) {
  const classes = [
    "btn-glow",
    tone === "soft" ? "btn-glow-soft" : "btn-glow-solid",
    size === "sm" ? "btn-glow-sm" : "btn-glow-md",
    block ? "btn-glow-block" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {icon ? <span className="btn-glow-icon">{icon}</span> : null}
      <span className="btn-glow-label">{children}</span>
      {showArrow ? <ArrowUpRight className="btn-glow-arrow" aria-hidden="true" /> : null}
    </>
  );

  if (href) {
    const isExternal = external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:");
    if (isExternal) {
      return (
        <a
          href={href}
          className={classes}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noreferrer" : undefined}
        >
          {content}
        </a>
      );
    }

    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  );
}
