import Link from "next/link";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50/80 mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2 space-y-3.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-800 font-medium">
              {PERSON.location} · {PERSON.languages}
            </span>
          </div>
          <h3 className="font-heading text-2xl font-bold tracking-tight text-slate-900">
            {PERSON.name}
            <span className="text-blue-600">.</span>
          </h3>
          <p className="max-w-md text-sm leading-relaxed text-slate-600">
            <span className="font-semibold text-slate-800">{PERSON.role}</span>. Custom Web
            Applications, E-Commerce Stores, WordPress, Corporate Websites, Backend APIs &amp;
            Technical SEO.
          </p>
          <p className="font-mono text-xs text-amber-700 font-medium">
            {PERSON.tagline}
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-700">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-slate-600">
            <li><Link href="/about" className="hover:text-blue-600 transition-colors">About &amp; Story</Link></li>
            <li><Link href="/projects" className="hover:text-blue-600 transition-colors">Selected Work</Link></li>
            <li><Link href="/services" className="hover:text-blue-600 transition-colors">Services &amp; Packages</Link></li>
            <li><Link href="/blog" className="hover:text-blue-600 transition-colors">Journal</Link></li>
            <li><Link href="/dashboard" className="hover:text-emerald-700 transition-colors">Client &amp; CEO Portal</Link></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h4 className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-700">
            Verified Profiles
          </h4>
          <ul className="space-y-2.5 text-slate-600">
            <li><a href={SOCIAL_LINKS.facebook} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">Facebook (@shahed.io)</a></li>
            <li><a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">LinkedIn (info-shahedit)</a></li>
            <li><a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">GitHub (shahed-io)</a></li>
            <li><a href={SOCIAL_LINKS.x} target="_blank" rel="noreferrer" className="hover:text-slate-900 transition-colors">X (@Info_Shahed)</a></li>
            <li><a href={SOCIAL_LINKS.instagram} target="_blank" rel="noreferrer" className="hover:text-rose-600 transition-colors">Instagram (@shahed.com.bd)</a></li>
            <li><a href={SOCIAL_LINKS.email} className="font-medium text-blue-700 hover:underline">{SOCIAL_LINKS.emailRaw}</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200/80 bg-white py-5 text-center font-mono text-xs text-slate-500">
        © {new Date().getFullYear()} <span className="font-semibold text-slate-800">{PERSON.name}</span> ·{" "}
        <span className="text-blue-700">{PERSON.company}</span>. All rights reserved.
      </div>
    </footer>
  );
}
