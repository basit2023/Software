export type ConversionEvent =
  | "contact_form_submit"
  | "quote_form_submit"
  | "quick_message_submit"
  | "chat_widget_open"
  | "whatsapp_click"
  | "phone_click"
  | "email_click"
  | "start_project_click"
  | "request_quote_click"
  | "portfolio_view"
  | "service_view";

export type AnalyticsEventDetails = Readonly<
  Partial<{
    content_slug: string;
    content_type: "portfolio" | "service";
    form_type: "contact" | "quote" | "quick";
    link_type: "email" | "phone" | "project" | "quote" | "whatsapp";
    page_path: string;
  }>
>;
