import { Container } from "@/components/ui";
import { homeTechnologies } from "@/data/home";

export function TechnologyStrip() {
  return (
    <section aria-labelledby="trusted-stack" className="border-b border-ink-200 bg-white py-7">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <h2
            className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-500"
            id="trusted-stack"
          >
            Core technology stack
          </h2>
          <ul className="flex flex-wrap gap-x-8 gap-y-3" role="list">
            {homeTechnologies.map((technology) => (
              <li className="font-semibold text-ink-800" key={technology.name}>
                {technology.name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
