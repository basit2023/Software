import { whatsappChatUrl } from "@/lib/whatsapp";

function optionalValue(value: string | undefined): string | null {
  const normalized = value?.trim();
  return normalized ? normalized : null;
}

function optionalWebUrl(value: string | undefined): string | null {
  const normalized = optionalValue(value);
  if (!normalized) return null;

  try {
    const url = new URL(normalized);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

/** Production domain. Override with SITE_URL only for a different deployment. */
export const defaultSiteUrl = "https://codevera.net";

const configuredSiteUrl = optionalValue(process.env.SITE_URL) ?? defaultSiteUrl;

function normalizeSiteUrl(value: string | null): string | null {
  if (!value) return null;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

const whatsappNumber = optionalValue(process.env.COMPANY_WHATSAPP_NUMBER);
const companyName = optionalValue(process.env.COMPANY_NAME) ?? "Codevera";

/** Drops a leading "Codevera |" so titles don't repeat the brand name. */
function taglineWithoutName(value: string | null): string | null {
  if (!value) return null;
  const prefix = new RegExp(`^${companyName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*[|:\\-–—]\\s*`, "i");
  return optionalValue(value.replace(prefix, ""));
}

/** Turns a bare number such as "12" into "within 12 hours". */
function responseTimeText(value: string | null): string | null {
  if (!value) return null;
  return /^\d+$/.test(value) ? `within ${value} hours` : value;
}

export const companyConfig = {
  name: companyName,
  tagline:
    taglineWithoutName(optionalValue(process.env.COMPANY_TAGLINE)) ??
    "Custom Software, Web & Mobile App Development",
  description:
    optionalValue(process.env.COMPANY_DESCRIPTION) ??
    "Codevera is a software development company building custom web applications, mobile apps, SaaS products, AI solutions, and business systems for startups and growing businesses worldwide.",
  /** Promise shown next to contact actions. Keep it to what the team can honour. */
  responseTime:
    responseTimeText(optionalValue(process.env.COMPANY_RESPONSE_TIME)) ?? "within 24 hours",
  mission: optionalValue(process.env.COMPANY_MISSION),
  siteUrl: normalizeSiteUrl(configuredSiteUrl),
  contact: {
    email: optionalValue(process.env.COMPANY_EMAIL),
    phoneDisplay: optionalValue(process.env.COMPANY_PHONE_DISPLAY),
    phoneHref: optionalValue(process.env.COMPANY_PHONE_HREF),
    whatsappNumber,
    whatsappHref:
      optionalWebUrl(process.env.COMPANY_WHATSAPP_URL) ??
      (whatsappNumber ? whatsappChatUrl(whatsappNumber) : null),
    location: optionalValue(process.env.COMPANY_LOCATION),
    mapsHref: optionalWebUrl(process.env.COMPANY_MAPS_URL),
    businessHours: optionalValue(process.env.COMPANY_BUSINESS_HOURS),
  },
  social: {
    linkedIn: optionalWebUrl(process.env.COMPANY_LINKEDIN_URL),
    facebook: optionalWebUrl(process.env.COMPANY_FACEBOOK_URL),
    instagram: optionalWebUrl(process.env.COMPANY_INSTAGRAM_URL),
    github: optionalWebUrl(process.env.COMPANY_GITHUB_URL),
  },
} as const;

/**
 * Search engines may index the site everywhere except Vercel preview builds,
 * or when NO_INDEX=true is set (for staging copies).
 */
export const isSiteLaunchReady = Boolean(
  companyConfig.siteUrl &&
    process.env.VERCEL_ENV !== "preview" &&
    process.env.NO_INDEX !== "true",
);
