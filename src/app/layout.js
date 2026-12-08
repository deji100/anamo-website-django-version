import { Montserrat } from "next/font/google";
import "./globals.css";
import JsonLd from "./components/jsonld";
import { SITE_URL, SITE_NAME, DEFAULT_DESCRIPTION, organizationSchema, websiteSchema, sharedOpenGraph } from "./lib/site";

// Self-hosted at build time: no render-blocking request to fonts.googleapis.com.
const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
});

const HOME_TITLE = "Anamo CDM: Continuous Diagnostics & Mitigation Cybersecurity";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | Anamo",
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    ...sharedOpenGraph,
    url: "/",
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: ["/anamo-hero-img.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
        {children}
      </body>
    </html>
  );
}
