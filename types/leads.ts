export type LeadKind = "contact" | "quote" | "quick";

export type ContactLeadInput = Readonly<{
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}>;

export type QuickLeadInput = Readonly<{
  name: string;
  email: string;
  phone: string;
  message: string;
  page: string;
}>;

export type QuoteLeadInput = Readonly<{
  name: string;
  email: string;
  phone: string;
  whatsapp: string;
  company: string;
  country: string;
  projectType: string;
  budget: string;
  timeline: string;
  projectDescription: string;
  referralSource: string;
  ndaRequested: string;
}>;

export type LeadInput = ContactLeadInput | QuoteLeadInput | QuickLeadInput;

export type LeadRecord = Readonly<{
  id: string;
  kind: LeadKind;
  submittedAt: string;
  source: "website";
  data: LeadInput;
}>;

export type LeadFieldErrors = Readonly<Record<string, string>>;

export type LeadFormState = Readonly<{
  status: "idle" | "success" | "validation_error" | "rate_limited" | "error";
  message: string;
  fieldErrors?: LeadFieldErrors;
  submissionId?: string;
}>;
