import { Container, Heading } from "@/components/ui";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import { PageStructuredData } from "@/components/seo/page-structured-data";

type InteriorPageHeroProps = Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  path: string;
  schemaTitle: string;
  breadcrumbLabel?: string;
}>;

export function InteriorPageHero({
  eyebrow,
  title,
  description,
  path,
  schemaTitle,
  breadcrumbLabel = eyebrow,
}: InteriorPageHeroProps) {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: breadcrumbLabel },
  ] as const;

  return (
    <>
      <PageStructuredData breadcrumbs={breadcrumbs} description={description} path={path} title={schemaTitle} />
      <header className="bg-ink-950 py-16 text-white sm:py-20 lg:py-24">
        <Container>
          <Breadcrumbs inverse items={breadcrumbs} />
          <div className="mt-8 max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-300">
            {eyebrow}
          </p>
          <Heading className="mt-5" level={1} size="xl">
            {title}
          </Heading>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-ink-300 sm:text-xl">
            {description}
          </p>
          </div>
        </Container>
      </header>
    </>
  );
}
