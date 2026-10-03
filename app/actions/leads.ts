"use server";

import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { deliverLead, LeadStorageUnavailableError } from "@/lib/leads/delivery";
import { rateLimitLeadSubmission } from "@/lib/leads/rate-limit";
import { validateContactLead, validateQuoteLead } from "@/lib/leads/validation";
import type { LeadFormState, LeadKind, LeadRecord } from "@/types/leads";

const successMessage =
  "Thank you. Your message was received and can now be reviewed.";

function formValues(formData: FormData): Record<string, unknown> {
  return Object.fromEntries(
    [...formData.entries()].filter(([key]) => !key.startsWith("$ACTION_")),
  );
}

function appearsAutomated(values: Record<string, unknown>): boolean {
  if (typeof values.website === "string" && values.website.trim()) return true;

  const startedAt = Number(values.startedAt);
  const elapsed = Date.now() - startedAt;
  return !Number.isFinite(startedAt) || elapsed < 1000 || elapsed > 12 * 60 * 60 * 1000;
}

async function requesterIdentifier(kind: LeadKind): Promise<string> {
  const requestHeaders = await headers();
  const trustProxyHeaders =
    process.env.VERCEL === "1" || process.env.TRUST_PROXY_HEADERS === "true";
  const forwarded = trustProxyHeaders
    ? requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim()
    : null;
  const address =
    forwarded ??
    (trustProxyHeaders ? requestHeaders.get("x-real-ip") : null) ??
    "untrusted-proxy";
  const userAgent = requestHeaders.get("user-agent") ?? "unknown";
  return `${kind}:${address}:${userAgent}`;
}

async function submitLead(
  kind: LeadKind,
  formData: FormData,
): Promise<LeadFormState> {
  const values = formValues(formData);

  // Return a neutral success response to bots without delivering or tracking PII.
  if (appearsAutomated(values)) {
    return { status: "success", message: successMessage };
  }

  const validation =
    kind === "contact" ? validateContactLead(values) : validateQuoteLead(values);

  if (!validation.success) {
    return {
      status: "validation_error",
      message: "Check the highlighted fields and try again.",
      fieldErrors: validation.errors,
    };
  }

  const rateLimit = rateLimitLeadSubmission(await requesterIdentifier(kind));
  if (!rateLimit.allowed) {
    const minutes = Math.max(1, Math.ceil(rateLimit.retryAfterSeconds / 60));
    return {
      status: "rate_limited",
      message: `Too many submissions. Please wait about ${minutes} minute${minutes === 1 ? "" : "s"} before trying again.`,
    };
  }

  const lead: LeadRecord = {
    id: randomUUID(),
    kind,
    submittedAt: new Date().toISOString(),
    source: "website",
    data: validation.data,
  };

  try {
    await deliverLead(lead);
    return {
      status: "success",
      message: successMessage,
      submissionId: lead.id,
    };
  } catch (error) {
    if (error instanceof LeadStorageUnavailableError) {
      return {
        status: "error",
        message:
          "Online submissions are not configured yet. Please use a published direct contact method instead.",
      };
    }

    return {
      status: "error",
      message:
        "Your message could not be delivered right now. Please try again later or use a published direct contact method.",
    };
  }
}

export async function submitContactLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  return submitLead("contact", formData);
}

export async function submitQuoteLead(
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  return submitLead("quote", formData);
}
