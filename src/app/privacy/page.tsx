import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { PERSON, SITE_ORIGIN, SOCIAL_LINKS } from "@/lib/identity";
import { getWebPageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Privacy Policy | Md Shahed",
  },
  description:
    "Privacy policy for shahed.com.bd — how Md Shahed handles project inquiry details sent by email, WhatsApp, or the contact form.",
  alternates: pageAlternates("/privacy"),
};

export default function PrivacyPage() {
  return (
    <div className="page-shell py-16 space-y-8">
      <JsonLd
        data={getWebPageJsonLd({
          type: "WebPage",
          url: `${SITE_ORIGIN}/privacy`,
          name: "Privacy Policy | Md Shahed",
          description:
            "Privacy policy for shahed.com.bd — how Md Shahed handles project inquiry details.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <div>
        <h1 className="font-heading text-[clamp(1.75rem,4.8vw,2.5rem)] font-bold tracking-tight text-slate-900">
          Privacy <span className="text-blue-600">Policy</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          This page explains how <span className="tone-blue">{PERSON.name}</span>,{" "}
          <span className="tone-indigo">Senior Web Developer in Bangladesh</span> and{" "}
          <span className="tone-emerald">CEO &amp; Founder of Shahed IT</span>, handles information
          sent through https://shahed.com.bd/.
        </p>
      </div>
      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          What is <span className="text-indigo-600">collected</span>
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          The contact form and package order request can collect your name, email, phone or WhatsApp
          number, project subject, budget range, and message. Direct email or WhatsApp messages you
          send are received on those channels.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          How it is <span className="text-emerald-700">used</span>
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Inquiry details are used to reply to your project request, prepare a scope or estimate, and
          continue the conversation about web development work. They are not sold.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-slate-900">Contact</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Questions about this policy can be sent to{" "}
          <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
            {SOCIAL_LINKS.emailRaw}
          </a>{" "}
          or WhatsApp {SOCIAL_LINKS.phoneDisplay}. See also the{" "}
          <Link href="/terms" className="font-semibold text-blue-700 hover:underline">
            Terms
          </Link>{" "}
          page.
        </p>
      </section>
    </div>
  );
}
