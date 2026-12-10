import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  MapPin,
  ArrowUp,
  ArrowUpRight,
  ArrowRight,
  Facebook,
  Linkedin,
  Github,
  MessageCircle,
  Instagram,
  Send,
  Calendar,
  BookOpen,
  BadgeCheck,
  Terminal,
  Database,
  Server,
  Globe,
  ShoppingBag,
  Plus,
  Minus,
  Search,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "@/hooks/use-scroll-reveal";
import { GlobalSearch, useGlobalSearch } from "@/components/GlobalSearch";
import { SmartImage } from "@/components/ui/smart-image";
import { SEO } from "@/components/SEO";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SectionHeading } from "@/components/SectionHeading";
import { SystemArchitecture } from "@/components/SystemArchitecture";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  SOCIAL_LINKS,
  personJsonLd,
  profilePageJsonLd,
} from "@/lib/identity";
import profilePhoto from "/hero-portrait.jpg";
import projectGrowth from "@/assets/project-growth-platform.jpg";
import projectIt from "@/assets/project-it-venture.jpg";
import projectEcom from "@/assets/project-ecommerce-brand.jpg";
import blogWebDev from "@/assets/blog-web-development.jpg";
import blogBranding from "@/assets/blog-branding.jpg";
import blogEcom from "@/assets/blog-ecommerce.jpg";

/* ---------- Data ---------- */

const CAPABILITIES = [
  {
    icon: <Globe className="w-4 h-4 text-primary" />,
    category: "Frontend Engineering",
    summary: "Fast, accessible, SEO-ready interfaces built for real-world devices and networks.",
    items: ["Next.js (App Router, SSR/ISR)", "React 18 & TypeScript", "HTML5, CSS3 & Tailwind CSS", "Core Web Vitals & Accessibility"],
  },
  {
    icon: <Server className="w-4 h-4 text-primary" />,
    category: "Backend & API Systems",
    summary: "Clean, maintainable Express services with predictable error handling and security.",
    items: ["Node.js & Express.js", "RESTful API Architecture", "JWT / Session Auth & RBAC", "Validation, Rate Limiting & Webhooks"],
  },
  {
    icon: <Database className="w-4 h-4 text-primary" />,
    category: "Database & Data Modeling",
    summary: "Relational schemas engineered for integrity, reporting speed, and safe scaling.",
    items: ["PostgreSQL & Relational Modeling", "Users, Products, Orders & Reports", "Indexing & Query Optimization", "Migrations & Automated Backups"],
  },
  {
    icon: <ShoppingBag className="w-4 h-4 text-primary" />,
    category: "Commerce & Business Growth",
    summary: "Connecting engineering directly to revenue, search visibility, and brand trust.",
    items: ["Custom E-Commerce & WooCommerce", "bKash, SSLCommerz & Stripe", "Technical SEO & Schema.org", "Brand Systems & Conversion UX"],
  },
];

const CASE_STUDIES = [
  {
    index: "01",
    category: "Full-Stack Commerce",
    title: "Multi-Vendor E-Commerce & Order Engine",
    summary:
      "End-to-end commerce platform built on Next.js, Express.js, and PostgreSQL — engineered to handle product catalogs, cart state, local payment gateways, and real-time sales reporting.",
    architecture:
      "Next.js SSR storefront talking to a Node.js + Express REST API with transactional PostgreSQL tables for Users, Products, Orders, and Financial Reports.",
    metrics: [
      { label: "Sales Lift", value: "+280%" },
      { label: "API Latency", value: "<60ms" },
    ],
    stack: ["Next.js", "Node.js", "Express.js", "PostgreSQL"],
    img: projectEcom,
  },
  {
    index: "02",
    category: "Growth & SEO Platform",
    title: "Digital Business Growth & Content Platform",
    summary:
      "High-velocity corporate platform and content engine designed for organic search dominance, fast first paint, and structured lead capture across Bangladesh.",
    architecture:
      "Server-rendered Next.js pages with dynamic Schema.org structured data, edge-cached media, and a custom editorial workflow.",
    metrics: [
      { label: "Organic Traffic", value: "+310%" },
      { label: "Lighthouse", value: "99/100" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Technical SEO"],
    img: projectGrowth,
  },
  {
    index: "03",
    category: "Client Operations Portal",
    title: "Shahed IT Service & Client Delivery Portal",
    summary:
      "Unified operations portal for client onboarding, project milestones, support tickets, and automated reporting built for reliability and clean handoffs.",
    architecture:
      "Role-based Express.js authentication layer backed by normalized PostgreSQL schemas and structured audit logging.",
    metrics: [
      { label: "Lead Conversion", value: "+145%" },
      { label: "Uptime", value: "99.9%" },
    ],
    stack: ["React", "Node.js", "Express.js", "PostgreSQL"],
    img: projectIt,
  },
];

const JOURNEY = [
  {
    period: "2019 — Present",
    role: "CEO & Founder · Shahed IT",
    location: "Rajshahi, Bangladesh",
    desc: "Founded Shahed IT to deliver full-stack web engineering, e-commerce systems, and brand-led digital products for startups and established businesses across Bangladesh.",
  },
  {
    period: "CSE Education",
    role: "Computer Science & Engineering",
    location: "Chapainawabganj Govt. Polytechnic Institute (CNPI)",
    desc: "Built a strong foundation in Computer Science & Engineering — data structures, relational databases, software architecture, and practical systems programming.",
  },
  {
    period: "2021 — 2023",
    role: "Full-Stack & E-Commerce Scale",
    location: "Bangladesh",
    desc: "Expanded into production full-stack architectures (Next.js, Node.js, Express, PostgreSQL) and custom e-commerce storefronts with local payment integrations.",
  },
  {
    period: "2024 — 2026",
    role: "100+ Delivered Projects & Verified Presence",
    location: "shahed.com.bd",
    desc: "Crossed 100+ client deliveries spanning SaaS dashboards, corporate platforms, and online stores while growing a verified community of 4.6K+ followers.",
  },
];

const SERVICES = [
  {
    num: "01",
    title: "Full-Stack Web Applications",
    desc: "Production Next.js + Node.js + Express.js + PostgreSQL systems engineered for speed, security, and maintainability.",
  },
  {
    num: "02",
    title: "E-Commerce Platforms",
    desc: "Custom online stores and WooCommerce builds with bKash, SSLCommerz, inventory workflows, and conversion-focused checkout.",
  },
  {
    num: "03",
    title: "API & Database Architecture",
    desc: "Clean REST APIs, authentication, role-based access, and normalized PostgreSQL schemas for users, orders, and reporting.",
  },
  {
    num: "04",
    title: "UI/UX & Brand Systems",
    desc: "Human-crafted visual identities, typography systems, and responsive interfaces that build immediate customer trust.",
  },
  {
    num: "05",
    title: "Technical SEO & Performance",
    desc: "Core Web Vitals tuning, structured JSON-LD data, clean URL architecture, and crawlable rendering for Google visibility.",
  },
  {
    num: "06",
    title: "Advisory & Long-Term Support",
    desc: "Ongoing maintenance, architecture reviews, and iterative product improvements with a reliable founder-level partner.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Shahed transformed our online presence completely. His attention to architecture and understanding of business strategy turned our website into a dependable growth channel.",
    name: "Rahim Uddin",
    role: "Startup Founder",
  },
  {
    quote:
      "Working with Shahed IT was straightforward from day one. He delivered a fast e-commerce system that lifted our online sales by 40% within the first quarter.",
    name: "Sarah Ahmed",
    role: "E-Commerce Founder",
  },
  {
    quote:
      "Clear communication, clean code, and zero shortcuts. Our site loads instantly and ranks for our core terms — easily the most reliable developer we've partnered with.",
    name: "Kamal Hossain",
    role: "Marketing Director",
  },
];

const FEATURED_ARTICLES = [
  {
    title: "Architecting High-Converting Business Websites with Next.js",
    category: "Engineering",
    date: "Dec 15, 2024",
    readTime: "5 min read",
    excerpt: "Practical principles for building fast, search-ready websites that convert visitors into qualified leads.",
    img: blogWebDev,
  },
  {
    title: "Why Clear Brand Positioning Beats Generic Templates",
    category: "Brand Strategy",
    date: "Nov 28, 2024",
    readTime: "4 min read",
    excerpt: "How deliberate typography, structure, and messaging separate credible businesses from forgettable sites.",
    img: blogBranding,
  },
  {
    title: "Scaling E-Commerce Systems in Bangladesh with PostgreSQL",
    category: "E-Commerce",
    date: "Oct 10, 2024",
    readTime: "6 min read",
    excerpt: "Designing reliable order, inventory, and reporting pipelines for growing online stores.",
    img: blogEcom,
  },
];

const FAQ_ITEMS = [
  {
    q: "Who is Md Shahed?",
    a: "Md Shahed is a Bangladeshi entrepreneur and Senior Full-Stack Web Developer based in Rajshahi, Bangladesh. He is the CEO & Founder of Shahed IT (established in 2019) and studied Computer Science & Engineering at Chapainawabganj Govt. Polytechnic Institute (CNPI). His official website is shahed.com.bd.",
  },
  {
    q: "What technology stack do you build with?",
    a: "My primary production stack is Next.js (TypeScript, React, Tailwind CSS) on the frontend, Node.js + Express.js for authentication, APIs, and business logic, and PostgreSQL for relational data (users, products, orders, and reports). I also deliver WordPress/WooCommerce solutions when a CMS fits the business better.",
  },
  {
    q: "How long does a typical project take?",
    a: "A focused business website usually takes 2–3 weeks. Full-stack web applications or custom e-commerce platforms typically take 4–6 weeks depending on integrations and reporting scope. Every engagement starts with a clear milestone schedule.",
  },
  {
    q: "Do you work with clients outside Rajshahi or internationally?",
    a: "Yes. While based in Rajshahi, I work with founders and teams across Dhaka, all of Bangladesh, and internationally through structured remote sprints and regular progress demos.",
  },
  {
    q: "Do you provide post-launch support and maintenance?",
    a: "Yes. Software needs ongoing care — I offer maintenance, performance monitoring, database backups, and iterative feature development after launch.",
  },
];

/* ---------- Components ---------- */

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className="fixed bottom-6 left-6 z-40 h-10 w-10 rounded-md border border-border bg-card/95 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/30 shadow-elevated transition-colors"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

/* ---------- Page ---------- */

const Index = () => {
  const { open, setOpen } = useGlobalSearch();
  const { toast } = useToast();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();
    if (!name || !email || !message) {
      toast({
        title: "Missing details",
        description: "Please enter your name, email, and project message.",
        variant: "destructive",
      });
      return;
    }
    setSending(true);
    const { error } = await supabase.from("support_tickets").insert({
      name,
      email,
      subject: "Home page project inquiry",
      message,
      priority: "normal",
      status: "open",
    });
    setSending(false);
    if (error) {
      toast({
        title: "Could not send message",
        description: "Please try again or email ceo@shahed.com.bd directly.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Message received",
        description: "Thanks for reaching out — I'll respond shortly.",
      });
      setForm({ name: "", email: "", message: "" });
    }
  };

  const jsonLd = [
    personJsonLd,
    profilePageJsonLd,
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://shahed.com.bd/#website",
      name: "Md Shahed | Official Website",
      alternateName: ["MD Shahed", "Shahed IT", "shahed.com.bd"],
      url: "https://shahed.com.bd/",
      about: { "@id": "https://shahed.com.bd/#person" },
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEO
        title={HOME_TITLE}
        description={HOME_DESCRIPTION}
        canonical="https://shahed.com.bd/"
        image="https://shahed.com.bd/og-image.jpg"
        imageAlt="Md Shahed — CEO & Founder of Shahed IT, Senior Full-Stack Web Developer from Rajshahi, Bangladesh"
        type="profile"
        keywords="Md Shahed, MD Shahed, Shahed IT, Md Shahed Rajshahi, Next.js developer Bangladesh, Node.js Express PostgreSQL developer, shahed.com.bd"
        author="Md Shahed"
        jsonLd={jsonLd}
      />

      <Navbar onOpenSearch={() => setOpen(true)} />

      <main>
        {/* ==================== HERO ==================== */}
        <section className="pt-28 pb-20 lg:pt-36 lg:pb-28 border-b border-border">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              {/* Left Column — Editorial Copy */}
              <div className="lg:col-span-7 space-y-7">
                <div className="inline-flex flex-wrap items-center gap-3 text-xs font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card text-foreground">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inset-0 rounded-full bg-secondary animate-ping opacity-50" />
                      <span className="relative rounded-full h-2 w-2 bg-secondary" />
                    </span>
                    Available for projects
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    Rajshahi, Bangladesh
                  </span>
                </div>

                <div className="space-y-4">
                  <h1 className="font-heading text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.08] text-foreground">
                    Full-stack web systems built for{" "}
                    <span className="font-editorial text-primary font-normal">real business growth.</span>
                  </h1>
                  <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl" data-speakable>
                    I'm <strong className="text-foreground font-semibold">Md Shahed</strong> — CEO &amp; Founder of{" "}
                    <strong className="text-foreground font-semibold">Shahed IT</strong> (est. 2019) and a Senior Full-Stack
                    Web Developer. I architect production applications with{" "}
                    <span className="text-foreground">Next.js, Node.js, Express.js, and PostgreSQL</span> — grounded in
                    Computer Science fundamentals and business clarity.
                  </p>
                </div>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                  >
                    Start a Conversation
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href="#architecture"
                    className="inline-flex items-center gap-2 h-11 px-5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:border-foreground/30 transition-colors"
                  >
                    View Architecture
                  </a>
                  <button
                    onClick={() => setOpen(true)}
                    className="inline-flex items-center gap-2 h-11 px-4 rounded-md border border-border/70 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-colors"
                    aria-label="Open quick search"
                  >
                    <Search className="w-3.5 h-3.5" />
                    <span>Quick Find</span>
                    <kbd className="px-1.5 py-0.5 rounded bg-muted text-[10px]">Ctrl K</kbd>
                  </button>
                </div>

                {/* Key Metrics Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-border">
                  {[
                    { value: "2019", label: "Founded Shahed IT" },
                    { value: "100+", label: "Projects Delivered" },
                    { value: "4.6K+", label: "Verified Followers" },
                    { value: "7+ yrs", label: "Engineering Craft" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <div className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                        {stat.value}
                      </div>
                      <div className="font-mono text-[11px] text-muted-foreground mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column — Editorial Portrait Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-card overflow-hidden shadow-elevated max-w-md mx-auto lg:ml-auto">
                  <div className="aspect-[4/4.3] overflow-hidden bg-muted relative">
                    <SmartImage
                      src={profilePhoto}
                      alt="Md Shahed — CEO & Founder of Shahed IT, Rajshahi, Bangladesh"
                      width={480}
                      height={516}
                      fetchPriority="high"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                      fallbackMessage="Portrait unavailable"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-card via-card/60 to-transparent" />
                  </div>
                  <div className="p-5 space-y-3 border-t border-border">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-heading text-base font-semibold text-foreground">
                            Md Shahed
                          </span>
                          <BadgeCheck
                            className="w-4 h-4 text-sky-400 shrink-0"
                            aria-label="Verified Entrepreneur"
                          />
                        </div>
                        <p className="text-xs text-muted-foreground">
                          CEO &amp; Founder · Shahed IT
                        </p>
                      </div>
                      <a
                        href={SOCIAL_LINKS.facebook}
                        target="_blank"
                        rel="me noopener noreferrer"
                        className="font-mono text-[11px] px-2.5 py-1 rounded border border-border bg-background text-muted-foreground hover:text-foreground transition-colors"
                      >
                        fb/shahed.io
                      </a>
                    </div>
                    <div className="pt-3 border-t border-border flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                      <span>Learning. Building. Growing.</span>
                      <span className="text-primary">EN · বাংলা</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== 01. SYSTEM ARCHITECTURE ==================== */}
        <section id="architecture" className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <SectionHeading
                index="01"
                eyebrow="System Architecture"
                title="How I engineer"
                accent="production systems."
                subtitle="A clean three-tier architecture built for predictability, security, and long-term scale — from server-rendered Next.js interfaces down to normalized PostgreSQL schemas."
              />
              <SystemArchitecture />
            </Reveal>
          </div>
        </section>

        {/* ==================== 02. ABOUT & STORY ==================== */}
        <section id="about" className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <SectionHeading
                index="02"
                eyebrow="About Md Shahed"
                title="Engineering discipline meets"
                accent="entrepreneurial execution."
              />
              <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                <div className="lg:col-span-7 space-y-5 text-base text-muted-foreground leading-relaxed">
                  <p data-speakable>
                    My journey started with a deep curiosity for Computer Science &amp; Engineering during my studies
                    at <span className="text-foreground font-medium">Chapainawabganj Govt. Polytechnic Institute (CNPI)</span>.
                    In <span className="text-foreground font-medium">2019</span>, I founded{" "}
                    <span className="text-foreground font-medium">Shahed IT</span> in Rajshahi with a simple conviction:
                    businesses in Bangladesh deserve web software engineered with the same rigor, speed, and clarity as
                    global products.
                  </p>
                  <p>
                    Over the last seven years, I've worked directly with founders, startups, and growing SMEs — moving
                    far beyond surface-level templates to design complete digital systems: Next.js storefronts, Node.js
                    &amp; Express APIs, PostgreSQL data models, local payment integrations, and technical SEO foundations.
                  </p>
                  <p>
                    Outside of engineering and business strategy, I spend time traveling across northern Bangladesh —
                    from the heritage sites of Bogura to the tea gardens and hills of Rangpur and Tetulia — documenting
                    history, architecture, and nature through photography. That same appreciation for craft, proportion,
                    and storytelling carries directly into how I design software.
                  </p>

                  <div className="pt-3 flex flex-wrap gap-3">
                    <Link
                      to="/md-shahed"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
                    >
                      Read Official Founder Profile <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <span className="text-border">·</span>
                    <Link
                      to="/timeline"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Explore Personal Timeline <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                {/* Technical Profile Ledger */}
                <div className="lg:col-span-5 rounded-xl border border-border bg-card divide-y divide-border text-sm">
                  {[
                    { label: "Full Name", value: "Md Shahed" },
                    { label: "Current Role", value: "CEO & Founder, Shahed IT (2019–Present)" },
                    { label: "Education", value: "Chapainawabganj Govt. Polytechnic Institute (CNPI)" },
                    { label: "Location", value: "Rajshahi, Bangladesh" },
                    { label: "Primary Stack", value: "Next.js · Node.js · Express.js · PostgreSQL" },
                    { label: "Languages", value: "English & Bangla" },
                    { label: "Ethos", value: "Learning. Building. Growing." },
                  ].map((row) => (
                    <div key={row.label} className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
                        {row.label}
                      </span>
                      <span className="text-foreground font-medium sm:text-right">{row.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 03. CAPABILITIES & STACK ==================== */}
        <section id="skills" className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <SectionHeading
                index="03"
                eyebrow="Capabilities"
                title="Core engineering"
                accent="disciplines."
                subtitle="No arbitrary skill percentages — just the production tools, patterns, and systems I ship with every day."
              />
              <div className="grid md:grid-cols-2 gap-6">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.category}
                    className="rounded-xl border border-border bg-card p-6 sm:p-7 hover:border-foreground/20 transition-colors"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="h-9 w-9 rounded-md border border-border bg-background flex items-center justify-center">
                        {cap.icon}
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {cap.category}
                      </h3>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                      {cap.summary}
                    </p>
                    <ul className="grid sm:grid-cols-2 gap-2.5 pt-4 border-t border-border">
                      {cap.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-foreground/90">
                          <Terminal className="w-3.5 h-3.5 text-primary shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 04. SELECTED WORK ==================== */}
        <section id="projects" className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
                <SectionHeading
                  index="04"
                  eyebrow="Selected Work"
                  title="Featured"
                  accent="case studies."
                  subtitle="Systems designed for measurable business outcomes — fast load times, reliable data layers, and clean user journeys."
                />
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-2 shrink-0"
                >
                  All Case Studies <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-8">
                {CASE_STUDIES.map((study) => (
                  <article
                    key={study.index}
                    className="group rounded-xl border border-border bg-card overflow-hidden hover:border-foreground/20 transition-colors"
                  >
                    <div className="grid lg:grid-cols-12">
                      <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
                            <span className="text-primary">{study.index}</span>
                            <span>/</span>
                            <span className="uppercase tracking-wider">{study.category}</span>
                          </div>
                          <h3 className="font-heading text-2xl sm:text-3xl font-semibold text-foreground">
                            {study.title}
                          </h3>
                          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                            {study.summary}
                          </p>
                          <div className="rounded-lg border border-border bg-background/70 p-4">
                            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-1">
                              Architecture Note
                            </p>
                            <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed">
                              {study.architecture}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-5 pt-2">
                          <div className="grid grid-cols-2 gap-4 max-w-sm">
                            {study.metrics.map((m) => (
                              <div key={m.label} className="border-l-2 border-primary pl-3.5">
                                <div className="font-heading text-xl sm:text-2xl font-bold text-foreground">
                                  {m.value}
                                </div>
                                <div className="font-mono text-[11px] text-muted-foreground uppercase">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {study.stack.map((tech) => (
                              <span
                                key={tech}
                                className="font-mono text-[11px] px-2.5 py-1 rounded border border-border bg-background text-muted-foreground"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-5 min-h-[260px] lg:min-h-full relative overflow-hidden border-t lg:border-t-0 lg:border-l border-border bg-muted">
                        <SmartImage
                          src={study.img}
                          alt={study.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                          fallbackMessage="Preview unavailable"
                        />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 05. EXPERIENCE & MILESTONES ==================== */}
        <section id="experience" className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <SectionHeading
                index="05"
                eyebrow="Experience & Education"
                title="Track record"
                accent="since 2019."
              />
              <div className="divide-y divide-border border-y border-border">
                {JOURNEY.map((item) => (
                  <div
                    key={item.role}
                    className="py-7 grid md:grid-cols-12 gap-4 md:gap-8 items-start"
                  >
                    <div className="md:col-span-3 font-mono text-xs text-primary uppercase tracking-wider pt-1">
                      {item.period}
                    </div>
                    <div className="md:col-span-4">
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {item.role}
                      </h3>
                      <p className="text-xs font-mono text-muted-foreground mt-1">
                        {item.location}
                      </p>
                    </div>
                    <div className="md:col-span-5 text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 06. SERVICES ==================== */}
        <section id="services" className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <SectionHeading
                index="06"
                eyebrow="Services"
                title="How we can"
                accent="work together."
                subtitle="Focused engagements for founders, SMEs, and teams who value clean engineering and dependable delivery."
              />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {SERVICES.map((service) => (
                  <div
                    key={service.num}
                    className="rounded-xl border border-border bg-card p-6 flex flex-col justify-between hover:border-foreground/20 transition-colors"
                  >
                    <div>
                      <span className="font-mono text-xs text-primary">{service.num}</span>
                      <h3 className="font-heading text-lg font-semibold text-foreground mt-3 mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {service.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 07. TESTIMONIALS ==================== */}
        <section className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <SectionHeading
                index="07"
                eyebrow="Client Perspectives"
                title="Words from"
                accent="partners."
              />
              <div className="grid md:grid-cols-3 gap-6">
                {TESTIMONIALS.map((t) => (
                  <blockquote
                    key={t.name}
                    className="rounded-xl border border-border bg-card p-6 sm:p-7 flex flex-col justify-between space-y-6"
                  >
                    <p className="text-sm sm:text-[15px] text-foreground/90 leading-relaxed">
                      “{t.quote}”
                    </p>
                    <footer className="pt-4 border-t border-border">
                      <div className="font-heading text-sm font-semibold text-foreground">
                        {t.name}
                      </div>
                      <div className="font-mono text-xs text-muted-foreground mt-0.5">
                        {t.role}
                      </div>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 08. WRITING / BLOG ==================== */}
        <section id="blog" className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
                <SectionHeading
                  index="08"
                  eyebrow="Writing"
                  title="Notes on engineering"
                  accent="& growth."
                />
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-2 shrink-0"
                >
                  Browse All Articles <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {FEATURED_ARTICLES.map((post) => (
                  <Link
                    key={post.title}
                    to="/blog"
                    className="group rounded-xl border border-border bg-card overflow-hidden hover:border-foreground/25 transition-colors flex flex-col"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted border-b border-border">
                      <SmartImage
                        src={post.img}
                        alt={post.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        fallbackMessage="Cover unavailable"
                      />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 font-mono text-[11px] text-muted-foreground mb-3">
                        <span className="text-primary uppercase">{post.category}</span>
                        <span>·</span>
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="w-3 h-3" /> {post.readTime}
                        </span>
                      </div>
                      <h3 className="font-heading text-base sm:text-lg font-semibold text-foreground group-hover:text-primary transition-colors mb-2 leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground pt-3 border-t border-border">
                        <Calendar className="w-3 h-3" /> {post.date}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 09. FAQ ==================== */}
        <section className="py-20 lg:py-28 border-b border-border">
          <div className="container mx-auto px-6">
            <Reveal>
              <div className="grid lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4">
                  <SectionHeading
                    index="09"
                    eyebrow="FAQ"
                    title="Common"
                    accent="questions."
                    subtitle="Direct answers about working together, timelines, and my engineering process."
                  />
                </div>
                <div className="lg:col-span-8 divide-y divide-border border-y border-border">
                  {FAQ_ITEMS.map((item, i) => {
                    const isOpen = openFaq === i;
                    return (
                      <div key={item.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : i)}
                          className="w-full py-5 flex items-center justify-between gap-4 text-left"
                          aria-expanded={isOpen}
                        >
                          <span className="font-heading text-base font-medium text-foreground">
                            {item.q}
                          </span>
                          <span className="h-7 w-7 rounded-md border border-border bg-card flex items-center justify-center text-muted-foreground shrink-0">
                            {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                          </span>
                        </button>
                        {isOpen && (
                          <p className="pb-5 text-sm text-muted-foreground leading-relaxed pr-10">
                            {item.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ==================== 10. CONTACT ==================== */}
        <section id="contact" className="py-20 lg:py-28">
          <div className="container mx-auto px-6">
            <Reveal>
              <SectionHeading
                index="10"
                eyebrow="Contact"
                title="Let's build something"
                accent="worth shipping."
                subtitle="Have a project, product idea, or redesign in mind? Send a note directly or reach out on any verified channel below."
              />

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Working Contact Form */}
                <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 sm:p-8">
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="home-name" className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                          Name
                        </label>
                        <input
                          id="home-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full h-11 px-3.5 rounded-md bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="home-email" className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                          Email
                        </label>
                        <input
                          id="home-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full h-11 px-3.5 rounded-md bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="home-message" className="font-mono text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                        Project Details
                      </label>
                      <textarea
                        id="home-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Share your goals, timeline, and what you're looking to build…"
                        className="w-full p-3.5 rounded-md bg-background border border-border text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary transition-colors resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 disabled:opacity-60 transition-opacity w-full sm:w-auto"
                    >
                      <Send className="w-4 h-4" />
                      {sending ? "Sending…" : "Send Inquiry"}
                    </button>
                  </form>
                </div>

                {/* Direct Channels */}
                <div className="lg:col-span-5 space-y-3">
                  {[
                    { icon: <Mail className="w-4 h-4 text-primary" />, label: "Email", value: SOCIAL_LINKS.emailRaw, href: SOCIAL_LINKS.email },
                    { icon: <MessageCircle className="w-4 h-4 text-primary" />, label: "WhatsApp", value: SOCIAL_LINKS.phoneDisplay, href: SOCIAL_LINKS.whatsapp },
                    { icon: <Facebook className="w-4 h-4 text-primary" />, label: "Facebook (Verified)", value: "facebook.com/shahed.io", href: SOCIAL_LINKS.facebook },
                    { icon: <Linkedin className="w-4 h-4 text-primary" />, label: "LinkedIn", value: "linkedin.com/in/info-shahedit", href: SOCIAL_LINKS.linkedin },
                    { icon: <Instagram className="w-4 h-4 text-primary" />, label: "Instagram", value: "@shahed.com.bd", href: SOCIAL_LINKS.instagram },
                    { icon: <Github className="w-4 h-4 text-primary" />, label: "GitHub", value: "github.com/shahed-io", href: SOCIAL_LINKS.github },
                  ].map((channel) => (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={channel.href.startsWith("http") ? "_blank" : undefined}
                      rel={channel.href.startsWith("http") ? "me noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 px-5 py-3.5 rounded-lg border border-border bg-card hover:border-foreground/25 transition-colors"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="h-9 w-9 rounded-md border border-border bg-background flex items-center justify-center shrink-0">
                          {channel.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                            {channel.label}
                          </div>
                          <div className="text-sm font-medium text-foreground truncate">
                            {channel.value}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <Footer />
      <BackToTop />
      <GlobalSearch open={open} onOpenChange={setOpen} />
    </div>
  );
};

export default Index;
