import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Shield,
  Search,
  LogOut,
  LogIn,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useIsAdmin } from "@/hooks/use-is-admin";
import { SmartImage } from "@/components/ui/smart-image";

const NAV_ITEMS = [
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Services", to: "/services" },
  { label: "Timeline", to: "/timeline" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export const Navbar = ({ onOpenSearch }: { onOpenSearch: () => void }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { user, profile, signOut } = useAuth();
  const { isAdmin } = useIsAdmin();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const initials = (profile?.display_name || user?.email || "MS")
    .split(" ")
    .map((s) => s[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-background/40 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between gap-6">
          {/* Brand Wordmark */}
          <Link
            to="/"
            aria-label="Md Shahed — Home"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <span className="font-heading text-[17px] font-bold tracking-tight text-foreground">
              Md Shahed<span className="text-primary">.</span>
            </span>
            <span className="hidden sm:inline-block h-3.5 w-px bg-border" aria-hidden="true" />
            <span className="hidden sm:inline-block font-mono text-[11px] text-muted-foreground tracking-wide">
              Shahed IT
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const active =
                location.pathname === item.to ||
                (item.to !== "/" && location.pathname.startsWith(item.to));
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`px-3 py-1.5 text-[13px] font-medium rounded-md transition-colors ${
                    active
                      ? "text-foreground bg-muted/80"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/40"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={onOpenSearch}
              aria-label="Search site"
              className="hidden sm:inline-flex items-center gap-2 h-8 px-2.5 rounded-md border border-border bg-card/60 text-xs text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Search</span>
              <kbd className="font-mono text-[10px] px-1 py-0.5 rounded bg-muted text-muted-foreground">
                Ctrl K
              </kbd>
            </button>

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                {isAdmin && (
                  <Link
                    to="/ceo"
                    className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border border-primary/40 bg-primary/10 text-xs font-medium text-primary hover:bg-primary/20 transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    Admin
                  </Link>
                )}
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 h-8 pl-1.5 pr-3 rounded-md border border-border bg-card text-xs font-medium text-foreground hover:border-foreground/25 transition-colors"
                >
                  {profile?.avatar_url ? (
                    <SmartImage
                      src={profile.avatar_url}
                      alt={profile.display_name ?? "Profile"}
                      className="w-5 h-5 rounded object-cover"
                      fallbackMessage=""
                    />
                  ) : (
                    <span className="w-5 h-5 rounded bg-muted flex items-center justify-center text-[10px] font-mono font-semibold text-foreground">
                      {initials}
                    </span>
                  )}
                  <span>Dashboard</span>
                </Link>
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-md bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Hire Me
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border border-border bg-card text-foreground hover:bg-muted transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-background/98 backdrop-blur-md animate-fade-in">
          <div className="container mx-auto px-6 py-5 space-y-4">
            <button
              onClick={() => {
                setMobileOpen(false);
                onOpenSearch();
              }}
              className="w-full flex items-center gap-2.5 h-10 px-3.5 rounded-md border border-border bg-card text-sm text-muted-foreground text-left"
            >
              <Search className="w-4 h-4" />
              <span className="flex-1">Search projects, stack, articles…</span>
              <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-muted">Ctrl K</span>
            </button>

            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const active = location.pathname === item.to;
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm font-medium border transition-colors ${
                      active
                        ? "border-primary/40 bg-primary/10 text-foreground"
                        : "border-border bg-card/60 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-50" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-3 border-t border-border flex items-center gap-2.5">
              {user ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-2 h-10 rounded-md border border-border bg-card text-sm font-medium text-foreground"
                  >
                    <LayoutDashboard className="w-4 h-4" /> Dashboard
                  </Link>
                  {isAdmin && (
                    <Link
                      to="/ceo"
                      onClick={() => setMobileOpen(false)}
                      className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-md bg-primary text-primary-foreground text-sm font-semibold"
                    >
                      <Shield className="w-4 h-4" /> Admin
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setMobileOpen(false);
                      signOut();
                    }}
                    className="inline-flex items-center justify-center h-10 px-3 rounded-md border border-destructive/30 text-destructive text-sm"
                    aria-label="Sign out"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-2 h-10 rounded-md border border-border bg-card text-sm font-medium text-foreground"
                  >
                    <LogIn className="w-4 h-4" /> Sign in
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 h-10 rounded-md bg-primary text-primary-foreground text-sm font-semibold"
                  >
                    Start a Project
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
