import pageStyles from "../page.module.css";
import styles from "../components/subpage.module.css";
import SiteHeader from "../components/site-header";
import Footer from "../components/footer";
import ContactForm from "../components/contact-form";
import JsonLd from "../components/jsonld";
import { SITE_URL, CONTACT, sharedOpenGraph } from "../lib/site";

const DESCRIPTION =
  "Contact Anamo to request a demo or a quote for the Anamo CDM cybersecurity platform. Email, phone, and a contact form for sales and general enquiries.";

export const metadata = {
  title: "Contact Anamo: Request a CDM Demo or Quote",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: { ...sharedOpenGraph, url: "/contact", title: "Contact Anamo: Request a CDM Demo or Quote", description: DESCRIPTION },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE_URL}/contact#webpage`,
  url: `${SITE_URL}/contact`,
  name: "Contact Anamo",
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

export default function ContactPage() {
  return (
    <div className={pageStyles.page}>
      <JsonLd data={contactSchema} />
      <SiteHeader />
      <main className={pageStyles.main}>
        <div className={styles.content}>
          <h1>Contact <span>Anamo</span></h1>
          <p className={styles.lead}>
            Want a demo of Anamo CDM, a quote, or answers about Continuous Diagnostics and Mitigation? Send us your
            details, or reach us directly by email or phone.
          </p>

          <div className={styles.contact_grid}>
            <ul className={styles.details}>
              <li>
                <span className={styles.label}>Sales</span>
                <a href={`mailto:${CONTACT.salesEmail}`}>{CONTACT.salesEmail}</a>
              </li>
              <li>
                <span className={styles.label}>General enquiries</span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <span className={styles.label}>Phone</span>
                <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <span className={styles.label}>Location</span>
                <span className={styles.value}>{CONTACT.locationDisplay}</span>
              </li>
            </ul>

            <ContactForm />
          </div>
        </div>
        <Footer styles={pageStyles} />
      </main>
    </div>
  );
}
