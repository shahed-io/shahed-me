import ContactForm from "@/components/ContactForm";
import { PERSON, SOCIAL_LINKS } from "@/lib/identity";

export const metadata = {
  title: "Contact",
  description: "Reach Md Shahed for full-stack web engineering, e-commerce systems, and consulting.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-16 space-y-10">
      <div>
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          Direct Inquiry
        </span>
        <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">
          Start a Project with {PERSON.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Tell me about your website, e-commerce store, or custom web application idea — I reply
          within 24 hours with a clear plan and estimate.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-4 rounded-xl border border-border bg-card p-6 h-fit">
          <h2 className="font-heading text-lg font-semibold">Direct Channels</h2>
          <div className="space-y-3 font-mono text-xs text-muted-foreground">
            <div>
              <span className="block text-[10px] uppercase tracking-wider">Email</span>
              <a href={SOCIAL_LINKS.email} className="text-foreground hover:text-primary">
                {SOCIAL_LINKS.emailRaw}
              </a>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider">Phone / WhatsApp</span>
              <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noreferrer" className="text-foreground hover:text-primary">
                {SOCIAL_LINKS.phoneDisplay}
              </a>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-wider">Location</span>
              <span className="text-foreground">{PERSON.location}</span>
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
