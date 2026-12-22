import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { AnalyticsScripts } from "@/components/analytics/analytics-scripts";
import { ContactWidget } from "@/components/contact/contact-widget";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { analyticsConfig } from "@/config/analytics";
import { companyConfig, isSiteLaunchReady } from "@/config/company";
import "./globals.css";

export const metadata: Metadata = {
  ...(companyConfig.siteUrl ? { metadataBase: new URL(companyConfig.siteUrl) } : {}),
  ...(companyConfig.name !== "Your Company"
    ? { applicationName: companyConfig.name }
    : {}),
  title: {
    default: `${companyConfig.name} | ${companyConfig.tagline}`,
    template: `%s | ${companyConfig.name}`,
  },
  description: companyConfig.description,
  keywords: [
    "custom software development company",
    "offshore software development company",
    "software development outsourcing",
    "web application development services",
    "mobile app development services",
    "SaaS development company",
    "MVP development services",
    "AI development services",
    "ecommerce development services",
    "UI/UX design services",
    "hire dedicated developers",
    "software house",
    companyConfig.name,
  ],
  authors: [{ name: companyConfig.name, url: companyConfig.siteUrl ?? undefined }],
  creator: companyConfig.name,
  publisher: companyConfig.name,
  category: "technology",
  formatDetection: { telephone: true, email: true, address: false },
  robots: {
    index: isSiteLaunchReady,
    follow: true,
    googleBot: {
      index: isSiteLaunchReady,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    ...(companyConfig.name !== "Your Company"
      ? { siteName: companyConfig.name }
      : {}),
    locale: "en_US",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${companyConfig.name} - ${companyConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image"],
  },
  ...(analyticsConfig.googleSiteVerification
    ? { verification: { google: analyticsConfig.googleSiteVerification } }
    : {}),
};

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html className={`${bodyFont.variable} ${headingFont.variable}`} lang="en">
      <body>
        <a
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-ink-950 px-4 py-2 font-semibold text-white transition-transform focus:translate-y-0"
          href="#main-content"
        >
          Skip to main content
        </a>
        <Header />
        {children}
        <Footer />
        <ContactWidget />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
