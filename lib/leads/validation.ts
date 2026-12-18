import type {
  ContactLeadInput,
  QuickLeadInput,
  LeadFieldErrors,
  QuoteLeadInput,
} from "@/types/leads";
import {
  budgetOptions,
  projectTypeOptions,
  referralSourceOptions,
  timelineOptions,
} from "@/data/lead-forms";

type ValidationResult<T> =
  | Readonly<{ success: true; data: T }>
  | Readonly<{ success: false; errors: LeadFieldErrors }>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[+\d][\d\s().-]{5,24}$/;

function text(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function multilineText(value: unknown): string {
  return typeof value === "string" ? value.trim().replace(/\r\n/g, "\n") : "";
}

function required(
  errors: Record<string, string>,
  field: string,
  value: string,
  label: string,
  minimum = 1,
) {
  if (!value) {
    errors[field] = `${label} is required.`;
  } else if (value.length < minimum) {
    errors[field] = `${label} must be at least ${minimum} characters.`;
  }
}

function maximum(
  errors: Record<string, string>,
  field: string,
  value: string,
  limit: number,
  label: string,
) {
  if (value.length > limit) {
    errors[field] = `${label} must be ${limit} characters or fewer.`;
  }
}

function contactDetails(
  errors: Record<string, string>,
  email: string,
  phoneFields: ReadonlyArray<readonly [string, string]>,
) {
  if (!emailPattern.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  for (const [field, value] of phoneFields) {
    if (value && !phonePattern.test(value)) {
      errors[field] = "Enter a valid international phone number.";
    }
  }
}

function permittedOption(
  errors: Record<string, string>,
  field: string,
  value: string,
  options: readonly string[],
  label: string,
) {
  if (value && !options.includes(value)) {
    errors[field] = `Select a valid ${label.toLowerCase()}.`;
  }
}

export function validateContactLead(
  values: Record<string, unknown>,
): ValidationResult<ContactLeadInput> {
  const data: ContactLeadInput = {
    name: text(values.name),
    email: text(values.email).toLowerCase(),
    phone: text(values.phone),
    subject: text(values.subject),
    message: multilineText(values.message),
  };
  const errors: Record<string, string> = {};

  required(errors, "name", data.name, "Name", 2);
  required(errors, "email", data.email, "Email");
  required(errors, "subject", data.subject, "Subject", 3);
  required(errors, "message", data.message, "Message", 20);
  maximum(errors, "name", data.name, 100, "Name");
  maximum(errors, "email", data.email, 254, "Email");
  maximum(errors, "phone", data.phone, 25, "Phone");
  maximum(errors, "subject", data.subject, 150, "Subject");
  maximum(errors, "message", data.message, 3000, "Message");
  contactDetails(errors, data.email, [["phone", data.phone]]);

  return Object.keys(errors).length > 0
    ? { success: false, errors }
    : { success: true, data };
}

export function validateQuickLead(
  values: Record<string, unknown>,
): ValidationResult<QuickLeadInput> {
  const data: QuickLeadInput = {
    name: text(values.name),
    email: text(values.email).toLowerCase(),
    phone: text(values.phone),
    message: multilineText(values.message),
    page: text(values.page).slice(0, 200),
  };
  const errors: Record<string, string> = {};

  required(errors, "name", data.name, "Name", 2);
  required(errors, "email", data.email, "Email");
  required(errors, "message", data.message, "Message", 5);
  maximum(errors, "name", data.name, 100, "Name");
  maximum(errors, "email", data.email, 254, "Email");
  maximum(errors, "phone", data.phone, 25, "Phone");
  maximum(errors, "message", data.message, 2000, "Message");
  contactDetails(errors, data.email, [["phone", data.phone]]);

  return Object.keys(errors).length > 0
    ? { success: false, errors }
    : { success: true, data };
}

export function validateQuoteLead(
  values: Record<string, unknown>,
): ValidationResult<QuoteLeadInput> {
  const data: QuoteLeadInput = {
    name: text(values.name),
    email: text(values.email).toLowerCase(),
    phone: text(values.phone),
    whatsapp: text(values.whatsapp),
    company: text(values.company),
    country: text(values.country),
    projectType: text(values.projectType),
    budget: text(values.budget),
    timeline: text(values.timeline),
    projectDescription: multilineText(values.projectDescription),
    referralSource: text(values.referralSource),
    ndaRequested: values.ndaRequested === "yes" ? "Yes" : "",
  };
  const errors: Record<string, string> = {};

  required(errors, "name", data.name, "Name", 2);
  required(errors, "email", data.email, "Email");
  required(errors, "country", data.country, "Country", 2);
  required(errors, "projectType", data.projectType, "Project type");
  required(errors, "budget", data.budget, "Budget");
  required(errors, "timeline", data.timeline, "Timeline");
  required(
    errors,
    "projectDescription",
    data.projectDescription,
    "Project description",
    30,
  );
  required(errors, "referralSource", data.referralSource, "Referral source");
  permittedOption(
    errors,
    "projectType",
    data.projectType,
    projectTypeOptions,
    "Project type",
  );
  permittedOption(errors, "budget", data.budget, budgetOptions, "Budget");
  permittedOption(errors, "timeline", data.timeline, timelineOptions, "Timeline");
  permittedOption(
    errors,
    "referralSource",
    data.referralSource,
    referralSourceOptions,
    "Referral source",
  );

  maximum(errors, "name", data.name, 100, "Name");
  maximum(errors, "email", data.email, 254, "Email");
  maximum(errors, "phone", data.phone, 25, "Phone");
  maximum(errors, "whatsapp", data.whatsapp, 25, "WhatsApp");
  maximum(errors, "company", data.company, 150, "Company");
  maximum(errors, "country", data.country, 100, "Country");
  maximum(errors, "projectType", data.projectType, 100, "Project type");
  maximum(errors, "budget", data.budget, 100, "Budget");
  maximum(errors, "timeline", data.timeline, 100, "Timeline");
  maximum(
    errors,
    "projectDescription",
    data.projectDescription,
    5000,
    "Project description",
  );
  maximum(errors, "referralSource", data.referralSource, 100, "Referral source");
  contactDetails(errors, data.email, [
    ["phone", data.phone],
    ["whatsapp", data.whatsapp],
  ]);

  return Object.keys(errors).length > 0
    ? { success: false, errors }
    : { success: true, data };
}
