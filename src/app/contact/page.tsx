import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { PERSON, SITE_ORIGIN, SOCIAL_LINKS } from "@/lib/identity";
import { getWebPageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Md Shahed | Senior Web Developer in Bangladesh",
  },
  description:
    "Contact & Email Md Shahed (ceo@shahed.com.bd, +880 1823-378888) — CEO & Founder of Shahed IT and Senior Web Developer in Rajshahi, Bangladesh for web apps, e-commerce & SEO.",
  alternates: pageAlternates("/contact"),
  openGraph: {
    title: "Contact Md Shahed | Senior Web Developer in Bangladesh",
    description:
      "Email ceo@shahed.com.bd or WhatsApp +880 1823-378888 — Contact Md Shahed, CEO & Founder of Shahed IT and Senior Web Developer in Bangladesh.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Md Shahed | Senior Web Developer in Bangladesh",
    description:
      "Email ceo@shahed.com.bd or WhatsApp +880 1823-378888 — Contact Md Shahed, CEO & Founder of Shahed IT and Senior Web Developer in Bangladesh.",
  },
};

export default function ContactPage() {
  return (
    <div className="page-shell py-16 space-y-10">
      <JsonLd
        data={getWebPageJsonLd({
          type: "ContactPage",
          url: `${SITE_ORIGIN}/contact`,
          name: "Contact Md Shahed | Senior Web Developer in Bangladesh",
          description:
            "Contact and email Md Shahed (ceo@shahed.com.bd) — CEO & Founder of Shahed IT and Senior Web Developer in Bangladesh.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <ScrollReveal>
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          Direct Inquiry
        </span>
        <h1 className="mt-2 font-heading text-[clamp(1.75rem,4.8vw,2.5rem)] font-bold tracking-tight text-slate-900">
          <span className="text-blue-600">Start</span> a{" "}
          <span className="text-violet-600">Project</span> with{" "}
          <Link href="/" className="font-serif italic font-normal text-emerald-600 hover:underline">
            {PERSON.name}
          </Link>
          <span className="font-serif italic font-normal text-amber-600">.</span>
        </h1>
        <p className="mt-2 font-heading text-[clamp(1rem,2.8vw,1.125rem)] font-bold leading-snug">
          <span className="text-indigo-700">Senior Web Developer</span>
          <span className="text-slate-400"> · </span>
          <span className="text-emerald-700">CEO &amp; Founder of Shahed IT</span>
        </p>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600 lg:max-w-4xl">
          Tell me about your <span className="tone-blue">website</span>,{" "}
          <span className="tone-emerald">e-commerce store</span>, or{" "}
          <span className="tone-violet">custom web application</span> idea — I reply within 24 hours
          with a clear plan and estimate.{" "}
          <span lang="bn" className="font-bangla text-slate-700">
            সরাসরি ইমেইল বা WhatsApp-এও যোগাযোগ করতে পারেন।
          </span>
        </p>
      </div>
      </ScrollReveal>

      <div className="grid gap-8 lg:grid-cols-12">
        <ScrollReveal variant="left" className="lg:col-span-4">
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 h-fit">
          <h2 className="font-heading text-lg font-bold text-slate-900">
            Direct <span className="text-blue-600">Channels</span>
          </h2>
          <div className="space-y-4 font-mono text-xs">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                Email
              </span>
              <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={SOCIAL_LINKS.email}
                  className="font-semibold text-slate-900 hover:text-blue-600 break-all"
                >
                  {SOCIAL_LINKS.emailRaw}
                </a>
                <CopyEmailButton email={SOCIAL_LINKS.emailRaw} />
              </div>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                Phone &amp; WhatsApp
              </span>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <a
                  href={SOCIAL_LINKS.phone}
                  className="font-semibold text-slate-900 hover:text-blue-600"
                >
                  {SOCIAL_LINKS.phoneDisplay}
                </a>
                <a
                  href={SOCIAL_LINKS.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  WhatsApp <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                Location
              </span>
              <span className="mt-0.5 block font-semibold text-slate-900">
                {PERSON.location} (Serving Dhaka &amp; All BD)
              </span>
            </div>
            <div className="border-t border-slate-200 pt-3">
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-indigo-600 mb-2">
                Official Profiles
              </span>
              <div className="flex flex-wrap gap-2">
                <a
                  href={SOCIAL_LINKS.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:border-blue-300 hover:text-blue-700"
                >
                  Facebook <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SOCIAL_LINKS.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:border-indigo-300 hover:text-indigo-700"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SOCIAL_LINKS.githubWork}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-900"
                >
                  GitHub · shahed-me <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:border-slate-400 hover:text-slate-900"
                >
                  GitHub · shahed-io <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal variant="right" className="lg:col-span-8">
          <ContactForm />
        </ScrollReveal>
      </div>
    </div>
  );
}
