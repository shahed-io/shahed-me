-- ============================================================================
-- Seed Data for Shahed.com.bd (Md Shahed — CEO & Founder of Shahed IT)
-- ============================================================================

-- Seed Products / Services
INSERT INTO products (slug, name, category, summary, description, price_bdt, price_usd, billing_cycle, delivery_days, features, image_url, is_featured)
VALUES
  (
    'custom-web-application',
    'Custom Web Application & SaaS Development',
    'Custom Web Apps',
    'Tailor-made web applications, business portals, booking platforms, and dashboards engineered for speed, security, and long-term scale.',
    'Built from scratch to match your exact business workflow — covering responsive UI/UX, secure authentication, backend APIs, database modeling, and deployment.',
    65000,
    590,
    'one_time',
    21,
    '["Custom UI/UX & Responsive Frontend", "Secure Backend API & Authentication", "Scalable Database Architecture", "Admin Dashboard & Reporting", "Technical SEO & Deployment Setup"]'::jsonb,
    '/images/project-it-venture.jpg',
    TRUE
  ),
  (
    'ecommerce-store-development',
    'Complete E-Commerce Store (Custom / WooCommerce / Shopify)',
    'E-Commerce',
    'High-converting online store with fast product catalog, mobile-first checkout, inventory & order management, and local/global payment gateways.',
    'Built for Bangladeshi and global D2C brands. Sub-second product browsing, streamlined checkout, courier & payment integrations, and automated sales reporting.',
    45000,
    390,
    'one_time',
    14,
    '["Fast Mobile-First Storefront", "Order, Inventory & Coupon System", "bKash, Nagad, SSLCommerz & Stripe Ready", "Pixel & Conversion Tracking Setup", "Automated Invoices & Sales Reports"]'::jsonb,
    '/images/project-ecommerce-brand.jpg',
    TRUE
  ),
  (
    'business-corporate-wordpress-website',
    'Business, Corporate & WordPress Website + SEO',
    'Business Websites',
    'Credible company website, agency showcase, portfolio, or landing page designed to convert visitors into qualified leads.',
    'Clean, modern web presence with easy content management, fast loading on mobile networks, on-page/technical SEO, and direct WhatsApp & form lead capture.',
    25000,
    220,
    'one_time',
    7,
    '["Bespoke Senior-Grade Design", "Easy Content Management (CMS / WordPress)", "Core Web Vitals & Speed Optimization", "On-Page & Technical SEO Setup", "Contact Forms, WhatsApp & Analytics"]'::jsonb,
    '/images/project-growth-platform.jpg',
    TRUE
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed Portfolio Projects
INSERT INTO projects (slug, title, client_or_ventures, year, role, summary, impact_metric, tech_stack, image_url, live_url, is_featured, sort_order)
VALUES
  (
    'shahed-it-agency-platform',
    'Shahed.com.bd — Personal Portfolio & Client Service Platform',
    'Shahed IT (Official Platform)',
    '2019 – Present',
    'Senior Web Developer & CEO, Shahed IT',
    'Designed and engineered the official Next.js 15, Express.js, and PostgreSQL web platform for Md Shahed and Shahed IT — unifying SSR editorial pages, technical SEO structured data, service ordering, and client inquiry workflows.',
    'Live Production · SSR + PostgreSQL + Schema.org',
    '["Next.js 15", "TypeScript", "Express.js", "PostgreSQL"]'::jsonb,
    '/images/project-it-venture.jpg',
    'https://shahed.com.bd/',
    TRUE,
    1
  ),
  (
    'd2c-ecommerce-engine',
    'Bangladeshi D2C E-Commerce Storefront & Checkout System',
    'Shahed IT Client Builds (Bangladesh)',
    '2024 – 2026',
    'Senior Web Developer',
    'Architected mobile-first e-commerce storefronts tailored for Bangladeshi 4G networks, integrating clean product catalogs, single-screen checkout validation, bKash/SSLCommerz payment gateways, courier workflows, and order tracking.',
    'bKash / SSLCommerz Checkout · Mobile-First Catalog',
    '["Custom E-Commerce", "WooCommerce", "Payment Gateways", "Technical SEO"]'::jsonb,
    '/images/project-ecommerce-brand.jpg',
    'https://shahed.com.bd/services#ecommerce',
    TRUE,
    2
  ),
  (
    'growth-analytics-portal',
    'Client Order, Inquiry & Executive Reporting Suite',
    'SME & Agency Operations',
    '2025 – 2026',
    'Senior Web Developer',
    'Built role-based business web portals combining JWT authentication, transactional PostgreSQL order tracking, inquiry ticket management, and executive summary APIs inside a single clean Node.js and React interface.',
    'JWT RBAC · Transactional SQL · REST API',
    '["React 19", "Node.js", "REST API", "PostgreSQL"]'::jsonb,
    '/images/project-growth-platform.jpg',
    'https://shahed.com.bd/services#custom-web-apps',
    TRUE,
    3
  )
ON CONFLICT (slug) DO NOTHING;

-- Seed Blog Posts
INSERT INTO blog_posts (slug, title, excerpt, content, category, cover_image, published, read_time_minutes)
VALUES
  (
    'choosing-the-right-tech-stack-for-your-web-project',
    'How to Choose the Right Web Technology for Your Business',
    'When should you build a custom Next.js web application versus WordPress, WooCommerce, or Shopify? A practical decision guide by Md Shahed.',
    'Not every business needs the same technology stack. As a Senior Web Developer working with founders and SMEs across Bangladesh, one of the most expensive mistakes I see is choosing a framework based on hype rather than operational reality.\n\n1. Business, Corporate & Editorial Websites: Custom static or SSR Next.js sites deliver fast Core Web Vitals and clean HTML semantics, while clean WordPress builds work well when marketing teams publish frequently.\n2. E-Commerce & Direct-to-Consumer Stores: WooCommerce or Shopify works well for rapid launches, while custom full-stack storefronts shine for bespoke pricing, ERP integration, or custom bKash/SSLCommerz/Stripe webhooks.\n3. SaaS Products & Client Portals: A decoupled React/Next.js frontend, Node.js/Express API, and PostgreSQL database give full control over permissions, audit trails, and reporting.\n\nসংক্ষেপে (বাংলা সারসংক্ষেপ): আপনার ব্যবসার ধরন, বাজেট এবং ভবিষ্যৎ পরিকল্পনার ওপর ভিত্তি করেই সঠিক টেকনোলজি বেছে নেওয়া উচিত।',
    'Web Strategy',
    '/images/blog-web-development.jpg',
    TRUE,
    4
  ),
  (
    'ecommerce-performance-checklist-bangladesh',
    'E-Commerce Performance Checklist for High-Growth Brands in Bangladesh',
    'Practical engineering steps to keep mobile pages fast on Bangladeshi 4G networks, simplify checkout, and eliminate wasted ad spend.',
    'Most D2C brands in Bangladesh spend heavily on Facebook and Google ads yet lose mobile visitors before the product page becomes interactive on 4G connections.\n\n1. Keep Mobile Product Pages Lightweight: Serve compressed images with explicit width and height attributes, avoid heavy redundant widgets, and server-render product HTML.\n2. Design a Friction-Free Single-Screen Checkout: Ask only for essential fields (Name, 11-digit BD Mobile, Area, Address) and support COD, bKash, Nagad, and SSLCommerz cleanly.\n3. Technical SEO & Clean Indexation: Prevent filter URLs (?sort=, ?color=) from creating duplicate pages and return 404/410 on discontinued SKUs.\n\nবাংলা টিপস: ছবি কমপ্রেস করা, অপ্রয়োজনীয় স্ক্রিপ্ট বাদ দেওয়া এবং সহজ এক-স্ক্রিনের চেকআউট রাখলে মোবাইল অর্ডার কনভার্সন বাড়ে।',
    'E-Commerce',
    '/images/blog-ecommerce.jpg',
    TRUE,
    5
  ),
  (
    'building-a-founder-brand-from-rajshahi',
    'Building a Global-Standard Web Agency from Rajshahi, Bangladesh',
    'Lessons from founding Shahed IT in 2019 in Rajshahi, serving clients across Bangladesh and abroad, and staying grounded in North Bengal.',
    'You do not need to be in a mega-city to engineer disciplined, reliable web software. Founding Shahed IT in Rajshahi in 2019 taught me three core principles: clarity beats complexity, technical SEO and clean database modeling are baseline engineering standards, and staying grounded in North Bengal—from Bogura and Rangpur to Tetulia—keeps design human.\n\nরাজশাহী থেকে যাত্রা শুরু (২০১৯ – বর্তমান): প্রযুক্তির জগতে অবস্থান নয়, কাজের মান ও বিশ্বাসযোগ্যতাই আসল পরিচয়।',
    'Entrepreneurship',
    '/images/blog-branding.jpg',
    TRUE,
    4
  )
ON CONFLICT (slug) DO NOTHING;

UPDATE blog_posts
SET content = 'You do not need to be in a mega-city to engineer disciplined, reliable web software. Founding Shahed IT in Rajshahi in 2019 taught me three core principles: clarity beats complexity, technical SEO and clean database modeling are baseline engineering standards, and staying grounded in North Bengal—from Bogura and Rangpur to Tetulia—keeps design human.\n\nরাজশাহী থেকে যাত্রা শুরু (২০১৯ – বর্তমান): প্রযুক্তির জগতে অবস্থান নয়, কাজের মান ও বিশ্বাসযোগ্যতাই আসল পরিচয়।'
WHERE slug = 'building-a-founder-brand-from-rajshahi';

-- Seed Initial Executive Reports
INSERT INTO reports (report_type, period_label, title, metrics)
VALUES
  (
    'monthly_revenue',
    '2026-Q4',
    'Q4 2026 Agency & Platform Performance',
    '{"projects_delivered": 100, "active_clients": 14, "avg_api_latency_ms": 42, "uptime_percent": 99.94, "revenue_growth_pct": 28.5}'::jsonb
  ),
  (
    'traffic_seo',
    '2026-12',
    'Organic Search & Brand Authority Snapshot',
    '{"monthly_organic_visits": 12400, "facebook_followers": 4600, "core_web_vitals_score": 98, "indexed_pages": 34}'::jsonb
  )
ON CONFLICT DO NOTHING;