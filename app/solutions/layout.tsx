import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions by Industry",
  description: "Relay autonomous voice operations for clinic networks, automotive dealerships and legal practices: overflow call intercept and multilingual batch recalls.",
  alternates: { canonical: "/solutions" },
  openGraph: { title: "Solutions by Industry | RELAY", description: "Relay autonomous voice operations for clinic networks, automotive dealerships and legal practices: overflow call intercept and multilingual batch recalls.", url: "https://relay.techsangi.com.np/solutions", images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title: "Solutions by Industry | RELAY", description: "Relay autonomous voice operations for clinic networks, automotive dealerships and legal practices: overflow call intercept and multilingual batch recalls.", images: ["/og-image.png"] }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
