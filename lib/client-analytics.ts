import type {
  AnalyticsEventDetails,
  ConversionEvent,
} from "@/types/analytics";

type AnalyticsQueueFunction = ((...args: unknown[]) => void) & {
  q?: unknown[][];
};

declare global {
  interface Window {
    clarity?: AnalyticsQueueFunction;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const trackedEvents = new Set<ConversionEvent>([
  "contact_form_submit",
  "quote_form_submit",
  "quick_message_submit",
  "chat_widget_open",
  "whatsapp_click",
  "phone_click",
  "email_click",
  "start_project_click",
  "request_quote_click",
  "portfolio_view",
  "service_view",
]);

export const linkTypes: Partial<
  Record<ConversionEvent, AnalyticsEventDetails["link_type"]>
> = {
  email_click: "email",
  phone_click: "phone",
  request_quote_click: "quote",
  start_project_click: "project",
  whatsapp_click: "whatsapp",
};

export function isConversionEvent(value: string): value is ConversionEvent {
  return trackedEvents.has(value as ConversionEvent);
}

function getGtag() {
  window.dataLayer ??= [];
  window.gtag ??= function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  return window.gtag;
}

function getClarity() {
  window.clarity ??= function clarity(...args: unknown[]) {
    window.clarity!.q ??= [];
    window.clarity!.q?.push(args);
  };
  return window.clarity;
}

export function trackConversion(
  event: ConversionEvent,
  details: AnalyticsEventDetails = {},
) {
  if (!trackedEvents.has(event)) return;

  const payload = { event, ...details };
  getGtag()("event", event, details);
  getClarity()("event", event);
  window.dispatchEvent(new CustomEvent("site:conversion", { detail: payload }));
}
