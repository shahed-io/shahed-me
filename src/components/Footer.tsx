import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Github,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/identity";

export const Footer = () => {
  const columns = [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "/" },
        { label: "About Md Shahed", href: "/about" },
        { label: "Skills & Stack", href: "/skills" },
        { label: "Selected Work", href: "/projects" },
        { label: "Timeline", href: "/timeline" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Custom Web Apps & SaaS", href: "/bangladesh-web-development" },
        { label: "E-Commerce Stores", href: "/shahed-business" },
        { label: "WordPress & Corporate Sites", href: "/services" },
        { label: "Backend APIs & Databases", href: "/services" },
        { label: "Technical SEO & Growth", href: "/digital-consulting" },
      ],
    },
    {
      title: "Official Profiles",
      links: [
        { label: "Founder Profile", href: "/md-shahed" },
        { label: "Shahed Business", href: "/shahed-business" },
        { label: "Web Developer BD", href: "/md-shahed-web-developer" },
        { label: "GitHub (shahed-io)", href: SOCIAL_LINKS.github, external: true },
        { label: "Contact", href: "/contact" },
      ],
    },
  ];

  const socials = [
    { icon: <Facebook className="w-4 h-4" />, href: SOCIAL_LINKS.facebook, label: "Facebook (Verified)" },
    { icon: <Linkedin className="w-4 h-4" />, href: SOCIAL_LINKS.linkedin, label: "LinkedIn" },
    { icon: <Instagram className="w-4 h-4" />, href: SOCIAL_LINKS.instagram, label: "Instagram" },
    { icon: <Github className="w-4 h-4" />, href: SOCIAL_LINKS.github, label: "GitHub" },
    { icon: <MessageCircle className="w-4 h-4" />, href: SOCIAL_LINKS.whatsapp, label: "WhatsApp" },
  ];

  return (
    <footer className="border-t border-border bg-card/30 mt-20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Direct Contact */}
          <div className="lg:col-span-5 space-y-5">
            <Link to="/" className="inline-flex items-baseline gap-2.5">
              <span className="font-heading text-2xl font-bold tracking-tight text-foreground">
                Md Shahed<span className="text-primary">.</span>
              </span>
              <span className="font-mono text-xs text-muted-foreground">shahed.com.bd</span>
            </Link>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              CEO &amp; Founder of <span className="text-foreground font-medium">Shahed IT</span> (est. 2019).
              Full-stack web developer based in Rajshahi, Bangladesh — delivering custom web applications,
              e-commerce stores, WordPress/corporate sites, backend APIs, and technical SEO.
            </p>

            <div className="space-y-2 text-sm text-muted-foreground">
              <a
                href={SOCIAL_LINKS.email}
                className="flex items-center gap-2.5 hover:text-foreground transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-primary" />
                <span>{SOCIAL_LINKS.emailRaw}</span>
              </a>
              <a
                href={SOCIAL_LINKS.phone}
                className="flex items-center gap-2.5 hover:text-foreground transition-colors w-fit"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>{SOCIAL_LINKS.phoneDisplay}</span>
              </a>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-primary" />
                <span>Rajshahi, Bangladesh</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  title={s.label}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="h-9 w-9 rounded-md border border-border bg-card flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  {s.icon}
                </a>
              ))}
              <a
                href={SOCIAL_LINKS.x}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="X (Twitter)"
                title="X (@Info_Shahed)"
                className="h-9 px-3 rounded-md border border-border bg-card inline-flex items-center justify-center font-mono text-xs text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
              >
                𝕏
              </a>
              <a
                href={SOCIAL_LINKS.threads}
                target="_blank"
                rel="me noopener noreferrer"
                aria-label="Threads"
                title="Threads (@shahed.com.bd)"
                className="h-9 px-3 rounded-md border border-border bg-card inline-flex items-center justify-center font-mono text-xs text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
              >
                @
              </a>
            </div>
          </div>

          {/* Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title} className="space-y-3.5">
                <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
                        </a>
                      ) : (
                        <Link
                          to={link.href}
                          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Md Shahed · Shahed IT (shahed.com.bd). Crafted in Rajshahi, Bangladesh.
          </p>
          <div className="flex items-center gap-5">
            <a href="/sitemap.xml" className="hover:text-foreground transition-colors">
              Sitemap
            </a>
            <Link to="/md-shahed" className="hover:text-foreground transition-colors">
              Official Profile
            </Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
