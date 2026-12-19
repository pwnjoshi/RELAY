import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "System Architecture and Docs",
  description: "How Relay orchestrates voice synthesis, live web grounding and multi-tenant privacy across isolated workspaces.",
  alternates: { canonical: "/docs" },
  openGraph: { title: "System Architecture and Docs | RELAY", description: "How Relay orchestrates voice synthesis, live web grounding and multi-tenant privacy across isolated workspaces.", url: "https://relay.techsangi.com.np/docs", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: "System Architecture and Docs | RELAY", description: "How Relay orchestrates voice synthesis, live web grounding and multi-tenant privacy across isolated workspaces.", images: ["/og-image.png"] }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
