"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useActionState, useEffect, useId, useRef, useState } from "react";
import { submitQuickLead } from "@/app/actions/leads";
import { trackConversion } from "@/lib/client-analytics";
import { cn } from "@/lib/utils";
import { withWhatsappMessage } from "@/lib/whatsapp";
import type { LeadFormState } from "@/types/leads";

type ContactWidgetPanelProps = Readonly<{
  companyName: string;
  responseTime: string;
  email: string | null;
  phoneDisplay: string | null;
  phoneHref: string | null;
  whatsappHref: string | null;
}>;

const initialState: LeadFormState = { status: "idle", message: "" };

const inputClasses =
  "w-full rounded-lg border border-ink-300 bg-white px-3 py-2.5 text-sm text-ink-950 outline-none transition-colors placeholder:text-ink-400 focus:border-brand-500 focus:ring-3 focus:ring-brand-100 aria-invalid:border-red-500";

function ChatIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path
        d="M4.5 6.75A2.25 2.25 0 0 1 6.75 4.5h10.5a2.25 2.25 0 0 1 2.25 2.25v7.5a2.25 2.25 0 0 1-2.25 2.25H10l-4.2 3.15a.5.5 0 0 1-.8-.4V16.5h-.25a.25.25 0 0 1-.25-.25v-9.5Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.75"
      />
      <path d="M8.5 9.5h7M8.5 12.5h4.5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.75" />
    </svg>
  );
}

function CloseIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function WhatsAppIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.5A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3.07.89.9-2.98-.2-.31a8.22 8.22 0 1 1 6.87 3.73Zm4.5-6.15c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06a6.73 6.73 0 0 1-3.37-2.94c-.25-.44.25-.41.72-1.35.08-.16.04-.3-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3 2.74 2.74 0 0 0-.86 2.04 4.76 4.76 0 0 0 1 2.53 10.9 10.9 0 0 0 4.17 3.68c1.55.67 2.16.73 2.94.61.47-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export function ContactWidgetPanel({
  companyName,
  responseTime,
  email,
  phoneDisplay,
  phoneHref,
  whatsappHref,
}: ContactWidgetPanelProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [startedAt, setStartedAt] = useState("");
  const [state, formAction, pending] = useActionState(submitQuickLead, initialState);
  const panelRef = useRef<HTMLDivElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const trackedSubmission = useRef<string | undefined>(undefined);
  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const errors = state.fieldErrors ?? {};

  const whatsappLink = whatsappHref
    ? withWhatsappMessage(
        whatsappHref,
        `Hi ${companyName}, I'd like to discuss a project with your team.`,
      )
    : null;

  // Show a small greeting bubble once per visit, after the visitor has had
  // time to read the page.
  useEffect(() => {
    if (sessionStorage.getItem("contact-widget-teaser")) return;
    const timer = window.setTimeout(() => {
      setTeaser(true);
      sessionStorage.setItem("contact-widget-teaser", "1");
    }, 12000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.querySelector<HTMLElement>("a, input, button")?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    if (state.status !== "success") return;
    formRef.current?.reset();
    if (state.submissionId && trackedSubmission.current !== state.submissionId) {
      trackedSubmission.current = state.submissionId;
      trackConversion("quick_message_submit", { form_type: "quick" });
    }
  }, [state.status, state.submissionId]);

  function toggle() {
    setTeaser(false);
    setOpen((current) => {
      if (!current) {
        trackConversion("chat_widget_open", { page_path: pathname });
        // Spam check: real visitors take more than a second to type a message.
        setStartedAt(Date.now().toString());
      }
      return !current;
    });
  }

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <div
          aria-label={`Contact ${companyName}`}
          className="w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-2xl"
          id={panelId}
          ref={panelRef}
          role="dialog"
        >
          <div className="flex items-start justify-between gap-4 bg-ink-950 px-5 py-4 text-white">
            <div>
              <p className="font-semibold">Talk to the {companyName} team</p>
              <p className="mt-1 flex items-center gap-2 text-xs text-ink-300">
                <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400" />
                We usually reply {responseTime}
              </p>
            </div>
            <button
              aria-label="Close contact panel"
              className="rounded-md p-1 text-ink-300 hover:bg-ink-800 hover:text-white"
              onClick={toggle}
              type="button"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <div className="max-h-[min(70vh,34rem)] space-y-4 overflow-y-auto p-5">
            {whatsappLink ? (
              <a
                className="flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-4 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-[#1ebe5b]"
                data-conversion-event="whatsapp_click"
                href={whatsappLink}
                rel="noopener noreferrer"
                target="_blank"
              >
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp now
              </a>
            ) : null}

            {state.status === "success" ? (
              <div
                aria-live="polite"
                className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                role="status"
              >
                <p className="font-semibold">Message sent ✓</p>
                <p className="mt-1">{state.message}</p>
              </div>
            ) : (
              <form
                action={formAction}
                className="relative space-y-3"
                data-clarity-mask="true"
                ref={formRef}
              >
                <p className="text-sm font-semibold text-ink-800">
                  {whatsappLink ? "Or leave us a quick message" : "Send us a quick message"}
                </p>
                <div aria-hidden="true" className="absolute -left-[10000px] top-auto size-px overflow-hidden">
                  <input autoComplete="off" name="website" tabIndex={-1} type="text" />
                </div>
                <input name="startedAt" type="hidden" value={startedAt} />
                <input name="page" type="hidden" value={pathname} />

                <div>
                  <label className="sr-only" htmlFor={`${baseId}-name`}>Your name</label>
                  <input
                    aria-invalid={Boolean(errors.name)}
                    autoComplete="name"
                    className={inputClasses}
                    id={`${baseId}-name`}
                    maxLength={100}
                    minLength={2}
                    name="name"
                    placeholder="Your name"
                    required
                    type="text"
                  />
                  {errors.name ? <p className="mt-1 text-xs text-red-700">{errors.name}</p> : null}
                </div>
                <div>
                  <label className="sr-only" htmlFor={`${baseId}-email`}>Email address</label>
                  <input
                    aria-invalid={Boolean(errors.email)}
                    autoComplete="email"
                    className={inputClasses}
                    id={`${baseId}-email`}
                    maxLength={254}
                    name="email"
                    placeholder="Email address"
                    required
                    type="email"
                  />
                  {errors.email ? <p className="mt-1 text-xs text-red-700">{errors.email}</p> : null}
                </div>
                <div>
                  <label className="sr-only" htmlFor={`${baseId}-phone`}>Phone or WhatsApp (optional)</label>
                  <input
                    aria-invalid={Boolean(errors.phone)}
                    autoComplete="tel"
                    className={inputClasses}
                    id={`${baseId}-phone`}
                    inputMode="tel"
                    maxLength={25}
                    name="phone"
                    placeholder="Phone / WhatsApp (optional)"
                    type="tel"
                  />
                  {errors.phone ? <p className="mt-1 text-xs text-red-700">{errors.phone}</p> : null}
                </div>
                <div>
                  <label className="sr-only" htmlFor={`${baseId}-message`}>How can we help?</label>
                  <textarea
                    aria-invalid={Boolean(errors.message)}
                    className={cn(inputClasses, "min-h-24 resize-none")}
                    id={`${baseId}-message`}
                    maxLength={2000}
                    minLength={5}
                    name="message"
                    placeholder="Tell us briefly about your project or question…"
                    required
                    rows={3}
                  />
                  {errors.message ? <p className="mt-1 text-xs text-red-700">{errors.message}</p> : null}
                </div>

                {state.status !== "idle" ? (
                  <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-900" role="alert">
                    {state.message}
                  </p>
                ) : null}

                <button
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60"
                  disabled={pending}
                  type="submit"
                >
                  {pending ? "Sending…" : "Send message"}
                </button>
              </form>
            )}

            {phoneHref || email ? (
              <div className="grid grid-cols-2 gap-2 border-t border-ink-100 pt-4 text-sm">
                {phoneHref ? (
                  <a
                    className="rounded-lg border border-ink-200 px-3 py-2 text-center font-medium text-ink-800 hover:border-ink-300 hover:bg-ink-50"
                    data-conversion-event="phone_click"
                    href={`tel:${phoneHref}`}
                    title={phoneDisplay ?? undefined}
                  >
                    📞 Call us
                  </a>
                ) : null}
                {email ? (
                  <a
                    className={cn(
                      "rounded-lg border border-ink-200 px-3 py-2 text-center font-medium text-ink-800 hover:border-ink-300 hover:bg-ink-50",
                      !phoneHref && "col-span-2",
                    )}
                    data-conversion-event="email_click"
                    href={`mailto:${email}`}
                    title={email}
                  >
                    ✉️ Email us
                  </a>
                ) : null}
              </div>
            ) : null}

            <Link
              className="block rounded-lg bg-ink-50 px-4 py-3 text-sm text-ink-700 hover:bg-ink-100"
              data-conversion-event="request_quote_click"
              href="/quote"
              onClick={() => setOpen(false)}
            >
              <span className="font-semibold text-ink-950">Have a defined project?</span>{" "}
              Get a free, detailed quote →
            </Link>
          </div>
        </div>
      ) : teaser ? (
        <button
          className="max-w-64 rounded-2xl rounded-br-sm border border-ink-200 bg-white px-4 py-3 text-left text-sm text-ink-800 shadow-xl"
          onClick={toggle}
          type="button"
        >
          👋 Hi! Planning a website, app or custom software? Ask us anything.
        </button>
      ) : null}

      <button
        aria-controls={open ? panelId : undefined}
        aria-expanded={open}
        className="group inline-flex min-h-14 items-center gap-2.5 rounded-full bg-brand-600 px-5 font-semibold text-white shadow-xl shadow-brand-900/25 transition-colors hover:bg-brand-700"
        onClick={toggle}
        ref={launcherRef}
        type="button"
      >
        {open ? <CloseIcon className="size-6" /> : <ChatIcon className="size-6" />}
        <span className={cn(open && "sr-only")}>{open ? "Close" : "Chat with us"}</span>
        {!open ? (
          <span aria-hidden="true" className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
          </span>
        ) : null}
      </button>
    </div>
  );
}
