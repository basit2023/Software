import { Button, Container, Heading } from "@/components/ui";
import { companyConfig } from "@/config/company";

const projectStages = ["Discover", "Design", "Build", "Launch"] as const;

export function Hero() {
  return (
    <section className="overflow-hidden bg-ink-950 py-20 text-white sm:py-24 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)] lg:gap-16">
          <div className="max-w-4xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-300">
              Software development, designed around real goals
            </p>
            <Heading className="mt-6" level={1} size="xl">
              We design and build software that moves your business forward.
            </Heading>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-300 sm:text-xl">
              From high-performance web and mobile products to custom business
              systems, we turn defined requirements into maintainable digital
              solutions.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button conversionEvent="start_project_click" href="/quote" size="lg">
                Start Your Project
              </Button>
              <Button href="/portfolio" size="lg" variant="inverseOutline">
                View Our Work
              </Button>
              {companyConfig.contact.whatsappHref ? (
                <Button
                  conversionEvent="whatsapp_click"
                  href={companyConfig.contact.whatsappHref}
                  rel="noopener noreferrer"
                  size="lg"
                  target="_blank"
                  variant="ghostInverse"
                >
                  WhatsApp Us
                </Button>
              ) : null}
            </div>
          </div>

          <div aria-label="A structured software delivery path" className="relative">
            <div className="rounded-card border border-ink-700 bg-ink-900 p-5 shadow-2xl sm:p-7">
              <div className="flex items-center justify-between border-b border-ink-700 pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-300">
                    Project framework
                  </p>
                  <p className="mt-1 font-semibold">From idea to production</p>
                </div>
                <span className="size-2.5 rounded-full bg-brand-400" />
              </div>
              <ol className="mt-3" role="list">
                {projectStages.map((stage, index) => (
                  <li
                    className="flex items-center gap-4 border-b border-ink-800 py-4 last:border-0"
                    key={stage}
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-ink-700 bg-ink-950 text-xs font-bold text-brand-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="font-medium text-ink-100">{stage}</span>
                    <span aria-hidden="true" className="ml-auto text-ink-500">
                      →
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
