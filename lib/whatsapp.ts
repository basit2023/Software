/**
 * Builds a wa.me chat link from a plain number such as "+92 300 1234567".
 * An optional prefilled message opens the chat with text already typed.
 */
export function whatsappChatUrl(number: string, message?: string): string {
  const digits = number.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Adds a prefilled message to a wa.me / api.whatsapp.com link when possible. */
export function withWhatsappMessage(href: string, message: string): string {
  try {
    const url = new URL(href);
    const isWhatsapp = ["wa.me", "api.whatsapp.com"].includes(url.hostname);
    if (!isWhatsapp || url.searchParams.has("text")) return href;
    url.searchParams.set("text", message);
    return url.toString();
  } catch {
    return href;
  }
}
