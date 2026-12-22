import Image from "next/image";
import { Button, Container } from "@/components/ui";
import { companyConfig } from "@/config/company";
import planningSession from "@/public/images/photos/planning-session.jpg";
import wireframeSketch from "@/public/images/photos/wireframe-sketch.jpg";

const trustPoints = [
  "Free project consultation",
  `Reply ${companyConfig.responseTime}`,
  "NDA on request",
] as const;

export function Hero() {
  return (
    <section className="overflow-hidden bg-ink-50 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-ink-200 bg-white px-3 py-1.5 text-sm text-ink-700">
              <span aria-hidden="true" className="size-2 rounded-full bg-emerald-500" />
              Taking on new projects this month
            </p>
            <h1 className="mt-6 text-balance font-display text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.04em] text-ink-950 sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
              Custom software development your customers{" "}
              <span className="text-brand-600">actually enjoy</span> using.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-600">
              {companyConfig.name} is a custom software development company for startups
              and growing businesses. Outsource your website, web app, mobile app or
              business software to one senior team, from the first sketch to launch and beyond.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button conversionEvent="start_project_click" href="/quote" size="lg">
                Get a free quote
              </Button>
              {companyConfig.contact.whatsappHref ? (
                <Button
                  conversionEvent="whatsapp_click"
                  href={companyConfig.contact.whatsappHref}
                  rel="noopener noreferrer"
                  size="lg"
                  target="_blank"
                  variant="outline"
                >
                  Chat on WhatsApp
                </Button>
              ) : (
                <Button href="/portfolio" size="lg" variant="outline">
                  See our work
                </Button>
              )}
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-600" role="list">
              {trustPoints.map((point) => (
                <li className="flex items-center gap-2" key={point}>
                  <svg aria-hidden="true" className="size-4 text-brand-600" fill="none" viewBox="0 0 16 16">
                    <path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative pb-10 lg:pb-14">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-photo)] bg-ink-200">
              <Image
                alt="A product team planning user flows on a whiteboard"
                className="object-cover"
                fetchPriority="high"
                fill
                loading="eager"
                placeholder="blur"
                sizes="(min-width: 1024px) 50vw, 100vw"
                src={planningSession}
              />
            </div>
            <div className="absolute -bottom-2 -left-4 hidden w-[42%] overflow-hidden rounded-xl border-4 border-ink-50 shadow-lg sm:block lg:-left-10">
              <Image
                alt="Hand-drawn website wireframe on paper"
                className="aspect-[4/3] object-cover"
                placeholder="blur"
                sizes="20vw"
                src={wireframeSketch}
              />
            </div>
            <div className="absolute -bottom-2 right-4 max-w-60 rounded-xl border border-ink-200 bg-white p-4 shadow-lg sm:right-6">
              <p className="text-sm font-semibold text-ink-950">Idea → launch</p>
              <p className="mt-1 text-xs leading-5 text-ink-600">
                Design, development, testing and support, handled by one team.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
