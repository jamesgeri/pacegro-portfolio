import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { BookingProvider } from "@/components/BookingProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Analytics } from "@/components/Analytics";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.wordmark} — Financial Advisory & Technology Consulting`,
    template: `%s | ${siteConfig.wordmark}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "fractional CFO",
    "financial advisory",
    "financial systems implementation",
    "ERP consulting",
    "AI business automation",
    "FP&A",
    "accounting operations",
    "Pacegro",
    "PACEGRO",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.wordmark,
    title: `${siteConfig.wordmark} — Move your business forward.`,
    description: siteConfig.description,
    images: [
      {
        url: "/brand/pacegro-og.png",
        width: 1200,
        height: 630,
        alt: "PACEGRO — Financial Advisory & Technology Consulting",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.wordmark} — Financial Advisory & Technology Consulting`,
    description: siteConfig.description,
    images: ["/brand/pacegro-og.png"],
  },
  verification: siteConfig.analytics.googleSiteVerification
    ? { google: siteConfig.analytics.googleSiteVerification }
    : undefined,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: siteConfig.wordmark,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  email: siteConfig.contactEmail,
  areaServed: "US",
  sameAs: [siteConfig.social.linkedin],
  serviceType: [
    "Accounting & CFO Advisory",
    "Financial Systems & AI Automation",
    "FP&A & Growth Strategy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-[#0A0A0A]">
        <a
          href="#main-content"
          className="visually-hidden focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[2px] focus:bg-[#0A0A0A] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <BookingProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </BookingProvider>

        <Analytics />
      </body>
    </html>
  );
}
