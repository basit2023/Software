import { companyConfig } from "@/config/company";
import { ContactWidgetPanel } from "./contact-widget-panel";

/**
 * Floating "Chat with us" launcher shown on every page. Contact details are
 * read on the server (they are not NEXT_PUBLIC_ values) and passed down.
 */
export function ContactWidget() {
  const { contact, name, responseTime } = companyConfig;

  return (
    <ContactWidgetPanel
      companyName={name}
      email={contact.email}
      phoneDisplay={contact.phoneDisplay}
      phoneHref={contact.phoneHref}
      responseTime={responseTime}
      whatsappHref={contact.whatsappHref}
    />
  );
}
