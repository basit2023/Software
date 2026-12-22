import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompleteServicePageTemplate } from "@/components/services/complete-service-page-template";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { getServiceBySlug, services } from "@/data/services";
import { webDevelopmentPage } from "@/data/web-development";
import { createPageMetadata } from "@/lib/page-metadata";

type ServicePageProps = Readonly<{
  params: Promise<{ slug: string }>;
}>;

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {};
  }

  const title =
    slug === webDevelopmentPage.service.slug
      ? webDevelopmentPage.metaTitle
      : service.seoTitle ?? `${service.name} Services`;

  return createPageMetadata({
    title,
    description: service.seoDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  if (slug === webDevelopmentPage.service.slug) {
    return <CompleteServicePageTemplate page={webDevelopmentPage} />;
  }

  return <ServicePageTemplate service={service} />;
}
