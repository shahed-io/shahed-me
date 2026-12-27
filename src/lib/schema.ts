import { PERSON, SITE_ORIGIN, SITE_TITLE, SOCIAL_LINKS } from "./identity";

export const PERSON_ID = `${SITE_ORIGIN}/#person`;
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

export function getGlobalJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: PERSON.name,
        alternateName: ["মোঃ শাহেদ", "MD Shahed", "Shahed"],
        url: SITE_ORIGIN,
        image: `${SITE_ORIGIN}/images/md-shahed-senior-web-developer-bangladesh.jpg`,
        jobTitle: "Senior Web Developer",
        description: PERSON.bioShort,
        email: SOCIAL_LINKS.emailRaw,
        telephone: "+8801823378888",
        worksFor: { "@id": ORG_ID },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Chapainawabganj Govt. Polytechnic Institute",
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rajshahi",
          addressRegion: "Rajshahi",
          addressCountry: "BD",
        },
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
          SOCIAL_LINKS.github,
          SOCIAL_LINKS.linkedin,
          SOCIAL_LINKS.x,
          SOCIAL_LINKS.instagram,
          SOCIAL_LINKS.threads,
        ],
      },
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: PERSON.company,
        url: SITE_ORIGIN,
        logo: `${SITE_ORIGIN}/icon-512.png`,
        foundingDate: String(PERSON.foundedYear),
        founder: { "@id": PERSON_ID },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rajshahi",
          addressRegion: "Rajshahi",
          addressCountry: "BD",
        },
        sameAs: [SOCIAL_LINKS.facebook, SOCIAL_LINKS.linkedin, SOCIAL_LINKS.github],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_ORIGIN,
        name: SITE_TITLE,
        publisher: { "@id": PERSON_ID },
        inLanguage: "en-US",
      },
    ],
  };
}

export function getProfilePageJsonLd(pageUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pageUrl,
    mainEntity: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function getBreadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_ORIGIN : `${SITE_ORIGIN}${item.path}`,
    })),
  };
}
