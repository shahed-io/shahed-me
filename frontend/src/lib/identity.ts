/** Canonical identity merged from shahed.com.bd & facebook.com/shahed.io */
export const SITE_ORIGIN = "https://shahed.com.bd";

export const PERSON = {
  name: "Md Shahed",
  tagline: "Learning. Building. Growing.",
  role: "CEO & Founder of Shahed IT · Senior Full-Stack Web Developer",
  company: "Shahed IT",
  foundedYear: 2019,
  followers: "4.6K+",
  location: "Rajshahi, Bangladesh",
  languages: "English & বাংলা",
  education: "Chapainawabganj Govt. Polytechnic Institute (CNPI) — Computer Science & Engineering (CSE)",
  bioShort:
    "Bangladeshi entrepreneur and Senior Full-Stack Web Developer from Rajshahi. Leading Shahed IT since 2019 — delivering every kind of web development: custom web apps, SaaS platforms, e-commerce stores, WordPress/corporate sites, backend APIs, and technical SEO.",
  humanStory:
    "Outside of coding, product strategy, and leading client builds, I stay grounded in the heritage, rivers, and quiet landscapes of North Bengal — from Bogura and Rangpur to the tea gardens of Tetulia, Panchagarh — often documenting the journey through photography.",
};

export const SOCIAL_LINKS = {
  website: "https://shahed.com.bd",
  email: "mailto:ceo@shahed.com.bd",
  emailRaw: "ceo@shahed.com.bd",
  phone: "tel:+8801823378888",
  phoneDisplay: "+880 1823-378888",
  whatsapp: "https://wa.me/8801823378888",
  facebook: "https://www.facebook.com/shahed.io",
  linkedin: "https://linkedin.com/in/info-shahedit",
  x: "https://x.com/Info_Shahed",
  instagram: "https://www.instagram.com/shahed.com.bd",
  threads: "https://www.threads.com/@shahed.com.bd",
  github: "https://github.com/shahed-io",
};

export const FALLBACK_PROJECTS = [
  {
    id: "proj-1",
    slug: "shahed-it-agency-platform",
    title: "Shahed IT — Digital Agency & Client Operations",
    client_or_ventures: "Shahed IT (Founder)",
    year: "2019 – Present",
    role: "CEO, Founder & Lead Developer",
    summary:
      "Founded and scaled Shahed IT from Rajshahi, delivering custom web applications, e-commerce stores, WordPress/CMS platforms, and brand systems for 100+ clients across Bangladesh and abroad.",
    impact_metric: "100+ production deliveries · 7+ years active",
    tech_stack: ["Full-Stack Web", "Custom Apps", "E-Commerce", "Technical SEO"],
    image_url: "/images/project-it-venture.jpg",
    live_url: "https://shahed.com.bd",
  },
  {
    id: "proj-2",
    slug: "d2c-ecommerce-engine",
    title: "Multi-Category D2C E-Commerce Platform",
    client_or_ventures: "E-Commerce Brands (BD)",
    year: "2024 – 2026",
    role: "Lead Full-Stack Developer",
    summary:
      "Built high-conversion online stores with fast mobile product browsing, streamlined checkout, local payment gateways (bKash/SSLCommerz), courier tracking, and real-time sales dashboards.",
    impact_metric: "3.2x faster checkout · +41% mobile conversion",
    tech_stack: ["Custom E-Commerce", "WooCommerce", "Payment Gateways", "Analytics"],
    image_url: "/images/project-ecommerce-brand.jpg",
    live_url: "/projects",
  },
  {
    id: "proj-3",
    slug: "growth-analytics-portal",
    title: "Business Portal & Executive Reporting Suite",
    client_or_ventures: "SMEs & SaaS Clients",
    year: "2025 – 2026",
    role: "Senior Web Developer",
    summary:
      "Engineered custom business web portals unifying customer management, order tracking, SEO intelligence, and automated financial reports in one fast interface.",
    impact_metric: "Sub-200ms response · 99.9% uptime",
    tech_stack: ["React / Next.js", "Node.js", "REST API", "Database Design"],
    image_url: "/images/project-growth-platform.jpg",
    live_url: "/dashboard",
  },
];

export const FALLBACK_PRODUCTS = [
  {
    id: "prod-1",
    slug: "custom-web-application",
    name: "Custom Web Application & SaaS Development",
    category: "Custom Web Apps",
    summary:
      "Tailor-made web applications, business portals, booking platforms, and dashboards engineered for speed, security, and long-term scale.",
    price_bdt: 65000,
    price_usd: 590,
    billing_cycle: "one_time",
    delivery_days: 21,
    features: [
      "Custom UI/UX & Responsive Frontend",
      "Secure Backend API & Authentication",
      "Scalable Database Architecture",
      "Admin Dashboard & Reporting",
      "Technical SEO & Deployment Setup",
    ],
    image_url: "/images/project-it-venture.jpg",
  },
  {
    id: "prod-2",
    slug: "ecommerce-store-development",
    name: "Complete E-Commerce Store (Custom / WooCommerce / Shopify)",
    category: "E-Commerce",
    summary:
      "High-converting online store with fast product catalog, mobile-first checkout, inventory & order management, and local/global payment gateways.",
    price_bdt: 45000,
    price_usd: 390,
    billing_cycle: "one_time",
    delivery_days: 14,
    features: [
      "Fast Mobile-First Storefront",
      "Order, Inventory & Coupon System",
      "bKash, Nagad, SSLCommerz & Stripe Ready",
      "Pixel & Conversion Tracking Setup",
      "Automated Invoices & Sales Reports",
    ],
    image_url: "/images/project-ecommerce-brand.jpg",
  },
  {
    id: "prod-3",
    slug: "business-corporate-wordpress-website",
    name: "Business, Corporate & WordPress Website + SEO",
    category: "Business Websites",
    summary:
      "Credible company website, agency showcase, portfolio, or landing page designed to convert visitors into qualified leads.",
    price_bdt: 25000,
    price_usd: 220,
    billing_cycle: "one_time",
    delivery_days: 7,
    features: [
      "Bespoke Senior-Grade Design",
      "Easy Content Management (CMS / WordPress)",
      "Core Web Vitals & Speed Optimization",
      "On-Page & Technical SEO Setup",
      "Contact Forms, WhatsApp & Analytics",
    ],
    image_url: "/images/project-growth-platform.jpg",
  },
];

export const FALLBACK_POSTS = [
  {
    id: "post-1",
    slug: "choosing-the-right-tech-stack-for-your-web-project",
    title: "How to Choose the Right Web Technology for Your Business",
    excerpt:
      "When should you build a custom full-stack web app versus WordPress, WooCommerce, or Shopify? A practical founder's guide.",
    content:
      "Not every business needs the same technology. A great developer matches the stack to the business stage, budget, and growth plan.\n\n1. Business & Corporate Sites: Fast custom static/SSR sites or cleanly engineered WordPress setups keep editing effortless.\n2. E-Commerce Stores: Shopify or WooCommerce works great for rapid launches, while custom full-stack storefronts shine when you need bespoke checkout flows, ERP integrations, or high traffic scale.\n3. SaaS & Business Portals: A decoupled frontend, clean API backend, and relational database give you complete control, security, and maintainability.\n\nAt Shahed IT, we build across the entire web spectrum so you never get forced into the wrong tool.",
    category: "Web Strategy",
    cover_image: "/images/blog-web-development.jpg",
    read_time_minutes: 5,
    published_at: "2026-12-01T10:00:00Z",
  },
  {
    id: "post-2",
    slug: "ecommerce-performance-checklist-bangladesh",
    title: "E-Commerce Performance Checklist for High-Growth Brands",
    excerpt:
      "How to cut mobile load times under 1.5s, eliminate checkout friction, and turn paid social traffic into repeat customers.",
    content:
      "Most online stores lose over half their paid traffic before the product page even finishes painting on 4G mobile networks.\n\nFocus on three fundamentals:\n- Optimize images and ship minimal JavaScript on product pages.\n- Keep checkout to one clear screen with phone-first validation and trusted local/global payment methods.\n- Track every funnel step cleanly so ad spend goes toward campaigns that actually convert.",
    category: "E-Commerce",
    cover_image: "/images/blog-ecommerce.jpg",
    read_time_minutes: 5,
    published_at: "2026-11-18T10:00:00Z",
  },
  {
    id: "post-3",
    slug: "building-a-founder-brand-from-rajshahi",
    title: "Building a Global-Standard Web Agency from Rajshahi, Bangladesh",
    excerpt:
      "Lessons from starting Shahed IT in 2019 and staying grounded in North Bengal roots while shipping modern software.",
    content:
      "You do not need to be in Silicon Valley to write disciplined software. Starting Shahed IT in 2019 while grounded in Rajshahi taught me that clients care about clarity, reliability, and measurable outcomes.\n\nBetween shipping code and leading client strategy, exploring the heritage and landscapes of North Bengal—from Bogura and Rangpur to Tetulia—keeps my perspective human and my design taste grounded.",
    category: "Entrepreneurship",
    cover_image: "/images/blog-branding.jpg",
    read_time_minutes: 4,
    published_at: "2026-11-05T10:00:00Z",
  },
];
