// Single source of truth for site-wide SEO facts.
export const SITE_URL = "https://anamo.io";
export const SITE_NAME = "Anamo";

export const CONTACT = {
  email: "info@anamo.io",
  salesEmail: "sales@anamo.io",
  phoneDisplay: "(949) 629-3900",
  phoneHref: "tel:+19496293900",
  phoneE164: "+1-949-629-3900",
  locality: "Las Vegas",
  region: "NV",
  country: "US",
  locationDisplay: "Las Vegas, Nevada - USA",
};

export const DEFAULT_DESCRIPTION =
  "Anamo is a CDM cybersecurity platform delivering Continuous Diagnostics and Mitigation: real-time risk assessment of users, ports, permissions and CVE vulnerabilities across Linux and Windows.";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/footer-logo2.png`,
  description: DEFAULT_DESCRIPTION,
  email: CONTACT.email,
  telephone: CONTACT.phoneE164,
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    addressCountry: CONTACT.country,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT.salesEmail,
      telephone: CONTACT.phoneE164,
      areaServed: "US",
      availableLanguage: "English",
    },
  ],
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
};

// Next.js replaces (does not merge) openGraph per page, so every page spreads this in
// to keep the shared site name, type and social image.
export const sharedOpenGraph = {
  type: "website",
  siteName: SITE_NAME,
  images: [{ url: "/anamo-hero-img.webp", width: 1440, height: 810, alt: "Anamo CDM cybersecurity platform" }],
};
