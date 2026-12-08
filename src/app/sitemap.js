import { SITE_URL } from "./lib/site";

// Served at /sitemap.xml. Add new routes here when pages are created.
export default function sitemap() {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/why-anamo`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/enquire-register`, changeFrequency: "yearly", priority: 0.5 },
  ];
}
