# Handover — Georgia Trailer Outlet LLC

## What changed (2026-07-29)

- Renamed brand display to **Georgia Trailer Outlet LLC** everywhere (`site.tradeName`); legal entity remains **Georgia Trailer Outlet, LLC**.
- Contact form: business name shown above fields; optional SMS checkboxes clarified as non-mandatory; message type, frequency, rates, STOP/HELP, privacy/terms/SMS links, 18+.
- Privacy Policy: explicit headings for collection, use, SMS opt-in, mobile sharing, cookies/tracking, security/handling, user rights.
- Terms of Service: age 18+, SMS use cases, frequency, message & data rates, opt-out, support contact, carrier liability, Privacy Policy link.
- SMS Terms: aligned with same disclosures + 18+.

## Why

Compliance review failed opt-in form, privacy, and terms checks; business name needed LLC on all surfaces.

## Files touched

- `src/lib/site.ts`
- `src/components/ContactForm.tsx`, `Logo.tsx`
- `src/app/layout.tsx`, `page.tsx`, `about/page.tsx`, `contact/page.tsx`
- `src/app/privacy/page.tsx`, `terms/page.tsx`, `sms-terms/page.tsx`
- `README.md`, `HANDOVER.md`, `CHANGELOG.md`

## Pending

- Replace `FORM_ENDPOINT` in `src/components/ContactForm.tsx` with production webhook URL.
- [VERIFY] founding year / ownership history on About page.
- Point `georgiatraileroutlet.com` DNS to Vercel after deploy.
- Re-run compliance review on the live/preview URL after merge/deploy.
