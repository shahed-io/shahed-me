import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import Breadcrumbs from "@/components/Breadcrumbs";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";

export const metadata: Metadata = {
  title: "Contact Md Shahed — Hire a Web Developer in Bangladesh",
  description:
    "Contact Md Shahed (CEO, Shahed IT in Rajshahi, Bangladesh) for custom web applications, e-commerce stores, WordPress websites, and technical SEO consulting.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Md Shahed — Hire a Web Developer in Bangladesh",
    description:
      "Reach Md Shahed for custom web applications, e-commerce stores, WordPress, and technical SEO consulting.",
    url: "/contact",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Md Shahed — Hire a Web Developer in Bangladesh",
    description:
      "Reach Md Shahed for custom web applications, e-commerce stores, WordPress, and technical SEO consulting.",
  },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-10">
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <div>
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
          Direct Inquiry
        </span>
        <h1 className="mt-2 font-heading text-4xl font-bold tracking-tight text-slate-900">
          Start a Project with{" "}
          <span className="font-serif italic font-normal text-blue-600">{PERSON.name}.</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
          Tell me about your website, e-commerce store, or custom web application idea — I reply
          within 24 hours with a clear plan and estimate.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 h-fit">
          <h2 className="font-heading text-lg font-bold text-slate-900">Direct Channels</h2>
          <div className="space-y-4 font-mono text-xs">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-blue-600">
                Email
              </span>
              <a
                href={SOCIAL_LINKS.email}
                className="mt-0.5 block font-semibold text-slate-900 hover:text-blue-600"
              >
                {SOCIAL_LINKS.emailRaw}
              </a>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-600">
                Phone / WhatsApp
              </span>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-0.5 block font-semibold text-slate-900 hover:text-emerald-700"
              >
                {SOCIAL_LINKS.phoneDisplay}
              </a>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-amber-600">
                Location
              </span>
              <span className="mt-0.5 block font-semibold text-slate-900">{PERSON.location}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
