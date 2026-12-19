import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security and Calendar Privacy",
  description: "How Relay protects call data: isolated workspaces, Google Calendar free/busy masking and fail-closed voice guardrails.",
  alternates: { canonical: "/security" },
  openGraph: { title: "Security and Calendar Privacy | RELAY", description: "How Relay protects call data: isolated workspaces, Google Calendar free/busy masking and fail-closed voice guardrails.", url: "https://relay.techsangi.com.np/security", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: "Security and Calendar Privacy | RELAY", description: "How Relay protects call data: isolated workspaces, Google Calendar free/busy masking and fail-closed voice guardrails.", images: ["/og-image.png"] }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
