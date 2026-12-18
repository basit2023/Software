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
          <p className="text-sm font-medium text-brand-700">404</p>
          <Heading className="mt-5" level={1} size="xl">Sorry, we can&rsquo;t find that page</Heading>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-ink-600">
            It may have moved, or the link may be mistyped. Try one of these instead, or use the chat button to ask us directly.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button href="/">Go to homepage</Button>
            <Button href="/services" variant="outline">Our services</Button>
            <Button href="/portfolio" variant="outline">Our work</Button>
          </div>
        </div>
      </Container>
    </main>
  );
}
