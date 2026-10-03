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

export async function deliverLead(lead: LeadRecord): Promise<void> {
  // Durable storage is required before the visitor receives a success response.
  await deliverToWebhook("storage", lead, true);

  // Notification and CRM delivery are optional extension points. A stored lead
  // remains successful even if a secondary integration is temporarily unavailable.
  await Promise.allSettled([
    deliverToWebhook("notification", lead, false),
    deliverToWebhook("crm", lead, false),
  ]);
}
