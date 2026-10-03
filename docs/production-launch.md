# Production launch runbook

This document is the release gate for the public website. Do not remove the
site-wide `noindex` safeguard or publish the sitemap until the real production
identity and canonical origin are configured.

## 1. Required production configuration

Set these values in the hosting provider's **Production** environment. Do not
commit `.env.local` or real secrets to source control.

### Launch identity and canonical origin

| Variable | Requirement |
| --- | --- |
| `COMPANY_NAME` | Required. Use the approved public company name. |
| `COMPANY_DESCRIPTION` | Required. Approved concise company description. |
| `SITE_URL` | Required. Exact HTTPS origin, for example `https://www.example.com`, with no path. This drives canonical URLs, Open Graph URLs, structured data, robots and the sitemap. |

The application intentionally emits `noindex` and an empty sitemap when
`COMPANY_NAME` or `SITE_URL` is missing. This prevents a placeholder deployment
from being indexed.

### Public contact details

Configure only verified, publishable details:

- `COMPANY_EMAIL`
- `COMPANY_PHONE_DISPLAY` and `COMPANY_PHONE_HREF` (international `+` format)
- `COMPANY_WHATSAPP_URL` (approved `https://wa.me/...` URL)
- `COMPANY_LOCATION`
- `COMPANY_MAPS_URL`
- `COMPANY_BUSINESS_HOURS`
- the optional verified social profile variables listed in `.env.example`

Test every rendered email, phone, WhatsApp, map and social link on a real
mobile device before launch.

### Lead delivery

`LEAD_STORAGE_WEBHOOK_URL` is required for the contact and quote forms to
complete successfully in production. Configure a durable, access-controlled
lead store. `LEAD_STORAGE_WEBHOOK_TOKEN` is strongly recommended.

Notification and CRM delivery are optional adapters:

- `LEAD_NOTIFICATION_WEBHOOK_URL` / `LEAD_NOTIFICATION_WEBHOOK_TOKEN`
- `LEAD_CRM_WEBHOOK_URL` / `LEAD_CRM_WEBHOOK_TOKEN`

All webhook endpoints must use HTTPS. Never prefix tokens with `NEXT_PUBLIC_`.
Submit one contact and one quote lead after deployment, verify durable storage,
notification/CRM delivery where configured, the success state, and that no
personal form data appears in browser analytics.

### Analytics and search verification

Configure:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- `NEXT_PUBLIC_MICROSOFT_CLARITY_PROJECT_ID`
- `GOOGLE_SITE_VERIFICATION`

See `docs/analytics.md` for accepted formats, tracked events, privacy limits
and verification steps. Add an approved consent mechanism before enabling
non-essential analytics where applicable law requires one.

## 2. Release commands

Run from the repository root with the production environment available:

```powershell
npm ci
npm run lint
npm run typecheck
npm audit --omit=dev
npm run build
npm run start
```

Do not deploy when lint, type checking, the dependency audit, or the production
build fails. After starting the production build, test the deployed hostname
rather than relying only on localhost.

## 3. Application verification

- Open every public route and confirm it returns the expected status.
- Confirm `/sitemap.xml` contains only absolute URLs on the canonical HTTPS
  hostname and excludes API, preview, private and empty content routes.
- Confirm `/robots.txt` includes the production sitemap URL and does not block
  CSS, JavaScript or image assets.
- Inspect representative pages for one H1, a unique title and description,
  absolute canonical, Open Graph and Twitter metadata.
- Validate Organization/WebSite/WebPage markup on the homepage, Service and
  BreadcrumbList markup on service pages, and project/article markup only
  where the underlying content supports it.
- Request an unknown URL and confirm the custom page returns HTTP 404.
- Check navigation and forms at narrow mobile and wide desktop widths, using
  keyboard-only navigation and visible focus states.
- Verify the HTTP origin redirects permanently to the chosen HTTPS canonical
  hostname and that the TLS certificate covers every public hostname.
- Confirm the configured security headers are present on HTML responses.
- Test analytics events in GA4 Realtime/DebugView and Microsoft Clarity without
  sending names, email addresses, phone numbers or project descriptions.

## 4. Infrastructure and operations

### Domain and DNS

- Register the domain in the organization's own account with MFA and recovery
  contacts enabled.
- Choose one canonical hostname (`example.com` or `www.example.com`).
- Add only the A/AAAA/CNAME records required by the hosting provider, remove
  stale records, and redirect every alternate hostname to the canonical host.
- Configure SPF, DKIM and DMARC before sending mail from the domain.

### Hosting and SSL

- Use a supported Node.js hosting target and `npm ci` for reproducible installs.
- Configure production variables in the provider, with secrets restricted to
  production and server-side scopes.
- Enable automatic TLS renewal, HTTP-to-HTTPS redirects, compression, CDN
  caching and deployment rollback.
- Verify that preview deployments remain non-indexable and do not send live
  analytics or leads unless deliberately configured.

### Search services

- Verify a Search Console Domain property using DNS, inspect representative
  URLs, and submit `https://<canonical-host>/sitemap.xml`.
- Add and verify the site in Bing Webmaster Tools and submit the same sitemap.
- Create or claim a Google Business Profile only if the business is eligible
  and can provide accurate customer-facing or service-area information.

### Monitoring and backups

- Monitor homepage uptime, TLS/domain expiry, 5xx rates, application errors,
  Core Web Vitals and lead-delivery failures.
- Alert on failed storage webhooks; a successful form UI is not a substitute
  for confirming durable lead persistence.
- Keep the source in a protected remote repository and enable hosting rollback.
- Back up the external lead store/CRM according to business requirements and
  test restoration. This repository has no local production database to back up.
- Review Search Console crawl/indexing reports and analytics after launch.

## 5. Legal and editorial gate

Obtain an appropriate legal/privacy review before launch. Add approved privacy,
terms and cookie/consent content where required; do not publish generic or
invented legal text. Replace every placeholder project or company statement
with approved material, or keep it clearly labelled and non-misleading.

Search indexing and rankings are not guaranteed. They depend on search-engine
crawling and indexing, content quality and relevance, competition, authority,
technical signals and other search-system factors over time.
