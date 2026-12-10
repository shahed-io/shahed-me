import Link from "next/link";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-secondary" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {PERSON.location} · {PERSON.languages}
            </span>
          </div>
          <h3 className="font-heading text-xl font-semibold text-foreground">
            {PERSON.name}
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {PERSON.role}. Custom Web Applications, E-Commerce, WordPress, Corporate Websites, APIs &amp; Technical SEO.
          </p>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Navigation
          </h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><Link href="/about" className="hover:text-foreground">About &amp; Story</Link></li>
            <li><Link href="/projects" className="hover:text-foreground">Selected Work</Link></li>
            <li><Link href="/services" className="hover:text-foreground">Services &amp; Packages</Link></li>
            <li><Link href="/blog" className="hover:text-foreground">Journal</Link></li>
            <li><Link href="/dashboard" className="hover:text-foreground">Client &amp; CEO Portal</Link></li>
          </ul>
        </div>

        <div className="space-y-2.5 text-sm">
          <h4 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Verified Profiles
          </h4>
          <ul className="space-y-2 text-muted-foreground">
            <li><a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" className="hover:text-foreground">Facebook (@shahed.io)</a></li>
            <li><a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn (info-shahedit)</a></li>
            <li><a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub (shahed-io)</a></li>
            <li><a href={SOCIAL_LINKS.x} target="_blank" rel="noreferrer" className="hover:text-foreground">X (@Info_Shahed)</a></li>
            <li><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-foreground">Instagram (@shahed.com.bd)</a></li>
            <li><a href={SOCIAL_LINKS.email} className="hover:text-foreground">{SOCIAL_LINKS.emailRaw}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border/70 py-5 text-center font-mono text-xs text-muted-foreground">
        © {new Date().getFullYear()} {PERSON.name} · {PERSON.company}. All rights reserved.
      </div>
    </footer>
  );
}
