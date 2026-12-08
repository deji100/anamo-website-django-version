export const unique_cards_data = [
    {
        title: "IOA’s aka “Indicators of Attack”",
        desc: "Anamo addresses IoAs by continuously monitoring host-level system states and behavioral changes to catch threats while they are still in progress, rather than waiting for post-breach artifacts.",
        features: []
    },
    {
        title: "What makes Anamo Unique?",
        desc: "The Anamo CDM-SIEM cybersecurity platform is designed to deliver autonomous, always-on risk visibility and threat detection across complex IT, OT environments for commercial enterprises.",
        features: []
    },
    {
        title: "IoC’s aka Indicators of Compromise”",
        desc: "Anamo addresses IoCs by shifting detection from reactive log parsing to autonomous, host-based forensic state comparison. Traditional tools drown security teams in stale feeds and false positives, while Anamo delivers near real-time IoC visibility directly from the endpoint.",
        features: []
    },
    {
        title: "Identification of Technical Adversaries in Real-Time",
        desc: "Anamo's CDM provides real-time detection and tracking of adversaries in computing environments. It identifies suspicious activities, like unauthorized pivots or credential changes, and alerts InfoSec teams immediately. This enables swift action to counter potential threats effectively.",
        features: [
            { title: "", desc: "Identification of technical adversaries and their dwell-time." },
            { title: "", desc: "Real-time alerts based on single suspicious actions." },
            { title: "", desc: "Comprehensive documentation and notifications to InfoSec teams." }
        ]
    },
    {
        title: "Real-Time Identification of Zero-Day Exploits (ZDEs)",
        desc: "Anamo's CDM leverages machine learning to detect and respond to Zero-Day Exploits in near real-time. It cross-correlates Add, Delete, or Change modifications of ports or permissions against known CVEs to identify Zero-Day Exploits in the wild. Autonomously completed - in near Real-Time.",
        features: [
            { title: "Real-Time Detection:", desc: "Identifies and mitigates active ZDEs as they occur." },
            { title: "Machine Learning Integration:", desc: "Continuously cross-checks CVEs and port changes across users and groups." },
            { title: "Immediate Alerts:", desc: "Notifies InfoSec team members promptly for swift response." }
        ]
    },
    {
        title: "Advanced Cybersecurity Risk Assessment Software",
        desc: 'Anamo’s patent-pending, cutting-edge Cybersecurity Risk Assessment Software technology has been built inot an "Agent," that runs seamlessly as a "Service," on any host-based system, IT or OT, including workstations, servers, and virtual machines (VMs) running Windows or Linux OS’s.',
        features: [
            { title: "Broad Compatibility:", desc: "Fully functional with both Linux and Windows operating systems." },
            { title: "Autonomous Operation:", desc: "No data entry required for operation." },
            { title: "Comprehensive Capabilities:", desc: "Provides near real-time insights across EPP, EDR, ASM, vulnerability scanning, forensics, risk assessment, and more." }
        ]
    },
]

export const suite_data = [
    {
        id: "one",
        img: "/key_v.webp",
        title: "IoA’s “Indicators of Attack”",
        des: "Anamo tracks nuance insider threats such as CVE Vulnerability, or User, Port and Permission Modifications to correlate an attack. It then allows administrators parce Logs, set urgency of Alert Notifications, and track IoA’s."
    },
    {
        id: "two",
        img: "/search_v.webp",
        title: "Forensics, Software, and Packages",
        des: "Anamo Forensics helps InfoSec teams quickly identify protected systems using various criteria, inventories, types of risks, timeframes, and more. Tracking Add, Delete, and Modifications, it simplifies the analysis of system changes and prompts actions for improved risk management."
    },
    {
        id: "three",
        img: "/trend_v.webp",
        title: "Real Time Dashboard",
        des: "Every few minutes, Anamo autonomously collects, monitors, and interprets User or Group behavior to detect and alert Admins about potential technical adversaries. Anamo notifies you in near Real-Time of suspicious or malicious actions, regardless if the User is authorized or not."
    },
    {
        id: "four",
        img: "/code_v.webp",
        title: "Software Vulnerabilities",
        des: "Never schedule a Scan again!  Anamo is a CDM (Continuous Diagnostics and Mitigation) tool, it delivers “always-on” software CVE vulnerability risk assessment.  Anamo constantly scans system, and it scan deeper, interrogating beyond software and packages, down to the Kernel-Level."
    },
    {
        id: "five",
        img: "/unlock_v.webp",
        title: "Forensics & Permission",
        des: "“Seeking 777 or W-R-X Permissions?” Anamo simultaneously monitors Octal (Linux) and Symbolic (Windows) forensics of Uses and Groups, exposing the Permission, Path and File of each Add, Delete, and Change.  Anamo is the answer to identifying pivots of a Technical Adversary on their 1st-Move, and it autonomously delivers the critical data needed to effectively eliminate the Dwell-Time of an attacker."
    },
    {
        id: "six",
        img: "/person_v.webp",
        title: "Anamo, ZTA, and GRC Administration",
        des: "Focused on NIST 800-171 and CMMC 2.0, Anamo acts as your trusted 3rd party validation system to any ZTA effort. It provides essential data sets needed to operationally validate a working ZTA system through continuous interrogation of system Users, Groups and correlated permissions"
    },
    {
        id: "seven",
        img: "/person_v.webp",
        title: "Integrated Intrusion Detection System (IDS)",
        des: "Anamo addresses intrusion detection through an autonomous, device-centric CDM-SIEM. Rather than relying solely on traditional network packet inspection or manual log parsing, it embeds host-based intrusion detection directly into endpoints."
    },
    {
        id: "eight",
        img: "/pie_v.webp",
        title: "Comprehensive Remediation & Reporting",
        des: "Anamo enhances SIEM, EDR, ZTA, and CVE security objectives, It seamlessly supports DoW supply chain operators and Federal Regulatory Compliance requirements under CMMC, NIST 800, HIPAA, and SOX. Coupled with the proprietary GRC APP, Cybersecurity and Compliance are simplified while delivering the essentials such as the DoW Numeric Score Card, Control Family Assessments, SSP/FSP, POAM’s, Incident tracking and more."
    },
]

export const testimonials = [
    {
        id: "1",
        text: "Anamo offers strength in asset management and offers robust system information and NIST compliant user / administrator access and event auditing",
        author: "Ella M.",
        img: "/test1.webp",
    },
    {
        id: "2",
        text: 'The application allows for continuous and autonomous interrogation of systems, providing real-time vulnerability information directed at the elimination Zero Day Exploits or "ZDEs."',
        author: "Gene S.",
        img: "/test2.webp",
    },
    {
        id: "3",
        text: "The dashboard can display a broad range of Cybersecurity risk factors across multiple operating systems and device types in one place, which is unique compared to other applications.",
        author: "Daryl R.",
        img: "/test3.webp",
    },
    {
        id: "4",
        text: "The application can quickly identify vulnerabilities, provide patch information, and allow for the suppression of certain vulnerabilities if necessary.",
        author: "Noah D.",
        img: "/test4.webp",
    },
    {
        id: "5",
        text: "The application runs as a lightweight service and does not require any special ports to be opened.",
        author: "Ethan B.",
        img: "/test5.webp",
    },
    {
        id: "6",
        text: "The platform allows for multi-tenancy with the ability to create groups and subgroups, each with their own dashboards.",
        author: "Mason C.",
        img: "/test6.webp",
    },
    {
        id: "7",
        text: "The system can track and analyze hash IDs, transactions, tags, and permissions for comprehensive monitoring and reporting at both the User and Group levels.",
        author: "Lucas H.",
        img: "/test7.webp",
    },
    {
        id: "8",
        text: "The platform offers the ability to generate customizable reports with specific information based on user preferences which allows for highly targeted reports generated in seconds without any scheduling.",
        author: "Mia K.",
        img: "/test8.webp",
    },
    {
        id: "9",
        text: "Anoma focuses on endpoint device-centric, user/group, port, and permission security rather than network-centric security, living in the compute world",
        author: "Ava R.",
        img: "/test9.webp",
    },
];

export const videos = [
    {
        id: "1",
        title: "Anamo CDM Overview",
        img: "/anamo-intro.webp",
        link: "https://amorserv-assets.s3.us-east-1.amazonaws.com/amorserv-solutions/web/testvid3.mp4"
    },
    {
        id: "2",
        title: "The Cybersecurity and Infrastructure Security Agency (CISA)",
        img: "/cisa.png",
        link: "https://amorserv-assets.s3.us-east-1.amazonaws.com/amorserv-solutions/web/testvid1.mp4"
    },
    {
        id: "3",
        title: "Anamo User Interface Introduction",
        img: "/anamo-explainer.webp",
        link: "https://amorserv-assets.s3.us-east-1.amazonaws.com/amorserv-solutions/web/testvid4.mp4"
    }
]

export const learn_more_text = [{
    id: "1",
    title: "WHO",
    text: "Are You An InfoSec Practitioner Seeking an Automated Solution to Detect the Presence of a Technical Adversary in Your Compute Environment and at the Same Time Monitor Software Vulnerabilities and Changes to Hardware?  Anamo Effortlessly Delivers this Essential Functionality, across Users, Ports, Permissions, Software, Hardware, and Other Critical Attack Vectors, in near Real-Time. All of That is Waiting for You, Right Now, Register Today!",
},
{
    id: "2",
    title: "WHAT",
    text: "Anamo’s Patented Technology Autonomously Captures User, Group, Port, Permission, Software, Hardware, Behavioral Data, Forensics, and Vulnerability Risk Information Without End User effort, without scheduling, and Delivers CDM with Active Dashboards, Granular Reporting, and Alert Notification to Offer You, essential Peace of Mind. So, Get Started, and Register Today!",
},
{
    id: "3",
    title: "WHERE",
    text: "Anamo is a Patented “CDM” Cybersecurity Technology that Sits Upon Any Computer, Server, or VM, and Bridges the Data-Gap and Critical Risk Awareness  Between the Attack Surface of Hardware or Software… and the Presence or Activity of a Technical Adversary, capturing Each and Every “Hacker-Move” and Artifact … All to Keep You “In The Know” Even When You’re On-The-Go! Get Signed-Up Today for an Anamo Demo!",
},
{
    id: "4",
    title: "WHEN",
    text: "Would You Prefer to Have Your Essential Risk-Data Now? If You Are Tired of Waiting and Seeking Automated 24-7-365 Awareness in a “Multi-OS” Capable Platform, with Built-In Granular Alert Notification, Your Search Has Ended. Anamo Delivers All That and Much More, in Near Real-Time, and Without Ever Needing to “Schedule-A-Scan” … Ever Again!  Isn’t it About Time for CDM in Your Environment?  Schedule Your Anamo Demo, Today!",
},
{
    id: "5",
    title: "WHY",
    text: "If You Could Get Twice the Technical Functionality at Half the Normal Cost of Other Individulal and Combined Technologies, Wouldn’t You Want to Know More?  Imagine combining the best Attributes of Automated SIEM platforms, with ASM, EDR, and EPP systems, Along with eDiscovery and Forensics… That’s Called Anamo…. and Specifically, Anamo CDM. It’s Available to You Right Now, Simply Register, Today!",
},
]


// // "https://amorserv-assets.s3.us-east-1.amazonaws.com/amorserv-solutions/web/testvid2.mp4"