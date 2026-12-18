import { Container } from "@/components/ui";
import { homeTechnologies } from "@/data/home";

export function TechnologyStrip() {
  return (
    <section aria-labelledby="trusted-stack" className="border-b border-ink-200 bg-white py-7">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:gap-10">
          <h2
            className="shrink-0 text-sm font-medium text-ink-500"
            id="trusted-stack"
          >
            Technologies we use
          </h2>
          <ul className="flex flex-wrap gap-x-7 gap-y-3" role="list">
            {homeTechnologies.map((technology) => (
              <li className="font-semibold text-ink-800" key={technology.name} title={technology.purpose}>
                {technology.name}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
