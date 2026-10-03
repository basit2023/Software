# Analytics configuration

The site has one privacy-conscious event layer that sends the same named events to Google Analytics 4 and Microsoft Clarity. Scripts render only when their corresponding environment variable is configured.

## Configure the IDs

Copy `.env.example` to `.env.local` for local development, or add these values in the deployment provider's environment-variable settings:

```dotenv
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
NEXT_PUBLIC_MICROSOFT_CLARITY_PROJECT_ID=xxxxxxxxxx
GOOGLE_SITE_VERIFICATION=verification-token-only
```

- `NEXT_PUBLIC_GA_MEASUREMENT_ID`: GA4 **Admin > Data streams > Web > Measurement ID**. It must begin with `G-`.
- `NEXT_PUBLIC_MICROSOFT_CLARITY_PROJECT_ID`: Clarity **Settings > Setup > Install manually**. Use only the project ID from the tracking code.
- `GOOGLE_SITE_VERIFICATION`: Search Console's HTML-tag verification method. Paste only the value of the tag's `content` attribute, not the complete `<meta>` tag.

These three values are browser-visible identifiers and must not be treated as secrets. Never place Google service-account keys, API secrets, webhook tokens, or CRM credentials in a variable prefixed with `NEXT_PUBLIC_`.

Restart the development server after changing `.env.local`. Configure the same variables for Production (and Preview only when analytics is intentionally wanted there), then redeploy.

## Events

| Event | Trigger |
| --- | --- |
| `contact_form_submit` | Server-accepted contact form submission |
| `quote_form_submit` | Server-accepted quote form submission |
| `whatsapp_click` | Click on a configured WhatsApp link |
| `phone_click` | Click on a configured phone link |
| `email_click` | Click on a configured email link |
| `start_project_click` | Click on a Start Project CTA |
| `request_quote_click` | Click on a Request Quote CTA |
| `portfolio_view` | View of a `/portfolio/[slug]` detail route |
| `service_view` | View of a `/services/[slug]` detail route |

The tracker sends only an event name and low-cardinality context such as the page path, content slug, content type, or form type. It does not read or send names, email addresses, phone numbers, form text, full destination URLs, query strings, user IDs, or custom session IDs.

Lead forms are explicitly marked for Clarity masking. Keep Clarity's masking setting at **Strict** unless a documented privacy review approves another setting. If the site serves jurisdictions that require analytics consent, connect the site's consent manager before production launch and configure the vendor consent modes accordingly.

## Performance and verification

- GA4 initializes after the page becomes interactive.
- Clarity loads during browser idle time.
- Neither integration adds an npm package.
- Search Console verification is rendered through the Next.js Metadata API.

After deployment, confirm GA4 events in **Realtime/DebugView**, Clarity installation and custom events in the Clarity dashboard, and ownership in Search Console. Do not configure the IDs in source control.
