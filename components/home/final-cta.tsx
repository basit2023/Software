import { Button, CTA } from "@/components/ui";
import { companyConfig } from "@/config/company";

export function FinalCTA() {
  return (
    <CTA
      actions={
        <>
          <Button conversionEvent="start_project_click" href="/quote" size="lg">Start Your Project</Button>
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
      description="Share the goal, users, and constraints behind your idea. The next step is to turn them into a clear, responsible project plan."
      eyebrow="Ready to start?"
      title="Let’s Build Your Project"
    />
  );
}
