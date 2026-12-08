import { siteConfig } from "@/lib/site-config";

const abs = (path: string) => `${siteConfig.url}${path}`;

const onitaKnowsAbout = [
  "AI business operations",
  "Sales follow-ups",
  "Client operations",
  "Invoice collections",
  "Professional service businesses",
  "Business process automation",
  "AI agents for business",
  "Managed AI workforce",
];

const onitaFeatureList = [
  "Sales follow-up workflows",
  "Client operations and task coordination",
  "Invoice and payment records",
  "Docs, spreadsheets, slides & forms",
  "Dashboards & reporting",
  "Email, calendar & scheduling",
  "AI meeting notetaker",
  "AI workflow automation",
  "AI teammates with configured access and responsibilities",
  "Integrations with Gmail, Outlook, Google Workspace, Zoho, WhatsApp, Zoom, Microsoft Teams, Paystack & Flutterwave",
];

const developerId = `${siteConfig.developer.url}/#organization`;
const founderId = `${siteConfig.url}${siteConfig.founder.profilePath}/#person`;

const founderReference = {
  "@type": "Person",
  "@id": founderId,
  name: siteConfig.founder.name,
  givenName: siteConfig.founder.givenName,
  familyName: siteConfig.founder.familyName,
  alternateName: siteConfig.founder.alternateNames,
  jobTitle: siteConfig.founder.jobTitle,
  url: abs(siteConfig.founder.profilePath),
  sameAs: Object.values(siteConfig.founder.socials),
};

export const developerSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": developerId,
  name: siteConfig.developer.name,
  legalName: siteConfig.developer.legalName,
  url: siteConfig.developer.url,
  email: siteConfig.developer.email,
  founder: founderReference,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.address.city,
    addressCountry: siteConfig.address.countryCode,
  },
  sameAs: Object.values(siteConfig.developer.socials),
  subOrganization: { "@id": `${siteConfig.url}/#organization` },
  owns: { "@id": `${siteConfig.url}/#software` },
};

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  legalName: siteConfig.legalName,
  url: siteConfig.url,
  logo: abs(siteConfig.assets.logo),
  description: siteConfig.description,
  slogan: siteConfig.tagline,
  foundingDate: siteConfig.founded,
  knowsAbout: onitaKnowsAbout,
  areaServed: ["Nigeria", "Worldwide"],
  email: siteConfig.contact.generalEmail,
  address: {
    "@type": "PostalAddress",
    addressLocality: siteConfig.address.city,
    addressCountry: siteConfig.address.countryCode,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: siteConfig.contact.salesEmail,
      availableLanguage: ["English"],
    },
    {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: siteConfig.contact.supportEmail,
      availableLanguage: ["English"],
    },
  ],
  sameAs: Object.values(siteConfig.socials),
  founder: founderReference,
  parentOrganization: { "@id": developerId, "@type": "Organization", name: siteConfig.developer.name, url: siteConfig.developer.url },
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  publisher: { "@id": `${siteConfig.url}/#organization` },
  inLanguage: "en-US",
};

export const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${siteConfig.url}/#software`,
  name: siteConfig.name,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "AI Work Management Platform",
  creator: { "@id": developerId, "@type": "Organization", name: siteConfig.developer.name, url: siteConfig.developer.url },
  author: { "@id": developerId },
  copyrightHolder: { "@id": developerId },
  operatingSystem: "Web",
  description: siteConfig.description,
  url: siteConfig.url,
  keywords: onitaKnowsAbout.join(", "),
  featureList: onitaFeatureList,
  audience: {
    "@type": "BusinessAudience",
    name: "Growing businesses and teams of all sizes",
  },
  offers: {
    "@type": "Offer",
    availability: "https://schema.org/InStock",
    url: abs(siteConfig.demoUrl),
    description: "Book a demo to see Onita configured around your business operations.",
  },
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function productSchema(product: {
  name: string;
  slug: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Onita ${product.name}`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "AI Productivity Platform",
    operatingSystem: "Web",
    description: product.description,
    url: abs(`/products/${product.slug}`),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url: abs(siteConfig.demoUrl),
    },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    isPartOf: { "@id": `${siteConfig.url}/#website` },
  };
}

export function serviceSchema(service: {
  name: string;
  slug: string;
  description: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Onita for ${service.name}`,
    serviceType: service.name,
    description: service.description,
    provider: { "@id": `${siteConfig.url}/#organization` },
    areaServed: "Worldwide",
    url: abs(`/use-cases/${service.slug}`),
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url: abs(siteConfig.demoUrl),
    },
  };
}

export function personSchema(person: {
  name: string;
  slug: string;
  role: string;
  description: string;
  sameAs: string[];
  image?: string;
  alternateName?: readonly string[];
}) {
  const isFounder = `/team/${person.slug}` === siteConfig.founder.profilePath;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteConfig.url}/team/${person.slug}/#person`,
    name: person.name,
    ...(isFounder ? { alternateName: siteConfig.founder.alternateNames, givenName: siteConfig.founder.givenName, familyName: siteConfig.founder.familyName } : {}),
    jobTitle: person.role,
    description: person.description,
    url: abs(`/team/${person.slug}`),
    ...(person.image ? { image: abs(person.image) } : {}),
    worksFor: isFounder
      ? [{ "@id": `${siteConfig.url}/#organization` }, { "@id": developerId, "@type": "Organization", name: siteConfig.developer.name, url: siteConfig.developer.url }]
      : { "@id": `${siteConfig.url}/#organization` },
    sameAs: person.sameAs,
  };
}

export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: abs(item.path),
    })),
  };
}

export function faqPageSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function jsonLd(schema: object) {
  return { __html: JSON.stringify(schema) };
}
