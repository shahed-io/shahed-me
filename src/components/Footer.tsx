import Link from "next/link";
import { ArrowUpRight, Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";

const SOCIAL_BADGES = [
  { label: "Facebook", href: SOCIAL_LINKS.facebook, style: "hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700" },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, style: "hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700" },
  { label: "GitHub", href: SOCIAL_LINKS.github, style: "hover:border-slate-400 hover:bg-slate-100 hover:text-slate-900" },
  { label: "X / Twitter", href: SOCIAL_LINKS.x, style: "hover:border-slate-400 hover:bg-slate-100 hover:text-slate-900" },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, style: "hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700" },
  { label: "Threads", href: SOCIAL_LINKS.threads, style: "hover:border-violet-300 hover:bg-violet-50 hover:text-violet-700" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-gradient-to-b from-slate-50/70 to-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-10 space-y-14">
        {/* Pre-Footer CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-7 sm:p-10 shadow-xl shadow-slate-900/[0.04]">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500" />
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl space-y-2">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Ready to Build Something Great?
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Turn your idea into a{" "}
                <span className="font-serif italic font-normal text-blue-600">
                  high-performing
                </span>{" "}
                web product.
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Custom web apps, e-commerce stores, WordPress/corporate sites, backend APIs &amp;
                technical SEO — engineered directly with {PERSON.name}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 transition-all"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 px-5 py-3 text-sm font-semibold text-emerald-700 hover:bg-emerald-100/80 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Chat
              </a>
            </div>
          </div>
        </div>

        {/* Main Footer Columns */}
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-violet-600 font-mono text-xs font-bold text-white shadow-sm">
                MS
              </span>
              <div>
                <p className="font-heading text-lg font-bold tracking-tight text-slate-900">
                  <Link href="/" className="hover:text-blue-600 transition-colors">
                    {PERSON.name}
                  </Link>
                  <span className="text-blue-600">.</span>
                </p>
                <p className="font-mono text-[11px] font-medium text-emerald-700">
                  {PERSON.company} · Est. {PERSON.foundedYear} · {PERSON.followers} Followers
                </p>
              </div>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-slate-800">{PERSON.role}</span>. Building fast,
              maintainable, and conversion-focused web experiences from {PERSON.location}.
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {SOCIAL_BADGES.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-600 transition-colors ${s.style}`}
                >
                  {s.label}
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3 text-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              Explore
            </p>
            <ul className="space-y-2.5 text-slate-600">
              <li><Link href="/" className="hover:text-blue-600 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-blue-600 transition-colors">About Md Shahed</Link></li>
              <li><Link href="/projects" className="hover:text-blue-600 transition-colors">Projects &amp; Case Studies</Link></li>
              <li><Link href="/services" className="hover:text-blue-600 transition-colors">Services &amp; Pricing</Link></li>
              <li><Link href="/blog" className="hover:text-blue-600 transition-colors">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-blue-600 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-3 text-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-violet-600">
              Capabilities
            </p>
            <ul className="space-y-2.5 text-slate-600">
              <li><Link href="/services#custom-web-apps" className="hover:text-violet-700 transition-colors">Custom Web Apps &amp; SaaS</Link></li>
              <li><Link href="/services#ecommerce" className="hover:text-emerald-700 transition-colors">E-Commerce &amp; Gateways</Link></li>
              <li><Link href="/services#business-websites" className="hover:text-amber-700 transition-colors">WordPress &amp; Corporate Sites</Link></li>
              <li><Link href="/services#backend-apis" className="hover:text-blue-700 transition-colors">Backend APIs &amp; Databases</Link></li>
              <li><Link href="/services#ui-ux-seo" className="hover:text-rose-700 transition-colors">UI/UX &amp; Technical SEO</Link></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2 space-y-3 text-sm">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">
              Direct Contact
            </p>
            <ul className="space-y-3 text-xs text-slate-600">
              <li>
                <a
                  href={SOCIAL_LINKS.email}
                  className="flex items-start gap-2 hover:text-blue-600 transition-colors"
                >
                  <Mail className="h-3.5 w-3.5 mt-0.5 shrink-0 text-blue-600" />
                  <span className="font-mono font-medium text-slate-800 break-all">
                    {SOCIAL_LINKS.emailRaw}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={SOCIAL_LINKS.phone}
                  className="flex items-start gap-2 hover:text-emerald-700 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-600" />
                  <span className="font-mono font-medium text-slate-800">
                    {SOCIAL_LINKS.phoneDisplay}
                  </span>
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-amber-600" />
                <span>{PERSON.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 pt-6 font-mono text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-slate-800">{PERSON.name}</span> ·{" "}
            <span className="font-semibold text-blue-600">{PERSON.company}</span>. All rights
            reserved.
          </p>
          <p className="text-slate-500">
            <span className="text-amber-600 font-medium">{PERSON.tagline}</span> ·{" "}
            {PERSON.languages}
          </p>
        </div>
      </div>
    </footer>
  );
}
