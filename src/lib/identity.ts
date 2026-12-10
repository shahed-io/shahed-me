/** Canonical identity for Google / Knowledge Graph / AI Overviews. */
export const SITE_ORIGIN = "https://shahed.com.bd";
export const PERSON_ID = `${SITE_ORIGIN}/#person`;
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;
export const PROFILE_ID = `${SITE_ORIGIN}/#profile`;

export const PERSON_NAME = "Md Shahed";
export const PERSON_LEGAL_NAME = "Md Shahed";

export const PERSON_ALTERNATE_NAMES = [
  "MD Shahed",
  "MD SHAHED",
  "Md. Shahed",
  "Mohammad Shahed",
  "Shahed",
  "শাহেদ",
  "মোহাম্মদ শাহেদ",
  "Shahed IT",
  "Md Shahed Rajshahi",
  "Md Shahed Bangladesh",
  "MD Shahed Web Developer",
];

export const PERSON_JOB_TITLE = "CEO & Founder of Shahed IT · Senior Full-Stack Web Developer";

export const DISAMBIGUATING_DESCRIPTION =
  "Official website of Md Shahed, CEO & Founder of Shahed IT and Senior Full-Stack Web Developer from Rajshahi, Bangladesh (CNPI CSE alumnus). Contact: ceo@shahed.com.bd · +880 1823-378888. This site is the personal brand of this developer and entrepreneur — not other public figures who share the same name.";

export const PERSON_DESCRIPTION =
  "Md Shahed is a Bangladeshi entrepreneur and Senior Full-Stack Web Developer from Rajshahi, Bangladesh. CEO & Founder of Shahed IT (est. 2019), specializing in Next.js, Node.js, Express.js, PostgreSQL, TypeScript, e-commerce systems, and technical SEO.";

export const HOME_TITLE = "Md Shahed — CEO & Founder of Shahed IT | Full-Stack Web Developer";

export const HOME_DESCRIPTION =
  "Official website of Md Shahed — CEO & Founder of Shahed IT (est. 2019) and Senior Full-Stack Web Developer from Rajshahi, Bangladesh. Building production systems with Next.js, Node.js, Express.js & PostgreSQL. ceo@shahed.com.bd · +880 1823-378888";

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

export const SAME_AS = [
  SOCIAL_LINKS.facebook,
  SOCIAL_LINKS.linkedin,
  SOCIAL_LINKS.x,
  SOCIAL_LINKS.instagram,
  SOCIAL_LINKS.threads,
  SOCIAL_LINKS.github,
  SOCIAL_LINKS.whatsapp,
];

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON_LEGAL_NAME,
  alternateName: PERSON_ALTERNATE_NAMES,
  additionalName: "Mohammad",
  givenName: "Shahed",
  honorificPrefix: "Md",
  jobTitle: PERSON_JOB_TITLE,
  disambiguatingDescription: DISAMBIGUATING_DESCRIPTION,
  description: PERSON_DESCRIPTION,
  url: `${SITE_ORIGIN}/`,
  image: {
    "@type": "ImageObject",
    url: `${SITE_ORIGIN}/hero-portrait.jpg`,
    caption: "Md Shahed — CEO & Founder of Shahed IT, Full-Stack Web Developer from Rajshahi, Bangladesh",
  },
  email: SOCIAL_LINKS.emailRaw,
  telephone: "+8801823378888",
  gender: "Male",
  nationality: "Bangladeshi",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Chapainawabganj Govt. Polytechnic Institute (CNPI)",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rajshahi",
    addressRegion: "Rajshahi",
    addressCountry: "BD",
  },
  worksFor: { "@id": ORG_ID },
  affiliation: { "@id": ORG_ID },
  sameAs: SAME_AS,
  knowsAbout: [
    "Next.js",
    "React.js",
    "Node.js",
    "Express.js",
    "PostgreSQL",
    "TypeScript",
    "Full-Stack Web Development",
    "System Architecture",
    "E-commerce Engineering",
    "Technical SEO",
    "Brand Strategy",
  ],
  knowsLanguage: ["en", "bn"],
};

export const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": PROFILE_ID,
  url: `${SITE_ORIGIN}/`,
  name: HOME_TITLE,
  inLanguage: ["en", "bn"],
  mainEntity: { "@id": PERSON_ID },
  about: { "@id": PERSON_ID },
};
