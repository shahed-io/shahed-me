import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { PERSON, SITE_ORIGIN, SOCIAL_LINKS } from "@/lib/identity";
import { getWebPageJsonLd } from "@/lib/schema";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Terms | Md Shahed",
  },
  description:
    "Terms for using shahed.com.bd and sending project inquiries to Md Shahed, Senior Web Developer in Bangladesh.",
  alternates: pageAlternates("/terms"),
};

export default function TermsPage() {
  return (
    <div className="page-shell py-16 space-y-8">
      <JsonLd
        data={getWebPageJsonLd({
          type: "WebPage",
          url: `${SITE_ORIGIN}/terms`,
          name: "Terms | Md Shahed",
          description:
            "Terms for using shahed.com.bd and sending project inquiries to Md Shahed.",
        })}
      />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />
      <div>
        <h1 className="font-heading text-[clamp(1.75rem,4.8vw,2.5rem)] font-bold tracking-tight text-slate-900">
          <span className="text-blue-600">Terms</span>
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          These terms apply to https://shahed.com.bd/, the official website of{" "}
          <span className="tone-blue">{PERSON.name}</span>,{" "}
          <span className="tone-indigo">Senior Web Developer in Bangladesh</span> and{" "}
          <span className="tone-emerald">CEO &amp; Founder of Shahed IT</span>.
        </p>
      </div>
      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          Website <span className="text-indigo-600">use</span>
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          The site presents {PERSON.name}&apos;s services, selected work, journal articles, and
          contact channels. Package prices and delivery times shown on the site are starting points
          for discussion. A project starts after scope, timeline, and price are confirmed in writing.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-slate-900">
          <span className="text-emerald-700">Inquiries</span>
        </h2>
        <p className="text-sm leading-relaxed text-slate-600">
          Sending a form, email, or WhatsApp message does not by itself create a paid contract. Reply
          time depends on the request. Contact:{" "}
          <a href={SOCIAL_LINKS.email} className="font-semibold text-blue-700 hover:underline">
            {SOCIAL_LINKS.emailRaw}
          </a>
          .
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-xl font-bold text-slate-900">Privacy</h2>
        <p className="text-sm leading-relaxed text-slate-600">
          How inquiry details are handled is described on the{" "}
          <Link href="/privacy" className="font-semibold text-blue-700 hover:underline">
            Privacy Policy
          </Link>{" "}
          page.
        </p>
      </section>
    </div>
  );
}
