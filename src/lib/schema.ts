import { PERSON, SITE_ORIGIN, SITE_TITLE, SOCIAL_LINKS } from "./identity";

export const PERSON_ID = `${SITE_ORIGIN}/#person`;
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

function buildPersonEntity() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON.name,
    alternateName: ["Md. Shahed", "MD Shahed", "Shahed", "Shahed Md", "মোঃ শাহেদ", "শাহেদ"],
    identifier: "md-shahed",
    url: SITE_ORIGIN,
    image: `${SITE_ORIGIN}/images/md-shahed-senior-web-developer-bangladesh.jpg`,
    jobTitle: "Senior Web Developer",
    description: PERSON.bioShort,
    email: SOCIAL_LINKS.emailRaw,
    telephone: "+8801823378888",
    worksFor: {
      "@type": "Organization",
      "@id": ORG_ID,
      name: PERSON.company,
      url: SITE_ORIGIN,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rajshahi",
      addressRegion: "Rajshahi",
      addressCountry: "BD",
    },
    knowsLanguage: ["en", "bn"],
    knowsAbout: [
      "Web Development",
      "Software Development",
      "Technical SEO",
      "E-Commerce Development",
      "Next.js",
      "React",
      "Node.js",
      "WordPress",
    ],
    sameAs: [
      SOCIAL_LINKS.facebook,
      SOCIAL_LINKS.githubWork,
      SOCIAL_LINKS.github,
      SOCIAL_LINKS.linkedin,
      SOCIAL_LINKS.x,
      SOCIAL_LINKS.instagram,
      SOCIAL_LINKS.threads,
    ],
  };
}

export function getGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildPersonEntity(),
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: PERSON.company,
        url: SITE_ORIGIN,
        logo: `${SITE_ORIGIN}/icon-512.png`,
        foundingDate: String(PERSON.foundedYear),
        founder: { "@id": PERSON_ID },
        areaServed: {
          "@type": "Country",
          name: "Bangladesh",
        },
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+8801823378888",
          email: SOCIAL_LINKS.emailRaw,
          contactType: "customer service",
          areaServed: "BD",
          availableLanguage: ["English", "Bengali"],
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rajshahi",
          addressRegion: "Rajshahi",
          addressCountry: "BD",
        },
        sameAs: [
          SOCIAL_LINKS.companySite,
          SOCIAL_LINKS.facebook,
          SOCIAL_LINKS.linkedin,
          SOCIAL_LINKS.githubWork,
          SOCIAL_LINKS.github,
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_ORIGIN,
        name: SITE_TITLE,
        publisher: { "@id": PERSON_ID },
        inLanguage: ["en-US", "bn-BD"],
      },
      {
        "@type": "SiteNavigationElement",
        "@id": `${SITE_ORIGIN}/#navigation`,
        name: "Primary Navigation",
        hasPart: [
          { "@type": "SiteNavigationElement", name: "Md Shahed — Home", url: SITE_ORIGIN },
          { "@type": "SiteNavigationElement", name: "About Md Shahed", url: `${SITE_ORIGIN}/about` },
          { "@type": "SiteNavigationElement", name: "Web Development Services", url: `${SITE_ORIGIN}/services` },
          { "@type": "SiteNavigationElement", name: "Projects & Case Studies", url: `${SITE_ORIGIN}/projects` },
          { "@type": "SiteNavigationElement", name: "Journal", url: `${SITE_ORIGIN}/blog` },
          { "@type": "SiteNavigationElement", name: "Contact & Email Md Shahed", url: `${SITE_ORIGIN}/contact` },
          { "@type": "SiteNavigationElement", name: "Privacy Policy", url: `${SITE_ORIGIN}/privacy` },
          { "@type": "SiteNavigationElement", name: "Terms", url: `${SITE_ORIGIN}/terms` },
        ],
      },
    ],
  };
}

export function getProfilePageJsonLd(pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pageUrl,
    dateCreated: "2019-01-01T00:00:00Z",
    dateModified: "2026-12-27T12:00:00Z",
    mainEntity: buildPersonEntity(),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function getFaqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function getServicesJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${PERSON.company} — ${PERSON.name}`,
    url: `${SITE_ORIGIN}/services`,
    image: `${SITE_ORIGIN}/images/md-shahed-senior-web-developer-bangladesh.jpg`,
    telephone: "+8801823378888",
    email: SOCIAL_LINKS.emailRaw,
    founder: { "@id": PERSON_ID },
    areaServed: {
      "@type": "Country",
      name: "Bangladesh",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Rajshahi",
      addressRegion: "Rajshahi",
      addressCountry: "BD",
    },
  };
}

export function getWebPageJsonLd(opts: {
  type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage";
  url: string;
  name: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": opts.type,
    url: opts.url,
    name: opts.name,
    description: opts.description,
    about: { "@id": PERSON_ID },
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    name: items.map((item) => item.name).join(" › "),
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${item.path}`,
    })),
  };
}
