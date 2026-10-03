import { Button, CTA } from "@/components/ui";

type ContactCtaProps = Readonly<{
  eyebrow?: string;
  title: string;
  description: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}>;

export function ContactCta({
  eyebrow = "Start a conversation",
  title,
  description,
  secondaryHref,
  secondaryLabel,
}: ContactCtaProps) {
  return (
    <CTA
      actions={
        <>
          <Button href="/contact" size="lg">
            Contact Us
          </Button>
          {secondaryHref && secondaryLabel ? (
            <Button href={secondaryHref} size="lg" variant="inverseOutline">
              {secondaryLabel}
            </Button>
          ) : null}
        </>
      }
      description={description}
      eyebrow={eyebrow}
      title={title}
    />
  );
}
