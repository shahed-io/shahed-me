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
      <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6">
        <Link href="/" className="flex min-w-0 shrink items-center gap-2.5 group" aria-label="Md Shahed home">
          <span className="shrink-0 transition-transform duration-200 group-hover:scale-105 group-active:scale-95">
            <BrandMark showStatus />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-heading text-[16px] font-bold leading-none tracking-tight text-slate-900 transition-colors group-hover:text-blue-700">
              Md Shahed
            </span>
            <span className="brand-lockup-sub mt-1.5 flex max-w-[10.5rem] flex-wrap items-center gap-x-1.5 gap-y-0.5 leading-snug sm:max-w-none sm:flex-nowrap">
              <span className="text-blue-600">Senior Web Developer</span>
              <span className="h-[3px] w-[3px] shrink-0 rounded-full bg-slate-300" aria-hidden="true" />
              <span className="text-violet-600">Shahed IT</span>
            </span>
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
                className={`rounded-full px-3.5 py-1.5 text-[13px] transition-all duration-150 lg:px-4 ${
                  active
                    ? "bg-white text-blue-700 font-semibold shadow-sm ring-1 ring-slate-200/70"
                    : "text-slate-600 hover:text-slate-900 font-medium"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-4 py-2 text-xs font-semibold text-white shadow-sm shadow-blue-600/25 hover:from-blue-700 hover:to-indigo-700 hover:shadow-md transition-all"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-800 shadow-sm hover:bg-slate-50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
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
                  className={`flex items-center gap-3 rounded-2xl border px-3.5 py-3 transition-all duration-200 ${
                    open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"
                  } ${
                    active
                      ? "border-blue-200 bg-blue-50 text-blue-800"
                      : "border-slate-200 bg-slate-50/80 text-slate-800 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${item.tone}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-sm font-bold">{item.label}</span>
                    <span className="block text-xs text-slate-500">{item.hint}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-3 py-3 text-sm font-semibold text-white"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-3 text-sm font-semibold text-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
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
