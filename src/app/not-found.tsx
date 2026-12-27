import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Home, Search } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  description: "The requested page could not be found on shahed.com.bd.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "/404",
  },
};

export default function NotFound() {
  return (
    <div className="page-shell py-24 text-center space-y-6">
      <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3.5 py-1 font-mono text-xs font-semibold text-rose-700">
        <Search className="h-3.5 w-3.5" />
        404 · Page Not Found
      </div>

      <h1 className="font-heading text-[clamp(1.85rem,5.4vw,3rem)] font-bold tracking-tight text-slate-900">
        This <span className="text-blue-600">page</span> does{" "}
        <span className="text-violet-600">not</span>{" "}
        <span className="text-rose-600">exist.</span>
      </h1>

      <p className="mx-auto max-w-lg text-base text-slate-600 leading-relaxed">
        The URL you requested may have been moved, removed, or mistyped. Explore{" "}
        <span className="tone-blue">Md Shahed&apos;s</span> portfolio,{" "}
        <span className="tone-indigo">web development services</span>, or recent journal articles
        below.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors"
        >
          <Home className="h-4 w-4" />
          Back to Home
        </Link>
        <Link
          href="/about"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700 transition-colors"
        >
          About Md Shahed
        </Link>
        <Link
          href="/services"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700 transition-colors"
        >
          Services
        </Link>
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:border-blue-300 hover:text-blue-700 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Journal
        </Link>
      </div>
    </div>
  );
}
