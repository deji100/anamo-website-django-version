import Link from "next/link";
import pageStyles from "../page.module.css";
import styles from "../components/subpage.module.css";
import SiteHeader from "../components/site-header";
import Footer from "../components/footer";
import JsonLd from "../components/jsonld";
import { SITE_URL, CONTACT, sharedOpenGraph } from "../lib/site";

const DESCRIPTION =
  "About Anamo: the company behind the Anamo CDM platform, delivering Continuous Diagnostics and Mitigation cybersecurity for businesses and the US Government.";

export const metadata = {
  title: "About Anamo: The Team Behind Anamo CDM",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  openGraph: { ...sharedOpenGraph, url: "/about", title: "About Anamo: The Team Behind Anamo CDM", description: DESCRIPTION },
};

const aboutSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${SITE_URL}/about#webpage`,
  url: `${SITE_URL}/about`,
  name: "About Anamo",
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#organization` },
};

export default function AboutPage() {
  return (
    <div className={pageStyles.page}>
      <JsonLd data={aboutSchema} />
      <SiteHeader />
      <main className={pageStyles.main}>
        <article className={styles.content}>
          <h1>About <span>Anamo</span></h1>
          <p className={styles.lead}>
            Anamo is a CDM cybersecurity platform providing Continuous Diagnostics and Mitigation. Our patent-pending
            platform delivers real-time, continuous risk assessment and management of users, ports, permissions, and
            CVE vulnerabilities across Linux, Windows, and more.
          </p>

          <section className={styles.section}>
            <h2>What we do</h2>
            <p>
              Anamo addresses the needs of businesses and the US Government with active dashboards that prioritize
              resource allocation and remediation. The Anamo CDM platform offers 24/7/365 real-time and on-demand
              cybersecurity, and aligns with all key components of the DHS CDM cybersecurity program.
            </p>
            <p>
              Anamo runs as a lightweight agent on any computing-based system, including workstations, servers, and
              virtual machines. It autonomously captures user, group, port, permission, software, hardware, behavioral,
              forensic, and vulnerability risk information, without data entry and without ever needing to schedule a
              scan.
            </p>
          </section>

          <section className={styles.section}>
            <h2>One platform, many capabilities</h2>
            <p>
              Anamo CDM brings together capabilities that usually require several separate tools, in a single user
              interface that is automated and always on:
            </p>
            <ul>
              <li><strong>SIEM</strong> – Security Incident Event Management, without log parsing</li>
              <li><strong>EDR</strong> – Endpoint Detection &amp; Response</li>
              <li><strong>ASM</strong> – Attack Surface Management</li>
              <li><strong>Vul-Scan</strong> – CVE Vulnerability Scanning</li>
              <li><strong>EPP</strong> – Endpoint Protection</li>
              <li><strong>BA</strong> – Behavior Awareness</li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>What makes Anamo different</h2>
            <ul>
              <li>
                <strong>Real-time identification of technical adversaries.</strong> Anamo detects suspicious
                activities, like unauthorized pivots or credential changes, and alerts InfoSec teams immediately.
              </li>
              <li>
                <strong>Real-time identification of Zero-Day Exploits.</strong> Machine learning cross-correlates
                exploits with active CVEs and port modifications, regardless of user permissions.
              </li>
              <li>
                <strong>Autonomous risk assessment.</strong> No data entry is required for operation, and insights
                arrive in near real-time.
              </li>
              <li>
                <strong>Compliance support.</strong> Anamo CDM enhances Zero Trust programs and supports compliance
                with CMMC, NIST 800, HIPAA, and SOX.
              </li>
            </ul>
          </section>

          <section className={styles.section}>
            <h2>Where to find us</h2>
            <p>
              Anamo is based in {CONTACT.locationDisplay}. You can reach us at{" "}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or{" "}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>.
            </p>
            <Link href="/contact" className={styles.cta}>Contact Anamo</Link>
          </section>
        </article>
        <Footer styles={pageStyles} />
      </main>
    </div>
  );
}
