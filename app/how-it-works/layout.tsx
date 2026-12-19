import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How Relay Works",
  description: "Every inbound call or outbound batch campaign passes through Relay's 7-stage pipeline: answering, multilingual comprehension and calendar booking.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { title: "How Relay Works | RELAY", description: "Every inbound call or outbound batch campaign passes through Relay's 7-stage pipeline: answering, multilingual comprehension and calendar booking.", url: "https://relay.techsangi.com.np/how-it-works", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: "How Relay Works | RELAY", description: "Every inbound call or outbound batch campaign passes through Relay's 7-stage pipeline: answering, multilingual comprehension and calendar booking.", images: ["/og-image.png"] }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
