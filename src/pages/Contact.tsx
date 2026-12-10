import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { useGlobalSearch, GlobalSearch } from "@/components/GlobalSearch";
import { SOCIAL_LINKS } from "@/lib/identity";
import {
  Mail,
  ArrowUpRight,
  Facebook,
  Linkedin,
  Github,
  MessageCircle,
  Instagram,
  Send,
  Plus,
  Minus,
} from "lucide-react";

const FAQ_ITEMS = [
  {
    q: "What types of projects do you work on?",
    a: "Full-stack web applications (Next.js + Node.js + Express.js + PostgreSQL), business websites, e-commerce stores, SaaS dashboards, and complete brand/UI redesigns.",
  },
  {
    q: "How long does a typical project take?",
    a: "A focused business site takes 2–3 weeks. Full-stack applications or e-commerce systems typically take 4–6 weeks depending on integrations and reporting scope.",
  },
  {
    q: "Do you provide ongoing support after delivery?",
    a: "Yes. I provide maintenance, performance monitoring, backups, and iterative feature updates after launch.",
  },
  {
    q: "Where are you based and how do we collaborate?",
    a: "I am based in Rajshahi, Bangladesh (CEO & Founder of Shahed IT) and work remotely with clients across Dhaka, Bangladesh, and internationally.",
  },
];

const Contact = () => {
  const { open, setOpen } = useGlobalSearch();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      toast({
        title: "Missing details",
        description: "Please fill in your name, email, and message.",
        variant: "destructive",
      });
      return;
    }
    setSending(true);
    const { error } = await supabase.from("support_tickets").insert({
      name,
      email,
      subject: "Contact form message",
      message,
      priority: "normal",
      status: "open",
    });
    setSending(false);
    if (error) {
      toast({
        title: "Could not send",
        description: "Something went wrong. Please email ceo@shahed.com.bd directly.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Message sent",
        description: "Thanks for reaching out — I'll get back to you soon.",
      });
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title="Contact — Md Shahed | Shahed IT, Rajshahi, Bangladesh"
        description="Get in touch with Md Shahed (CEO & Founder of Shahed IT) for full-stack web development, Next.js, Node.js, Express.js, PostgreSQL, and e-commerce projects."
        canonical="https://shahed.com.bd/contact"
      />
      <Navbar onOpenSearch={() => setOpen(true)} />

      <main className="pt-28 pb-20 space-y-24">
        <section className="container mx-auto px-6">
          <SectionHeading
            index="CONTACT"
            eyebrow="Get in Touch"
            title="Start a"
            accent="conversation."
            subtitle="Tell me about what you're building. I respond directly to every project inquiry."
          />

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full h-11 px-3.5 rounded-md bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full h-11 px-3.5 rounded-md bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="contact-message" className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project, goals, and timeline…"
                    rows={5}
                    className="w-full p-3.5 rounded-md bg-background border border-border text-foreground text-sm placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity w-full sm:w-auto"
                >
                  <Send className="w-4 h-4" />
                  {sending ? "Sending…" : "Send Message"}
                </button>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-3">
              {[
                { icon: <Mail className="w-4 h-4 text-primary" />, label: "Email", value: SOCIAL_LINKS.emailRaw, href: SOCIAL_LINKS.email },
                { icon: <MessageCircle className="w-4 h-4 text-primary" />, label: "WhatsApp", value: SOCIAL_LINKS.phoneDisplay, href: SOCIAL_LINKS.whatsapp },
                { icon: <Facebook className="w-4 h-4 text-primary" />, label: "Facebook (Verified)", value: "facebook.com/shahed.io", href: SOCIAL_LINKS.facebook },
                { icon: <Linkedin className="w-4 h-4 text-primary" />, label: "LinkedIn", value: "linkedin.com/in/info-shahedit", href: SOCIAL_LINKS.linkedin },
                { icon: <Instagram className="w-4 h-4 text-primary" />, label: "Instagram", value: "@shahed.com.bd", href: SOCIAL_LINKS.instagram },
                { icon: <Github className="w-4 h-4 text-primary" />, label: "GitHub", value: "github.com/shahed-io", href: SOCIAL_LINKS.github },
              ].map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "me noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-4 px-5 py-3.5 rounded-lg border border-border bg-card hover:border-foreground/25 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="h-9 w-9 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                      {c.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-wider">{c.label}</p>
                      <p className="text-sm text-foreground font-medium truncate">{c.value}</p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <SectionHeading
                index="FAQ"
                eyebrow="Common Questions"
                title="Before we"
                accent="start."
              />
            </div>
            <div className="lg:col-span-8 divide-y divide-border border-y border-border">
              {FAQ_ITEMS.map((item, i) => {
                const isOpen = openIndex === i;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : i)}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="font-heading text-base font-medium text-foreground">{item.q}</span>
                      <span className="h-7 w-7 rounded-md border border-border bg-card flex items-center justify-center text-muted-foreground shrink-0">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-muted-foreground leading-relaxed pr-10">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Contact;
