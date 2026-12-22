import "server-only";
import type { LeadRecord } from "@/types/leads";

type IntegrationName = "storage" | "notification" | "crm";

type WebhookConfig = Readonly<{
  url: string | undefined;
  token: string | undefined;
}>;

export class LeadStorageUnavailableError extends Error {
  constructor() {
    super("Lead storage is not configured.");
    this.name = "LeadStorageUnavailableError";
  }
}

function integrationConfig(name: IntegrationName): WebhookConfig {
  const prefix = `LEAD_${name.toUpperCase()}_WEBHOOK`;
  return {
    url: process.env[`${prefix}_URL`]?.trim(),
    token: process.env[`${prefix}_TOKEN`]?.trim(),
  };
}

function validatedWebhookUrl(value: string, name: IntegrationName): string {
  let url: URL;

  try {
    url = new URL(value);
  } catch {
    throw new Error(`${name} integration URL is invalid.`);
  }

  const localDevelopmentUrl =
    process.env.NODE_ENV !== "production" &&
    url.protocol === "http:" &&
    (url.hostname === "localhost" || url.hostname === "127.0.0.1");

  if ((url.protocol !== "https:" && !localDevelopmentUrl) || url.username || url.password) {
    throw new Error(`${name} integration URL is not permitted.`);
  }

  return url.toString();
}

async function deliverToWebhook(
  name: IntegrationName,
  lead: LeadRecord,
  required: boolean,
): Promise<boolean> {
  const config = integrationConfig(name);

  if (!config.url) {
    if (required) throw new LeadStorageUnavailableError();
    return false;
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (config.token) headers.Authorization = `Bearer ${config.token}`;

  const response = await fetch(validatedWebhookUrl(config.url, name), {
    method: "POST",
    headers,
    body: JSON.stringify(lead),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`${name} integration rejected the lead.`);
  }

  return true;
}

const leadKindLabels: Record<LeadRecord["kind"], string> = {
  contact: "Contact form",
  quick: "Website chat",
  quote: "Quote request",
};

const fieldLabels: Record<string, string> = {
  projectDescription: "Project description",
  projectType: "Project type",
  referralSource: "Heard about us via",
  page: "Sent from page",
  ndaRequested: "NDA requested",
};

function labelFor(field: string): string {
  return fieldLabels[field] ?? field.charAt(0).toUpperCase() + field.slice(1);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim() && process.env.LEAD_EMAIL_TO?.trim());
}

/**
 * Sends the lead to the team inbox through Resend (https://resend.com).
 * Needs RESEND_API_KEY and LEAD_EMAIL_TO; LEAD_EMAIL_FROM must use a domain
 * verified in Resend (for example "Codevera Website <leads@codevera.net>").
 */
async function deliverByEmail(lead: LeadRecord): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.LEAD_EMAIL_TO?.split(",").map((v) => v.trim()).filter(Boolean);
  if (!apiKey || !to?.length) return false;

  const from = process.env.LEAD_EMAIL_FROM?.trim() || "Website Leads <onboarding@resend.dev>";
  const entries = Object.entries(lead.data).filter(([, value]) => Boolean(value));
  const name = "name" in lead.data ? lead.data.name : "Website visitor";
  const subject = `New ${leadKindLabels[lead.kind].toLowerCase()} from ${name}`;

  const text = [
    `${leadKindLabels[lead.kind]} received ${lead.submittedAt}`,
    "",
    ...entries.map(([key, value]) => `${labelFor(key)}: ${value}`),
    "",
    `Reference: ${lead.id}`,
  ].join("\n");

  const rows = entries
    .map(
      ([key, value]) =>
        `<tr><td style="padding:6px 12px 6px 0;color:#64748b;vertical-align:top;white-space:nowrap">${escapeHtml(labelFor(key))}</td><td style="padding:6px 0;color:#0f172a;white-space:pre-wrap">${escapeHtml(String(value))}</td></tr>`,
    )
    .join("");
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px"><h2 style="margin:0 0 12px">${escapeHtml(subject)}</h2><table>${rows}</table><p style="color:#94a3b8;font-size:12px">Reference ${lead.id} &middot; reply to this email to answer the client directly.</p></div>`;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to,
      subject,
      text,
      html,
      reply_to: "email" in lead.data ? lead.data.email : undefined,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    // Resend explains the problem in the body, e.g. an unverified domain.
    const detail = (await response.text().catch(() => "")).slice(0, 300);
    throw new Error(`Resend rejected the email (HTTP ${response.status}): ${detail}`);
  }

  return true;
}

export async function deliverLead(lead: LeadRecord): Promise<void> {
  const storageConfigured = Boolean(integrationConfig("storage").url);

  if (!storageConfigured && !emailConfigured()) {
    throw new LeadStorageUnavailableError();
  }

  // At least one durable channel (storage webhook or team inbox) must accept
  // the lead before the visitor sees a success message.
  const [stored, emailed] = await Promise.allSettled([
    storageConfigured ? deliverToWebhook("storage", lead, true) : Promise.resolve(false),
    deliverByEmail(lead),
  ]);

  const delivered =
    (stored.status === "fulfilled" && stored.value) ||
    (emailed.status === "fulfilled" && emailed.value);

  if (!delivered) {
    const reasons = [stored, emailed]
      .filter((result): result is PromiseRejectedResult => result.status === "rejected")
      .map((result) => (result.reason instanceof Error ? result.reason.message : String(result.reason)));
    throw new Error(`No delivery channel accepted the lead. ${reasons.join(" | ")}`);
  }

  // Notification and CRM delivery are optional extension points.
  await Promise.allSettled([
    deliverToWebhook("notification", lead, false),
    deliverToWebhook("crm", lead, false),
  ]);
}
