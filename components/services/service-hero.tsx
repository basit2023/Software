import Link from "next/link";
import { Button, Container, Heading } from "@/components/ui";
import type { ServicePageData } from "@/types/service";

type ServiceHeroProps = Readonly<{
  service: ServicePageData;
}>;

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="border-b border-ink-200 bg-ink-50 py-16 sm:py-20 lg:py-24 text-ink-950">
      <Container>
        <nav aria-label="Breadcrumb" className="text-sm text-ink-500">
          <ol className="flex flex-wrap items-center gap-2" role="list">
            <li><Link className="hover:text-ink-950" href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link className="hover:text-ink-950" href="/services">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink-800">{service.name}</li>
          </ol>
        </nav>
        <div className="mt-12 max-w-4xl">
          <p className="text-sm font-medium text-brand-600">
            {service.eyebrow}
          </p>
          <Heading className="mt-5" level={1} size="xl">
            {service.name}
          </Heading>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-600 sm:text-xl">
            {service.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button conversionEvent="start_project_click" href="/quote" size="lg">Get a free quote</Button>
            <Button href="/portfolio" size="lg" variant="outline">See our work</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
