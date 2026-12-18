import { Button, CTA } from "@/components/ui";
import { companyConfig } from "@/config/company";

export function FinalCTA() {
  return (
    <CTA
      actions={
        <>
          <Button conversionEvent="start_project_click" href="/quote" size="lg">Get a Free Quote</Button>
          <Button href="/contact" size="lg" variant="inverseOutline">Contact Us</Button>
          {companyConfig.contact.whatsappHref ? (
            <Button
              conversionEvent="whatsapp_click"
              href={companyConfig.contact.whatsappHref}
              rel="noopener noreferrer"
              size="lg"
              target="_blank"
              variant="ghostInverse"
            >
              WhatsApp
            </Button>
          ) : null}
        </>
      }
      description={`Share your idea and we will reply ${companyConfig.responseTime} with next steps, a rough timeline and a cost estimate. No commitment required.`}
      eyebrow="Ready to start?"
      title="Let’s Build Your Project"
    />
  );
}
