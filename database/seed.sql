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
    'Shahed IT — Digital Agency & Client Operations',
    'Shahed IT (Founder)',
    '2019 – Present',
    'CEO, Founder & Lead Developer',
    'Founded and scaled Shahed IT from Rajshahi, delivering custom web applications, e-commerce stores, WordPress/CMS platforms, and brand systems for 100+ clients across Bangladesh and abroad.',
    '100+ production deliveries · 7+ years active',
    '["Full-Stack Web", "Custom Apps", "E-Commerce", "Technical SEO"]'::jsonb,
    '/images/project-it-venture.jpg',
    'https://shahed.com.bd',
    TRUE,
    1
  ),
  (
    'd2c-ecommerce-engine',
    'Multi-Category D2C E-Commerce Platform',
    'E-Commerce Brands (BD)',
    '2024 – 2026',
    'Lead Full-Stack Developer',
    'Built high-conversion online stores with fast mobile product browsing, streamlined checkout, local payment gateways (bKash/SSLCommerz), courier tracking, and real-time sales dashboards.',
    '3.2x faster checkout · +41% mobile conversion',
    '["Custom E-Commerce", "WooCommerce", "Payment Gateways", "Analytics"]'::jsonb,
    '/images/project-ecommerce-brand.jpg',
    'https://shahed.com.bd/projects',
    TRUE,
    2
  ),
  (
    'growth-analytics-portal',
    'Business Portal & Executive Reporting Suite',
    'SMEs & SaaS Clients',
    '2025 – 2026',
    'Senior Web Developer',
    'Engineered custom business web portals unifying customer management, order tracking, SEO intelligence, and automated financial reports in one fast interface.',
    'Sub-200ms response · 99.9% uptime',
    '["React / Next.js", "Node.js", "REST API", "Database Design"]'::jsonb,
    '/images/project-growth-platform.jpg',
    'https://shahed.com.bd/dashboard',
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
    'When should you build a custom full-stack web app versus WordPress, WooCommerce, or Shopify? A practical founder''s guide.',
    'Not every business needs the same technology. A great developer matches the stack to the business stage, budget, and growth plan.\n\n1. Business & Corporate Sites: Fast custom static/SSR sites or cleanly engineered WordPress setups keep editing effortless.\n2. E-Commerce Stores: Shopify or WooCommerce works great for rapid launches, while custom full-stack storefronts shine when you need bespoke checkout flows, ERP integrations, or high traffic scale.\n3. SaaS & Business Portals: A decoupled frontend, clean API backend, and relational database give you complete control, security, and maintainability.\n\nAt Shahed IT, we build across the entire web spectrum so you never get forced into the wrong tool.',
    'Web Strategy',
    '/images/blog-web-development.jpg',
    TRUE,
    5
  ),
  (
    'ecommerce-performance-checklist-bangladesh',
    'E-Commerce Performance Checklist for High-Growth Brands',
    'How to cut mobile load times under 1.5s, eliminate checkout friction, and turn paid social traffic into repeat customers.',
    'Most online stores lose over half their paid traffic before the product page even finishes painting on 4G mobile networks.\n\nFocus on three fundamentals:\n- Optimize images and ship minimal JavaScript on product pages.\n- Keep checkout to one clear screen with phone-first validation and trusted local/global payment methods.\n- Track every funnel step cleanly so ad spend goes toward campaigns that actually convert.',
    'E-Commerce',
    '/images/blog-ecommerce.jpg',
    TRUE,
    5
  ),
  (
    'building-a-founder-brand-from-rajshahi',
    'Building a Global-Standard Web Agency from Rajshahi, Bangladesh',
    'Lessons from starting Shahed IT in 2019 and staying grounded in North Bengal roots while shipping modern software.',
    'You do not need to be in Silicon Valley to write disciplined software. Starting Shahed IT in 2019 while grounded in Rajshahi taught me that clients care about clarity, reliability, and measurable outcomes.\n\nBetween shipping code and leading client strategy, exploring the heritage and landscapes of North Bengal—from Bogura and Rangpur to Tetulia—keeps my perspective human and my design taste grounded.',
    'Entrepreneurship',
    '/images/blog-branding.jpg',
    TRUE,
    4
  )
ON CONFLICT (slug) DO NOTHING;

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