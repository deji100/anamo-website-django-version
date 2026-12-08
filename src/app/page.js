import styles from "./page.module.css";
import Home from "./components/home";
import JsonLd from "./components/jsonld";
import { faqs } from "./components/faq-data";
import { SITE_URL, DEFAULT_DESCRIPTION } from "./lib/site";

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: "Anamo CDM",
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
  applicationCategory: "SecurityApplication",
  operatingSystem: "Linux, Windows",
  publisher: { "@id": `${SITE_URL}/#organization` },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Page() {
  return (
    <>
      <JsonLd data={softwareSchema} />
      <JsonLd data={faqSchema} />
      <Home styles={styles} />
    </>
  );
}
