import Link from "next/link";
import {
  ArrowUpRight,
  AtSign,
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Twitter,
} from "lucide-react";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";
import BrandMark from "@/components/BrandMark";
import ScrollReveal from "@/components/ScrollReveal";
import Tilt3DCard from "@/components/Tilt3DCard";

const EXPLORE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Md Shahed" },
  { href: "/projects", label: "Projects & Case Studies" },
  { href: "/services", label: "Services & Pricing" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

const CAPABILITY_LINKS = [
  { href: "/services#custom-web-apps", label: "Custom Web Apps & SaaS" },
  { href: "/services#ecommerce", label: "E-Commerce & Gateways" },
  { href: "/services#business-websites", label: "WordPress & Corporate Sites" },
  { href: "/services#backend-apis", label: "Backend APIs & Databases" },
  { href: "/services#ui-ux", label: "UI/UX & Responsive Frontend" },
  { href: "/services#seo-support", label: "Speed, Technical SEO & Support" },
];

const SOCIAL_BADGES = [
  { label: "Facebook", href: SOCIAL_LINKS.facebook, icon: Facebook },
  { label: "LinkedIn", href: SOCIAL_LINKS.linkedin, icon: Linkedin },
  { label: "GitHub shahed-me", href: SOCIAL_LINKS.githubWork, icon: Github },
  { label: "GitHub shahed-io", href: SOCIAL_LINKS.github, icon: Github },
  { label: "X / Twitter", href: SOCIAL_LINKS.x, icon: Twitter },
  { label: "Instagram", href: SOCIAL_LINKS.instagram, icon: Instagram },
  { label: "Threads", href: SOCIAL_LINKS.threads, icon: AtSign },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-glow" aria-hidden="true" />
      <div className="page-shell relative z-10 pt-16 pb-10 sm:pt-20">
        <ScrollReveal>
          <Tilt3DCard maxTilt={4} className="rounded-[28px]">
            <div className="footer-cta">
              <div className="footer-cta-sheen" aria-hidden="true" />
              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl space-y-2">
                  <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                    Ready to Build Something Great?
                  </p>
                  <h2 className="font-heading text-[clamp(1.45rem,3.8vw,1.875rem)] font-bold tracking-tight text-white">
                    Turn your idea into a{" "}
                    <span className="font-serif italic font-normal text-violet-300">
                      high-performing
                    </span>{" "}
                    <span className="text-emerald-300">web product.</span>
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-300">
                    Custom web apps, e-commerce stores, WordPress/corporate sites, backend APIs &amp;
                    technical SEO — engineered directly with {PERSON.name}.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link href="/contact" className="footer-cta-primary">
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={SOCIAL_LINKS.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="footer-cta-secondary"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp Chat
                  </a>
                </div>
              </div>
            </div>
          </Tilt3DCard>
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,0.95fr)_minmax(0,1.2fr)_minmax(0,1.05fr)]">
          <Tilt3DCard maxTilt={5} className="rounded-[22px] sm:col-span-2 xl:col-span-1">
            <div className="footer-panel h-full">
              <div className="flex items-center gap-3">
                <BrandMark />
                <div className="min-w-0">
                  <p className="font-heading text-lg font-bold tracking-tight text-white">
                    <Link href="/" className="hover:text-blue-300 transition-colors">
                      {PERSON.name}
                    </Link>
                    <span className="text-blue-400">.</span>
                  </p>
                  <p className="mt-1 text-[12px] font-medium text-emerald-300">
                    {PERSON.company} · Est. {PERSON.foundedYear} · {PERSON.followers} Followers
                  </p>
                </div>
              </div>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
                <span className="font-semibold text-white">{PERSON.role}</span>. Building fast,
                maintainable, and conversion-focused web experiences from {PERSON.location}.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {SOCIAL_BADGES.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="footer-social"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </Tilt3DCard>

          <Tilt3DCard maxTilt={5} className="rounded-[22px]">
            <nav className="footer-panel h-full" aria-label="Footer explore">
              <p className="footer-panel-title">Explore</p>
              <ul className="mt-4 space-y-1.5">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="footer-nav-link group">
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Tilt3DCard>

          <Tilt3DCard maxTilt={5} className="rounded-[22px]">
            <nav className="footer-panel h-full" aria-label="Footer capabilities">
              <p className="footer-panel-title">Capabilities</p>
              <ul className="mt-4 space-y-1.5">
                {CAPABILITY_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="footer-nav-link group">
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Tilt3DCard>

          <Tilt3DCard maxTilt={5} className="rounded-[22px] sm:col-span-2 xl:col-span-1">
            <div className="footer-panel h-full">
              <p className="footer-panel-title">Direct Contact</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a href={SOCIAL_LINKS.email} className="footer-contact-link">
                    <span className="footer-contact-icon text-blue-300">
                      <Mail className="h-3.5 w-3.5" />
                    </span>
                    <span className="min-w-0 break-all font-medium text-slate-100">
                      {SOCIAL_LINKS.emailRaw}
                    </span>
                  </a>
                </li>
                <li>
                  <a href={SOCIAL_LINKS.phone} className="footer-contact-link">
                    <span className="footer-contact-icon text-emerald-300">
                      <Phone className="h-3.5 w-3.5" />
                    </span>
                    <span className="font-medium text-slate-100">{SOCIAL_LINKS.phoneDisplay}</span>
                  </a>
                </li>
                <li className="footer-contact-link">
                  <span className="footer-contact-icon text-amber-300">
                    <MapPin className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-slate-300">{PERSON.location}</span>
                </li>
              </ul>
            </div>
          </Tilt3DCard>
        </div>

        <div className="footer-legal">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-white">{PERSON.name}</span> ·{" "}
            <span className="font-semibold text-blue-300">{PERSON.company}</span>. All rights
            reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <span>
              <span className="font-medium text-amber-300">{PERSON.tagline}</span> · {PERSON.languages}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
