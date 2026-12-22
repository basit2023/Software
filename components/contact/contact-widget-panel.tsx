"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type FormEvent, useActionState, useEffect, useId, useRef, useState } from "react";
import { submitQuickLead } from "@/app/actions/leads";
import { answer, type BotReply, type ChatLink, expandSuggestion, greeting } from "@/lib/chatbot";
import { trackConversion } from "@/lib/client-analytics";
import { HONEYPOT_FIELD } from "@/lib/leads/honeypot";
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

type ChatMessage = Readonly<{
  id: number;
  from: "bot" | "user";
  text: string;
  links?: readonly ChatLink[];
}>;

const initialState: LeadFormState = { status: "idle", message: "" };

/** After this many questions, the team contact options are shown anyway. */
const HANDOFF_AFTER_QUESTIONS = 3;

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

function SendIcon({ className }: Readonly<{ className?: string }>) {
  return (
    <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24">
      <path d="M4 12 20 4l-6 16-2.5-6.5L4 12Z" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.75" />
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
  const context = { companyName, responseTime };
  const firstReply = greeting(context);

  const [open, setOpen] = useState(false);
  const [teaser, setTeaser] = useState(false);
  const [startedAt, setStartedAt] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 0, from: "bot", text: firstReply.text },
  ]);
  const [suggestions, setSuggestions] = useState<readonly string[]>(firstReply.suggestions);
  const [typing, setTyping] = useState(false);
  const [handoff, setHandoff] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState("");
  const [state, formAction, pending] = useActionState(submitQuickLead, initialState);

  const launcherRef = useRef<HTMLButtonElement>(null);
  const chatInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nextId = useRef(1);
  const replyTimer = useRef<number | undefined>(undefined);
  const trackedSubmission = useRef<string | undefined>(undefined);
  const baseId = useId();
  const panelId = `${baseId}-panel`;
  const errors = state.fieldErrors ?? {};

  const userQuestions = messages.filter((message) => message.from === "user").map((message) => message.text);
  const lastQuestion = userQuestions.at(-1);

  const whatsappLink = whatsappHref
    ? withWhatsappMessage(
        whatsappHref,
        lastQuestion
          ? `Hi ${companyName}, I was chatting on your website. My question: ${lastQuestion}`
          : `Hi ${companyName}, I'd like to discuss a project with your team.`,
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

  useEffect(() => () => window.clearTimeout(replyTimer.current), []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        launcherRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    chatInputRef.current?.focus();
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // Keep the newest message in view.
  useEffect(() => {
    const element = scrollRef.current;
    if (element) element.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
  }, [messages, typing, handoff, showForm, state.status]);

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
        if (!startedAt) setStartedAt(Date.now().toString());
      }
      return !current;
    });
  }

  function addMessage(message: Omit<ChatMessage, "id">) {
    const id = nextId.current++;
    setMessages((current) => [...current, { ...message, id }]);
  }

  function ask(question: string) {
    const text = question.trim().slice(0, 300);
    if (!text || typing) return;

    addMessage({ from: "user", text });
    setSuggestions([]);
    setTyping(true);
    const questionCount = userQuestions.length + 1;

    replyTimer.current = window.setTimeout(() => {
      const reply: BotReply = answer(expandSuggestion(text), context);
      addMessage({ from: "bot", text: reply.text, links: reply.links });
      setSuggestions(reply.suggestions);
      if (reply.handoff || questionCount >= HANDOFF_AFTER_QUESTIONS) setHandoff(true);
      setTyping(false);
    }, 550);
  }

  function onChatSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    ask(draft);
    setDraft("");
  }

  const prefilledMessage = userQuestions.length
    ? `Questions from the website chat:\n${userQuestions.map((q) => `- ${q}`).join("\n")}`.slice(0, 1900)
    : "";

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <div
          aria-label={`Chat with ${companyName}`}
          className="flex h-[min(78vh,38rem)] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-2xl"
          id={panelId}
          role="dialog"
        >
          <div className="flex items-start justify-between gap-4 bg-ink-950 px-5 py-4 text-white">
            <div>
              <p className="font-semibold">{companyName} assistant</p>
              <p className="mt-1 flex items-center gap-2 text-xs text-ink-300">
                <span aria-hidden="true" className="size-2 rounded-full bg-emerald-400" />
                The team usually replies {responseTime}
              </p>
            </div>
            <button
              aria-label="Close chat"
              className="rounded-md p-1 text-ink-300 hover:bg-ink-800 hover:text-white"
              onClick={toggle}
              type="button"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-ink-50 p-4" ref={scrollRef}>
            <div aria-live="polite" className="space-y-3">
              {messages.map((message) => (
                <div
                  className={cn("flex", message.from === "user" ? "justify-end" : "justify-start")}
                  key={message.id}
                >
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-6",
                      message.from === "user"
                        ? "rounded-br-sm bg-brand-600 text-white"
                        : "rounded-bl-sm border border-ink-200 bg-white text-ink-800",
                    )}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                    {message.links?.length ? (
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                        {message.links.map((link) => (
                          <Link
                            className="font-semibold text-brand-700 underline-offset-2 hover:underline"
                            href={link.href}
                            key={link.href}
                            onClick={() => setOpen(false)}
                          >
                            {link.label} →
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              ))}

              {typing ? (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm border border-ink-200 bg-white px-4 py-3">
                    <span className="sr-only">The assistant is typing</span>
                    <span aria-hidden="true" className="flex gap-1">
                      <span className="size-1.5 animate-bounce rounded-full bg-ink-400" />
                      <span className="size-1.5 animate-bounce rounded-full bg-ink-400 [animation-delay:150ms]" />
                      <span className="size-1.5 animate-bounce rounded-full bg-ink-400 [animation-delay:300ms]" />
                    </span>
                  </div>
                </div>
              ) : null}
            </div>

            {suggestions.length && !typing ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {suggestions.map((suggestion) => (
                  <button
                    className="rounded-full border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-700 transition-colors hover:border-brand-400 hover:bg-brand-50"
                    key={suggestion}
                    onClick={() => ask(suggestion)}
                    type="button"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            ) : null}

            {handoff ? (
              <div className="space-y-3 rounded-xl border border-ink-200 bg-white p-4">
                <p className="text-sm font-semibold text-ink-950">Talk to the {companyName} team</p>

                {whatsappLink ? (
                  <a
                    className="flex min-h-11 items-center justify-center gap-2.5 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1ebe5b]"
                    data-conversion-event="whatsapp_click"
                    href={whatsappLink}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <WhatsAppIcon className="size-5" />
                    Continue on WhatsApp
                  </a>
                ) : null}

                {state.status === "success" ? (
                  <div
                    aria-live="polite"
                    className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900"
                    role="status"
                  >
                    <p className="font-semibold">Message sent ✓</p>
                    <p className="mt-1">{state.message}</p>
                  </div>
                ) : showForm ? (
                  <form
                    action={formAction}
                    className="relative space-y-2.5"
                    data-clarity-mask="true"
                    ref={formRef}
                  >
                    <div aria-hidden="true" className="absolute -left-[10000px] top-auto size-px overflow-hidden">
                      <input autoComplete="off" data-1p-ignore data-lpignore="true" name={HONEYPOT_FIELD} tabIndex={-1} type="text" />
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
                        defaultValue={prefilledMessage}
                        id={`${baseId}-message`}
                        maxLength={2000}
                        minLength={5}
                        name="message"
                        placeholder="Tell us briefly about your project or question…"
                        required
                        rows={4}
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
                ) : (
                  <button
                    className="inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-ink-300 px-4 py-2.5 text-sm font-semibold text-ink-800 hover:bg-ink-50"
                    onClick={() => setShowForm(true)}
                    type="button"
                  >
                    Leave a message instead
                  </button>
                )}

                {phoneHref || email ? (
                  <div className="grid grid-cols-2 gap-2 text-sm">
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
                  className="block text-center text-sm font-semibold text-brand-700 hover:underline"
                  data-conversion-event="request_quote_click"
                  href="/quote"
                  onClick={() => setOpen(false)}
                >
                  Or get a free, detailed quote →
                </Link>
              </div>
            ) : null}
          </div>

          <div className="border-t border-ink-200 bg-white p-3">
            <form className="flex items-center gap-2" onSubmit={onChatSubmit}>
              <label className="sr-only" htmlFor={`${baseId}-chat`}>Type your question</label>
              <input
                autoComplete="off"
                className={cn(inputClasses, "py-2")}
                id={`${baseId}-chat`}
                maxLength={300}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type your question…"
                ref={chatInputRef}
                type="text"
                value={draft}
              />
              <button
                aria-label="Send question"
                className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50"
                disabled={!draft.trim() || typing}
                type="submit"
              >
                <SendIcon className="size-5" />
              </button>
            </form>
            {!handoff ? (
              <button
                className="mt-2 w-full text-center text-xs font-medium text-ink-500 hover:text-ink-800"
                onClick={() => setHandoff(true)}
                type="button"
              >
                Prefer a real person? Contact the team
              </button>
            ) : null}
          </div>
        </div>
      ) : teaser ? (
        <button
          className="max-w-64 rounded-2xl rounded-br-sm border border-ink-200 bg-white px-4 py-3 text-left text-sm text-ink-800 shadow-xl"
          onClick={toggle}
          type="button"
        >
          👋 Hi! Planning a website, app or custom software? Ask me anything.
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
