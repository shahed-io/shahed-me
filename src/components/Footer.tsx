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
import GlowButton from "@/components/GlowButton";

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
        <div className="footer-cta">
          <div className="footer-cta-sheen" aria-hidden="true" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-2">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Ready to Build Something Great?
              </p>
              <h2 className="font-heading text-[clamp(1.45rem,3.8vw,1.875rem)] font-bold tracking-tight text-slate-900">
                Turn your idea into a{" "}
                <span className="font-serif italic font-normal text-violet-600">
                  high-performing
                </span>{" "}
                <span className="text-emerald-600">web product.</span>
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Custom web apps, e-commerce stores, WordPress/corporate sites, backend APIs &amp;
                technical SEO — engineered directly with {PERSON.name}.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <GlowButton href="/contact">Start a Project</GlowButton>
              <GlowButton
                href={SOCIAL_LINKS.whatsapp}
                tone="soft"
                icon={<MessageCircle className="h-4 w-4" />}
              >
                WhatsApp Chat
              </GlowButton>
            </div>
          </div>
        </div>

        <div className="footer-grid">
          <div className="footer-brand">
            <div className="flex items-center gap-3">
              <BrandMark />
              <div className="min-w-0">
                <p className="font-heading text-xl font-bold tracking-tight text-slate-900">
                  <Link href="/" className="hover:text-blue-700 transition-colors">
                    {PERSON.name}
                  </Link>
                </p>
                <p className="mt-1 text-[12px] font-medium text-emerald-700">
                  {PERSON.company} · Est. {PERSON.foundedYear} · {PERSON.followers} Followers
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
              <span className="font-semibold text-indigo-700">{PERSON.role}</span>. Building fast,
              maintainable, and conversion-focused web experiences from{" "}
              <span className="font-semibold text-amber-700">{PERSON.location}</span>.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_BADGES.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="footer-social btn-option"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <nav aria-label="Footer explore">
            <p className="footer-panel-title">Explore</p>
            <ul className="mt-4 space-y-1">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-nav-link btn-option">
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer capabilities">
            <p className="footer-panel-title">Capabilities</p>
            <ul className="mt-4 space-y-1">
              {CAPABILITY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="footer-nav-link btn-option">
                    {item.label}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="footer-panel-title">Direct Contact</p>
            <ul className="mt-4 space-y-2">
              <li>
                <a href={SOCIAL_LINKS.email} className="footer-contact-link">
                  <span className="footer-contact-icon text-blue-600">
                    <Mail className="h-3.5 w-3.5" />
                  </span>
                  <span className="min-w-0 break-all font-medium text-slate-800">
                    {SOCIAL_LINKS.emailRaw}
                  </span>
                </a>
              </li>
              <li>
                <a href={SOCIAL_LINKS.phone} className="footer-contact-link">
                  <span className="footer-contact-icon text-emerald-600">
                    <Phone className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium text-slate-800">{SOCIAL_LINKS.phoneDisplay}</span>
                </a>
              </li>
              <li className="footer-contact-link">
                <span className="footer-contact-icon text-amber-600">
                  <MapPin className="h-3.5 w-3.5" />
                </span>
                <span className="text-slate-600">{PERSON.location}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-legal">
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-semibold text-slate-900">{PERSON.name}</span> ·{" "}
            <span className="font-semibold text-blue-700">{PERSON.company}</span>. All rights
            reserved.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <GlowButton href="/privacy" size="sm" tone="soft" showArrow={false}>
              Privacy
            </GlowButton>
            <GlowButton href="/terms" size="sm" tone="soft" showArrow={false}>
              Terms
            </GlowButton>
            <span>
              <span className="font-medium text-amber-700">{PERSON.tagline}</span> · {PERSON.languages}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
