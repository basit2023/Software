import type { Metadata } from "next";
import { CommitmentsBar } from "@/components/home/commitments-bar";
import { EngagementModelsSection } from "@/components/home/engagement-models-section";
import { FAQSection } from "@/components/home/faq-section";
import { FinalCTA } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { IndustriesSection } from "@/components/home/industries-section";
import { NextStepsSection } from "@/components/home/next-steps-section";
import { PortfolioSection } from "@/components/home/portfolio-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { TechnologyStrip } from "@/components/home/technology-strip";
import { TechnologiesSection } from "@/components/home/technologies-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyUsSection } from "@/components/home/why-us-section";
import { SiteStructuredData } from "@/components/seo/site-structured-data";
import { companyConfig } from "@/config/company";
import { testimonials } from "@/data/home";
import { createPageMetadata } from "@/lib/page-metadata";

const homeTitle = `Custom Software Development Company | ${companyConfig.name}`;

const homeMetadata = createPageMetadata({
  title: homeTitle,
  description:
    "Codevera is a custom software development company for startups and growing businesses. Outsource web apps, mobile apps, SaaS, AI and CRM projects to one team. Free quote.",
  path: "/",
});

// The home page uses the full brand title, without the "| Codevera" suffix.
export const metadata: Metadata = {
  ...homeMetadata,
  title: { absolute: homeTitle },
};

export default function Home() {
  return (
    <main id="main-content">
      <SiteStructuredData />
      <Hero />
      <CommitmentsBar />
      <TechnologyStrip />
      <ServicesSection />
      <EngagementModelsSection />
      <WhyUsSection />
      <PortfolioSection />
      <IndustriesSection />
      <TechnologiesSection />
      <ProcessSection />
      <TestimonialsSection testimonials={testimonials} />
      <FAQSection />
      <NextStepsSection tone="muted" />
      <FinalCTA />
    </main>
  );
}
