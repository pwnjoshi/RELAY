import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Relay",
  description: "Relay automates missed calls, after-hours lines and manual follow-ups into a 7-stage autonomous voice engine. Built by Tech Sangi.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About Relay | RELAY", description: "Relay automates missed calls, after-hours lines and manual follow-ups into a 7-stage autonomous voice engine. Built by Tech Sangi.", url: "https://relay.techsangi.com.np/about", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: "About Relay | RELAY", description: "Relay automates missed calls, after-hours lines and manual follow-ups into a 7-stage autonomous voice engine. Built by Tech Sangi.", images: ["/og-image.png"] }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
