function optionalValue(value: string | undefined) {
  const normalized = value?.trim();
  return normalized || null;
}

function publicId(value: string | undefined, pattern: RegExp) {
  const normalized = optionalValue(value);
  return normalized && pattern.test(normalized) ? normalized : null;
}

export const analyticsConfig = {
  gaMeasurementId: publicId(
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
    /^G-[A-Z0-9]+$/i,
  ),
  clarityProjectId: publicId(
    process.env.NEXT_PUBLIC_MICROSOFT_CLARITY_PROJECT_ID,
    /^[a-z0-9]+$/i,
  ),
  googleSiteVerification: optionalValue(process.env.GOOGLE_SITE_VERIFICATION),
} as const;
