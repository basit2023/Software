"use client";

import type { FormEvent, ReactNode } from "react";
import { useActionState, useEffect, useRef } from "react";
import { submitContactLead, submitQuoteLead } from "@/app/actions/leads";
import { Button } from "@/components/ui";
import {
  budgetOptions,
  projectTypeOptions,
  referralSourceOptions,
  timelineOptions,
} from "@/data/lead-forms";
import { trackConversion } from "@/lib/client-analytics";
import { HONEYPOT_FIELD } from "@/lib/leads/honeypot";
import type { LeadFormState, LeadKind } from "@/types/leads";

const initialState: LeadFormState = { status: "idle", message: "" };
const controlClasses =
  "mt-2 min-h-12 w-full rounded-lg border border-ink-300 bg-white px-3.5 py-2.5 text-ink-950 shadow-sm outline-none transition-colors placeholder:text-ink-400 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 aria-invalid:border-red-500 aria-invalid:ring-red-100";

type FieldProps = Readonly<{
  id: string;
  label: string;
  children: ReactNode;
  error?: string;
  hint?: string;
  required?: boolean;
}>;

function Field({ id, label, children, error, hint, required = false }: FieldProps) {
  const descriptionId = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div>
      <label className="text-sm font-semibold text-ink-800" htmlFor={id}>
        {label}
        {required ? <span aria-hidden="true" className="ml-1 text-brand-700">*</span> : null}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm text-red-700" id={descriptionId}>{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs leading-5 text-ink-500" id={descriptionId}>{hint}</p>
      ) : null}
    </div>
  );
}

type SelectFieldProps = Readonly<{
  id: string;
  label: string;
  options: readonly string[];
  error?: string;
  required?: boolean;
}>;

function SelectField({ id, label, options, error, required = false }: SelectFieldProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <Field error={error} id={id} label={label} required={required}>
      <select
        aria-describedby={errorId}
        aria-invalid={Boolean(error)}
        className={controlClasses}
        defaultValue=""
        id={id}
        name={id}
        required={required}
      >
        <option disabled value="">Select an option</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </Field>
  );
}

function SpamFields() {
  return (
    <div aria-hidden="true" className="absolute -left-[10000px] top-auto size-px overflow-hidden">
      <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
      <input autoComplete="off" data-1p-ignore data-lpignore="true" id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} tabIndex={-1} type="text" />
      {/* Filled in the browser on submit; see useLeadFormState. */}
      <input defaultValue="" name="startedAt" type="hidden" />
    </div>
  );
}

function FormStatus({ state }: Readonly<{ state: LeadFormState }>) {
  if (state.status === "idle") return null;
  const successful = state.status === "success";

  return (
    <div
      aria-live="polite"
      className={`rounded-lg border px-4 py-3 text-sm ${
        successful
          ? "border-emerald-200 bg-emerald-50 text-emerald-900"
          : "border-red-200 bg-red-50 text-red-900"
      }`}
      role={successful ? "status" : "alert"}
    >
      {state.message}
    </div>
  );
}

function useLeadFormState(
  kind: LeadKind,
  action: typeof submitContactLead | typeof submitQuoteLead,
) {
  const [state, formAction, pending] = useActionState(action, initialState);
  // When the visitor opened the form, measured in their browser. A value
  // set during rendering would be the build time on these pre-built pages.
  const openedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const trackedSubmission = useRef<string | undefined>(undefined);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status !== "success") return;

    formRef.current?.reset();
    if (state.submissionId && trackedSubmission.current !== state.submissionId) {
      trackedSubmission.current = state.submissionId;
      trackConversion(
        kind === "contact" ? "contact_form_submit" : "quote_form_submit",
        { form_type: kind },
      );
    }
  }, [kind, state.status, state.submissionId]);

  function handleClientValidation(event: FormEvent<HTMLFormElement>) {
    if (!event.currentTarget.checkValidity()) {
      event.preventDefault();
      event.currentTarget.reportValidity();
      return;
    }
    const field = event.currentTarget.elements.namedItem("startedAt");
    if (field instanceof HTMLInputElement) field.value = String(openedAt.current);
  }

  return { state, formAction, pending, formRef, handleClientValidation };
}

function RequiredNote() {
  return (
    <p className="text-xs text-ink-500">
      Fields marked <span aria-hidden="true">*</span><span className="sr-only">with an asterisk</span> are required.
    </p>
  );
}

export function ContactForm() {
  const {
    state,
    formAction,
    pending,
    formRef,
    handleClientValidation,
  } = useLeadFormState("contact", submitContactLead);
  const errors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      className="relative space-y-6"
      data-clarity-mask="true"
      onSubmit={handleClientValidation}
      ref={formRef}
    >
      <SpamFields />
      <RequiredNote />
      <div className="grid gap-6 sm:grid-cols-2">
        <Field error={errors.name} id="name" label="Name" required>
          <input aria-describedby={errors.name ? "name-error" : undefined} aria-invalid={Boolean(errors.name)} autoComplete="name" className={controlClasses} id="name" maxLength={100} minLength={2} name="name" required type="text" />
        </Field>
        <Field error={errors.email} id="email" label="Email" required>
          <input aria-describedby={errors.email ? "email-error" : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" className={controlClasses} id="email" maxLength={254} name="email" required type="email" />
        </Field>
        <Field error={errors.phone} hint="Optional. Include the country code." id="phone" label="Phone">
          <input aria-describedby={errors.phone ? "phone-error" : "phone-hint"} aria-invalid={Boolean(errors.phone)} autoComplete="tel" className={controlClasses} id="phone" inputMode="tel" maxLength={25} name="phone" type="tel" />
        </Field>
        <Field error={errors.subject} id="subject" label="Subject" required>
          <input aria-describedby={errors.subject ? "subject-error" : undefined} aria-invalid={Boolean(errors.subject)} className={controlClasses} id="subject" maxLength={150} minLength={3} name="subject" required type="text" />
        </Field>
      </div>
      <Field error={errors.message} hint="Please avoid sharing passwords, API keys, or other secrets." id="message" label="Message" required>
        <textarea aria-describedby={errors.message ? "message-error" : "message-hint"} aria-invalid={Boolean(errors.message)} className={`${controlClasses} min-h-40 resize-y`} id="message" maxLength={3000} minLength={20} name="message" required rows={6} />
      </Field>
      <FormStatus state={state} />
      <Button disabled={pending} size="lg" type="submit">
        {pending ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}

export function QuoteForm() {
  const {
    state,
    formAction,
    pending,
    formRef,
    handleClientValidation,
  } = useLeadFormState("quote", submitQuoteLead);
  const errors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      className="relative space-y-7"
      data-clarity-mask="true"
      onSubmit={handleClientValidation}
      ref={formRef}
    >
      <SpamFields />
      <RequiredNote />
      <fieldset>
        <legend className="text-lg font-bold text-ink-950">Your details</legend>
        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <Field error={errors.name} id="name" label="Name" required>
            <input aria-describedby={errors.name ? "name-error" : undefined} aria-invalid={Boolean(errors.name)} autoComplete="name" className={controlClasses} id="name" maxLength={100} minLength={2} name="name" required type="text" />
          </Field>
          <Field error={errors.email} id="email" label="Email" required>
            <input aria-describedby={errors.email ? "email-error" : undefined} aria-invalid={Boolean(errors.email)} autoComplete="email" className={controlClasses} id="email" maxLength={254} name="email" required type="email" />
          </Field>
          <Field error={errors.phone} hint="Optional. Include the country code." id="phone" label="Phone">
            <input aria-describedby={errors.phone ? "phone-error" : "phone-hint"} aria-invalid={Boolean(errors.phone)} autoComplete="tel" className={controlClasses} id="phone" inputMode="tel" maxLength={25} name="phone" type="tel" />
          </Field>
          <Field error={errors.whatsapp} hint="Optional. Include the country code." id="whatsapp" label="WhatsApp">
            <input aria-describedby={errors.whatsapp ? "whatsapp-error" : "whatsapp-hint"} aria-invalid={Boolean(errors.whatsapp)} autoComplete="tel" className={controlClasses} id="whatsapp" inputMode="tel" maxLength={25} name="whatsapp" type="tel" />
          </Field>
          <Field error={errors.company} hint="Optional." id="company" label="Company">
            <input aria-describedby={errors.company ? "company-error" : "company-hint"} aria-invalid={Boolean(errors.company)} autoComplete="organization" className={controlClasses} id="company" maxLength={150} name="company" type="text" />
          </Field>
          <Field error={errors.country} id="country" label="Country" required>
            <input aria-describedby={errors.country ? "country-error" : undefined} aria-invalid={Boolean(errors.country)} autoComplete="country-name" className={controlClasses} id="country" maxLength={100} minLength={2} name="country" required type="text" />
          </Field>
        </div>
      </fieldset>

      <fieldset className="border-t border-ink-200 pt-7">
        <legend className="text-lg font-bold text-ink-950">Project details</legend>
        <div className="mt-5 grid gap-6 sm:grid-cols-2">
          <SelectField error={errors.projectType} id="projectType" label="Project type" options={projectTypeOptions} required />
          <SelectField error={errors.budget} id="budget" label="Budget" options={budgetOptions} required />
          <SelectField error={errors.timeline} id="timeline" label="Timeline" options={timelineOptions} required />
          <SelectField error={errors.referralSource} id="referralSource" label="How did you hear about us?" options={referralSourceOptions} required />
        </div>
        <div className="mt-6">
          <Field error={errors.projectDescription} hint="Describe the goal, users, essential features, integrations, and any known constraints. Do not include secrets." id="projectDescription" label="Project description" required>
            <textarea aria-describedby={errors.projectDescription ? "projectDescription-error" : "projectDescription-hint"} aria-invalid={Boolean(errors.projectDescription)} className={`${controlClasses} min-h-48 resize-y`} id="projectDescription" maxLength={5000} minLength={30} name="projectDescription" required rows={8} />
          </Field>
        </div>
      </fieldset>

      <label className="flex items-start gap-3 rounded-lg border border-ink-200 bg-ink-50 p-4 text-sm text-ink-700" htmlFor="ndaRequested">
        <input className="mt-0.5 size-4 accent-brand-600" id="ndaRequested" name="ndaRequested" type="checkbox" value="yes" />
        <span>
          <span className="font-semibold text-ink-900">Sign an NDA first.</span>{" "}
          We will send a non-disclosure agreement before discussing your project details. No obligation.
        </span>
      </label>

      <FormStatus state={state} />
      <Button conversionEvent="request_quote_click" disabled={pending} size="lg" type="submit">
        {pending ? "Submitting…" : "Request a Quote"}
      </Button>
    </form>
  );
}
