import type { Metadata } from "next";
import { CaseStudiesSection } from "@/components/home/case-studies-section";
import { FAQSection } from "@/components/home/faq-section";
import { FinalCTA } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { IndustriesSection } from "@/components/home/industries-section";
import { PortfolioSection } from "@/components/home/portfolio-section";
import { ProcessSection } from "@/components/home/process-section";
import { ServicesSection } from "@/components/home/services-section";
import { TechnologyStrip } from "@/components/home/technology-strip";
import { TechnologiesSection } from "@/components/home/technologies-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { WhyUsSection } from "@/components/home/why-us-section";
import { SiteStructuredData } from "@/components/seo/site-structured-data";
import { testimonials } from "@/data/home";
import { createPageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Company",
  description:
    "Web, mobile, custom software, SaaS, AI, ERP, CRM, design, and cloud development services built around clear product goals.",
  path: "/",
});

export default function Home() {
  return (
    <main id="main-content">
      <SiteStructuredData />
      <Hero />
      <TechnologyStrip />
      <ServicesSection />
      <WhyUsSection />
      <PortfolioSection />
      <IndustriesSection />
      <ProcessSection />
      <TechnologiesSection />
      <CaseStudiesSection />
      <TestimonialsSection testimonials={testimonials} />
      <FAQSection />
      <FinalCTA />
    </main>
  );
}
