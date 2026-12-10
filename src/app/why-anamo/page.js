import Image from "next/image";
import Link from "next/link";
import pageStyles from "../page.module.css";
import styles from "../components/subpage.module.css";
import SiteHeader from "../components/site-header";
import Footer from "../components/footer";
import JsonLd from "../components/jsonld";
import { SITE_URL, sharedOpenGraph } from "../lib/site";

const TITLE = "What Makes Anamo Unique? CDM-SIEM & Host-Based IDS";
const DESCRIPTION =
  "What makes Anamo unique: a CDM-SIEM cybersecurity platform with unified IT and OT visibility, HashID analytics, real-time zero-day detection and a host-based Intrusion Detection System (IDS).";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/why-anamo" },
  openGraph: { ...sharedOpenGraph, url: "/why-anamo", title: TITLE, description: DESCRIPTION },
};

const pageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE_URL}/why-anamo#webpage`,
  url: `${SITE_URL}/why-anamo`,
  name: "What Makes Anamo Unique?",
  description: DESCRIPTION,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#software` },
};

// Approved Phase II copy, used verbatim. `label` is the bold lead-in, `text` is the rest of the sentence.
const coreFeatures = [
  {
    id: "unified-visibility",
    label: "Unified IT & OT Visibility:",
    text: "Provides a single User Interface (\"single-pane-of-glass\") for mixed information Technology (IT) Windows and Linux environments, cloud servers, workstations, operational technology (OT), and industrial control systems.",
  },
  {
    id: "zero-day-detection",
    label: "Real-Time Adversary & Zero-Day Detection:",
    text: "Identifies zero-day exploits and active adversaries as they happen, helping to instantly reduce dwell-time.",
  },
  {
    id: "hashid-analytics",
    label: "HashID Analytics vs. Raw Logs:",
    text: "Uses host-based comparative HashID analytics and internal system forensic analysis rather than just tracking raw logs, letting it detect subtle, unauthorized changes by comparing system states over time.",
  },
  {
    id: "behavior-tracking",
    label: "Deep User & Group Behavior Tracking:",
    text: "Captures fine-grained activity, including every file, folder, directory tree, and permission modification, alongside comprehensive port modification data.",
  },
  {
    id: "small-footprint",
    label: "No Root-Access Required & Small Footprint:",
    text: "Installs quickly, works automatically in the background, and operates without needing root-access privileges while maintaining a minimal resource footprint.",
  },
  {
    id: "autonomous-operation",
    label: "Autonomous Operation:",
    text: "Eliminates the need for burdensome runbooks, manual data feeds, complex scheduling, or heavy manual data entry by security staff.",
  },
  {
    id: "defensible-forensics",
    label: "Defensible Forensics:",
    text: "Maintains built-in forensic context and a defensible chain-of-custody workflow to support formal investigations.",
  },
];

const detectionMechanisms = [
  {
    label: "Log-Less SIEM and HashID Analytics.",
    text: "Anamo uses host-based Comparative HashID analytics to track system states over time rather than depending exclusively on raw log files. This allows the platform to detect subtle, unauthorized modifications to files, folders, directory trees, permissions, and ports in near real time.",
  },
  {
    label: "Objective-Based Behavioral Risk Analytics.",
    text: "The platform evaluates user accounts, permission changes, network ports, and file access patterns together rather than in isolation. Connecting these events enables Anamo to catch multi-stage intrusions—such as an account escalating privileges and accessing sensitive directories—as a single prioritized case instead of disconnected alerts.",
  },
  {
    label: "AI and Zero-Day Identification.",
    text: "Specifically, Anamo's Automated Security Solutions, platform leverages machine learning to spot novel threats, zero-day exploits, and active technical adversaries without waiting for known attack signatures. This action is achieved by correlating CVE exploits and UUID modifications.",
  },
];

const operationalApproach = [
  {
    label: "Autonomous Interrogation.",
    text: "Deployed as a lightweight service across Windows, Linux, virtual machines, and Operational Technology (OT) assets, Anamo conducts continuous 24/7/365 system interrogation without requiring manual scheduling or complex runbooks.",
  },
  {
    label: "Dwell-Time Reduction and Forensics.",
    text: "By surfacing Indicators of Attack (IoAs) and Indicators of Compromise (IoCs) immediately on a single dashboard, the system helps security teams reduce adversary dwell-time. It also preserves system changes in an integrated chain-of-custody workflow to support rapid forensic investigations.",
  },
  {
    label: "Anamo’s Host-Based Intrusion Detection System (IDS).",
    text: "See the blind spot! Host-Based IDS traditionally focused on Network leaving the Host unmonitored.  Modern hackers have proven their ability to land on the Host before commencing with their objectives. Anamo’s approach exposed and alerts on the blind spots other Network monitor’s miss.",
  },
];

const CardGrid = ({ items }) => (
  <div className={styles.feature_grid}>
    {items.map((item) => (
      <div className={styles.feature_card} key={item.label} id={item.id}>
        <h3>{item.label}</h3>
        <hr />
        <p>{item.text}</p>
      </div>
    ))}
  </div>
);

// Full-width photo band that introduces a section. Sources are listed in IMAGE-SOURCES.md.
const Banner = ({ src, alt, width, height, priority = false }) => (
  <div className={styles.banner}>
    <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 1300px) 90vw, 1200px" priority={priority} />
  </div>
);

export default function WhyAnamoPage() {
  return (
    <div className={pageStyles.page}>
      <JsonLd data={pageSchema} />
      <SiteHeader />
      <main className={pageStyles.main}>
        <article className={`${styles.content} ${styles.wide}`}>
          <h1>What Makes Anamo <span>Unique?</span></h1>
          <p className={styles.lead}>
            Anamo is a Continuous, Diagnostics and Mitigation (CDM) and Host-Based Security Information Event
            Management (SIEM) cybersecurity platform (aka CDM-SIEM) designed to deliver autonomous, always-on risk
            visibility and threat detection across complex IT, OT, and commercial business environments.
          </p>

          <nav className={styles.chips} aria-label="Anamo’s Core Features">
            <p>Anamo’s Core Features include:</p>
            <ul>
              {coreFeatures.map((feature) => (
                <li key={feature.id}>
                  <a href={`#${feature.id}`}>{feature.label.replace(/:$/, "")}</a>
                </li>
              ))}
              <li>
                <a href="#ids">Host-Based IDS</a>
              </li>
            </ul>
          </nav>

          <Banner
            src="/why-anamo/data-center.webp"
            alt="Rows of server racks lit in blue inside a data center"
            width={1024}
            height={576}
            priority
          />

          <section className={styles.section}>
            <h2>Core Features That Make Anamo Unique</h2>
            <CardGrid items={coreFeatures} />
          </section>

          <section className={styles.section} id="ids">
            <div className={styles.split}>
              <div>
                <p className={styles.eyebrow}>IDS</p>
                <h2>Anamo: Host-Based Intrusion Detection System (IDS)</h2>
                <p>
                  Anamo addresses intrusion detection through an autonomous, device-centric CDM-SIEM. Rather than
                  relying solely on traditional network packet inspection or manual log parsing, it embeds host-based
                  intrusion detection directly into endpoints.
                </p>
              </div>
              <div className={styles.split_image}>
                <Image
                  src="/why-anamo/padlock-laptop.webp"
                  alt="A combination padlock resting on a laptop keyboard"
                  width={1024}
                  height={670}
                  sizes="(max-width: 800px) 90vw, 520px"
                />
              </div>
            </div>

            <h3 className={styles.subheading}>Core Detection Mechanisms</h3>
            <Banner
              src="/why-anamo/code-screen.jpg"
              alt="Source code displayed on a dark screen"
              width={960}
              height={640}
            />
            <CardGrid items={detectionMechanisms} />

            <h3 className={styles.subheading}>Operational Approach</h3>
            <Banner
              src="/why-anamo/server-racks.webp"
              alt="Server racks with status lights glowing in a dark room"
              width={1024}
              height={683}
            />
            <CardGrid items={operationalApproach} />
          </section>

          <section className={styles.section}>
            <h2>See Anamo CDM in your environment</h2>
            <p>Request a demo or a quote and our team will be in touch.</p>
            <Link href="/contact" className={styles.cta}>Contact Anamo</Link>
          </section>
        </article>
        <Footer styles={pageStyles} />
      </main>
    </div>
  );
}
