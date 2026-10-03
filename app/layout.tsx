import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { AnalyticsScripts } from "@/components/analytics/analytics-scripts";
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
    default:
      companyConfig.name === "Your Company"
        ? "Software Development Company"
        : companyConfig.name,
    template:
      companyConfig.name === "Your Company"
        ? "%s"
        : `%s | ${companyConfig.name}`,
  },
  description:
    "Software development services for web, mobile, custom platforms, SaaS, AI, business systems, APIs, design, and cloud delivery.",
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
        alt: "Software development services for web, mobile, and custom products",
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

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#ffffff",
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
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
        <AnalyticsScripts />
      </body>
    </html>
  );
}
