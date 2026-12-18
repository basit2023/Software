import { Container } from "@/components/ui";
import { commitments } from "@/data/home";

export function CommitmentsBar() {
  return (
    <section aria-label="Our commitments" className="border-y border-ink-200 bg-white">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {commitments.map((item, index) => (
            <div
              className={`flex flex-col-reverse gap-1 py-7 lg:px-8 ${index > 0 ? "lg:border-l lg:border-ink-200" : ""} ${index % 2 === 1 ? "pl-6 lg:pl-8" : ""} lg:first:pl-0`}
              key={item.label}
            >
              <dt className="text-sm text-ink-600">{item.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink-950">{item.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
