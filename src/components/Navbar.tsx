"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Briefcase,
  FolderKanban,
  Home,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  UserRound,
  X,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/lib/identity";
import BrandMark from "@/components/BrandMark";
import GlowButton from "@/components/GlowButton";

const NAV_ITEMS = [
  { href: "/", label: "Home", hint: "Overview", icon: Home, tone: "text-blue-600 bg-blue-50" },
  { href: "/about", label: "About", hint: "Founder story", icon: UserRound, tone: "text-indigo-600 bg-indigo-50" },
  { href: "/projects", label: "Projects", hint: "Case studies", icon: FolderKanban, tone: "text-emerald-600 bg-emerald-50" },
  { href: "/services", label: "Services", hint: "Packages", icon: Briefcase, tone: "text-amber-700 bg-amber-50" },
  { href: "/blog", label: "Journal", hint: "Field notes", icon: BookOpen, tone: "text-violet-600 bg-violet-50" },
  { href: "/contact", label: "Contact", hint: "Start a project", icon: Mail, tone: "text-rose-600 bg-rose-50" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl supports-[backdrop-filter]:bg-white/80">
      <div className="page-shell flex h-[68px] items-center justify-between gap-3 sm:h-[72px]">
        <Link href="/" className="brand-lockup group" aria-label="Md Shahed home">
          <span className="shrink-0 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <BrandMark showStatus />
          </span>
          <span className="brand-lockup-name">
            Md Shahed
            <span className="brand-lockup-rule" aria-hidden="true" />
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-1 rounded-full border border-slate-200/90 bg-slate-100/75 p-1 shadow-inner shadow-slate-900/[0.02]"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`btn-option nav-option ${active ? "is-active" : ""}`}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <GlowButton href="/contact" size="sm">
            Start a Project
          </GlowButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="btn-glow btn-glow-solid lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full p-0"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        inert={!open}
        aria-hidden={!open}
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          open ? "max-h-[calc(100dvh-68px)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="border-t border-slate-200 bg-white px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 shadow-xl">
          <nav aria-label="Mobile Navigation" className="space-y-2">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`btn-option btn-option-row transition-all duration-200 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  } ${active ? "is-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-full ${active ? "bg-white/20 text-white" : item.tone}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-sm font-bold">{item.label}</span>
                    <span className="btn-option-hint">{item.hint}</span>
                  </span>
                  <ArrowUpRight className="btn-option-arrow" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <GlowButton
              href="/contact"
              size="sm"
              block
              onClick={() => setOpen(false)}
            >
              Start a Project
            </GlowButton>
            <GlowButton
              href={SOCIAL_LINKS.whatsapp}
              size="sm"
              block
              tone="soft"
              onClick={() => setOpen(false)}
              icon={<MessageCircle className="h-4 w-4" />}
            >
              WhatsApp
            </GlowButton>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-3 text-xs">
            <a href={SOCIAL_LINKS.email} className="inline-flex min-w-0 items-center gap-1.5 font-medium text-slate-700">
              <Mail className="h-3.5 w-3.5 shrink-0 text-blue-600" />
              <span className="truncate">{SOCIAL_LINKS.emailRaw}</span>
            </a>
            <a href={SOCIAL_LINKS.phone} className="inline-flex shrink-0 items-center gap-1.5 font-medium text-slate-700">
              <Phone className="h-3.5 w-3.5 text-emerald-600" />
              Call
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
