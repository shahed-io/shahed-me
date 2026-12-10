import ContactForm from "@/components/ContactForm";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";

export const metadata = {
  title: "Contact",
  description: "Reach Md Shahed for full-spectrum web development, e-commerce stores, and consulting.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-10 bg-white">
      <div>
        <span className="inline-flex items-center rounded-full bg-blue-50 border border-blue-200 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-700">
          Direct Inquiry
        </span>
        <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-slate-900">
          Start a Project with{" "}
          <span className="font-serif italic font-normal text-blue-600">{PERSON.name}</span>
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
          Tell me about your website, e-commerce store, or custom web application idea — I reply
          within 24 hours with a clear plan and estimate.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-5 card-elevated rounded-2xl p-6 h-fit">
          <h2 className="font-heading text-lg font-bold text-slate-900">Direct Channels</h2>
          <div className="space-y-4 font-mono text-xs">
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                Email
              </span>
              <a href={SOCIAL_LINKS.email} className="mt-0.5 inline-block text-slate-800 hover:text-blue-700 hover:underline">
                {SOCIAL_LINKS.emailRaw}
              </a>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-emerald-700">
                Phone / WhatsApp
              </span>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-0.5 inline-block text-slate-800 hover:text-emerald-700 hover:underline"
              >
                {SOCIAL_LINKS.phoneDisplay}
              </a>
            </div>
            <div>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-amber-700">
                Location
              </span>
              <span className="mt-0.5 inline-block text-slate-800">{PERSON.location}</span>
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
