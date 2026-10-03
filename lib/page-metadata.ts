import type { Metadata } from "next";
import { companyConfig, isSiteLaunchReady } from "@/config/company";

type PageMetadataInput = Readonly<{
  title: string;
  description: string;
  path: string;
}>;

export function createPageMetadata({
  title,
  description,
  path,
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: path,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: "Software development services for web, mobile, and custom products",
        },
      ],
      ...(companyConfig.name !== "Your Company"
        ? { siteName: companyConfig.name }
        : {}),
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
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
  };
}
