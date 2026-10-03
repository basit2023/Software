import type { Metadata } from "next";
import { Button, Container, Heading } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested page could not be found.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="grid min-h-[65vh] place-items-center bg-ink-50 py-20" id="main-content">
      <Container size="narrow">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-brand-700">404 error</p>
          <Heading className="mt-5" level={1} size="xl">This page could not be found</Heading>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink-600">
            The address may be outdated, incomplete, or no longer available. Use one of the verified routes below.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/">Return Home</Button>
            <Button href="/services" variant="outline">Explore Services</Button>
            <Button href="/portfolio" variant="outline">View Portfolio</Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
