import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { CurrencyProvider } from "@/lib/currency";
import { ConsoleProvider } from "@/lib/console-context";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "RELAY - Autonomous AI Voice Operations Platform by Tech Sangi",
    template: "%s | RELAY"
  },
  description: "Enterprise autonomous voice operations platform powered by CALL-E. Intercept missed calls, execute scheduled patient recalls, and resolve caller goals with sub-second latency and verified EHR/CRM integration.",
  keywords: [
    "autonomous voice operations",
    "AI telephony",
    "CALL-E voice agent",
    "healthcare telephony AI",
    "missed call recovery",
    "multilingual voice AI",
    "inbound call overflow",
    "outbound patient recall",
    "enterprise voice agent"
  ],
  authors: [{ name: "RELAY Telephony Engineering" }],
  creator: "RELAY",
  publisher: "RELAY Voice Operations",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "https://relay.techsangi.com.np"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://relay.techsangi.com.np",
    siteName: "RELAY Voice Operations",
    title: "RELAY - Autonomous Voice Operations Platform",
    description: "Enterprise voice operations platform that intercepts, understands, and acts on customer calls at scale with zero hold time and multi-branch routing.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "RELAY - Autonomous Voice Operations Platform"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "RELAY - Autonomous Voice Operations Platform",
    description: "Every call reaches the right outcome. Zero hold times, multilingual voice AI, and automated batch dialing on CALL-E.",
    images: ["/og-image.png"],
    creator: "@RelayVoiceOps"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" }
    ],
    shortcut: "/favicon.png",
    apple: "/apple-touch-icon.png"
  }
};

// Demo/Judge tour modal disabled for Coming Soon pre-launch
// import { JudgeTourModal } from "@/components/JudgeTourModal";
import { ScrollReset } from "@/components/ScrollReset";

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "RELAY Voice Operations",
    "applicationCategory": "BusinessApplication",
    "operatingSystem": "Web",
    "description": "Enterprise autonomous voice operations platform for inbound call overflow, multilingual conversational AI, and scheduled outreach campaigns on CALL-E.",
    "url": "https://relay.techsangi.com.np",
    "publisher": {
      "@type": "Organization",
      "name": "Tech Sangi",
      "url": "https://techsangi.com.np"
    },
    "featureList": [
      "Sub-second Inbound SIP Intercept",
      "Multilingual Voice in Hindi, Nepali, Spanish, and English",
      "Automated Excel / CSV Batch Dialing Engine",
      "Structured CRM and Database Synchronization",
      "Role-Based Access Control and Department Routing",
      "Two-Way Google Calendar Sync with Privacy-Preserving Free/Busy Masking"
    ]
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#FAFAF8] dark:bg-[#081220] text-[#0B1930] dark:text-[#F8FAFC] antialiased selection:bg-[#1B9A9C]/20"
      >
        <ThemeProvider>
          <CurrencyProvider>
            <ConsoleProvider>
              <ScrollReset />
              {children}
              {/* <JudgeTourModal /> */}
            </ConsoleProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
