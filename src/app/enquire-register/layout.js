import { sharedOpenGraph } from "../lib/site";

const DESCRIPTION =
  "Register your interest in Anamo CDM and request a demo of the Continuous Diagnostics and Mitigation cybersecurity platform.";

export const metadata = {
  title: "Register for an Anamo CDM Demo",
  description: DESCRIPTION,
  alternates: { canonical: "/enquire-register" },
  openGraph: { ...sharedOpenGraph, url: "/enquire-register", title: "Register for an Anamo CDM Demo", description: DESCRIPTION },
};

export default function EnquireLayout({ children }) {
  return children;
}
