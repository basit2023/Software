import Link from "next/link";
import { Button, Container, Heading } from "@/components/ui";
import type { ServicePageData } from "@/types/service";

type ServiceHeroProps = Readonly<{
  service: ServicePageData;
}>;

export function ServiceHero({ service }: ServiceHeroProps) {
  return (
    <section className="bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
      <Container>
        <nav aria-label="Breadcrumb" className="text-sm text-ink-400">
          <ol className="flex flex-wrap items-center gap-2" role="list">
            <li><Link className="hover:text-white" href="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link className="hover:text-white" href="/services">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-ink-200">{service.name}</li>
          </ol>
        </nav>
        <div className="mt-12 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-300">
            {service.eyebrow}
          </p>
          <Heading className="mt-5" level={1} size="xl">
            {service.name}
          </Heading>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-300 sm:text-xl">
            {service.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button conversionEvent="start_project_click" href="/quote" size="lg">Discuss Your Project</Button>
            <Button href="/portfolio" size="lg" variant="inverseOutline">View Relevant Work</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
