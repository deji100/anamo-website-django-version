import { SITE_URL } from "./lib/site";

// Served at /robots.txt. The Resource Hub (/feeds) publishes its own sitemap, so both are listed.
export default function robots() {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/feeds/sitemap.xml`],
    host: SITE_URL,
  };
}
