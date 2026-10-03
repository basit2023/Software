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

const configuredSiteUrl =
  optionalValue(process.env.SITE_URL) ??
  optionalValue(process.env.VERCEL_PROJECT_PRODUCTION_URL);

function normalizeSiteUrl(value: string | null): string | null {
  if (!value) return null;
  const withProtocol = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(withProtocol).origin;
  } catch {
    return null;
  }
}

export const companyConfig = {
  name: optionalValue(process.env.COMPANY_NAME) ?? "Your Company",
  description: optionalValue(process.env.COMPANY_DESCRIPTION),
  mission: optionalValue(process.env.COMPANY_MISSION),
  siteUrl: normalizeSiteUrl(configuredSiteUrl),
  contact: {
    email: optionalValue(process.env.COMPANY_EMAIL),
    phoneDisplay: optionalValue(process.env.COMPANY_PHONE_DISPLAY),
    phoneHref: optionalValue(process.env.COMPANY_PHONE_HREF),
    whatsappHref: optionalWebUrl(process.env.COMPANY_WHATSAPP_URL),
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

export const isSiteLaunchReady = Boolean(
  companyConfig.siteUrl && companyConfig.name !== "Your Company",
);
