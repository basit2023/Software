import { Container, Heading, Section } from "@/components/ui";
import type { Testimonial } from "@/data/home";

type TestimonialsSectionProps = Readonly<{
  testimonials: readonly Testimonial[];
}>;

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (testimonials.length === 0) {
    return null;
  }

  return (
    <Section aria-labelledby="testimonials-heading">
      <Container>
        <Heading id="testimonials-heading" level={2} size="lg">
          What clients say
        </Heading>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <figure className="rounded-card border border-ink-200 p-6" key={`${testimonial.name}-${testimonial.company}`}>
              <blockquote className="text-ink-700">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-5 text-sm">
                <span className="block font-semibold text-ink-900">{testimonial.name}</span>
                <span className="text-ink-500">{testimonial.role}, {testimonial.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
