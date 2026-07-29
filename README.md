# Georgia Trailer Outlet LLC

Production marketing site for **Georgia Trailer Outlet, LLC** (d/b/a Georgia Trailer Outlet LLC) — built for A2P 10DLC / toll-free SMS campaign verification.

Stack: Next.js (App Router) + TypeScript + Tailwind CSS. No CMS, database, or auth.

## Routes

| Path | Page |
|------|------|
| `/` | Home |
| `/about` | About Us |
| `/contact` | Contact + SMS consent form |
| `/privacy` | Privacy Policy |
| `/terms` | Terms of Service |
| `/sms-terms` | SMS Terms & Conditions |

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

```bash
npm run lint
```

## Deploy to Vercel

1. Import/connect this GitHub repo in [Vercel](https://vercel.com/new).
2. Framework preset should be **Next.js** (also pinned in `vercel.json`). Root Directory: `.` (repo root).
3. Deploy the PR branch for a preview URL, or set Production Branch once `main` has the app.
4. Custom domain: point `georgiatraileroutlet.com` to the Vercel project.

Or from the CLI:

```bash
npx vercel
```

## Contact form endpoint (`FORM_ENDPOINT`)

The contact form posts to a configurable constant at the top of:

`src/components/ContactForm.tsx`

```ts
const FORM_ENDPOINT = "https://example.com/form-stub";
```

- Default stub accepts submissions locally (success state, no network).
- Replace with your webhook URL (e.g. Formspree, Make, Zapier, custom API) when ready.
- Payload JSON: `fullName`, `email`, `phone`, `message`, `marketingConsent`, `transactionalConsent`.

## SMS consent rules (compliance)

- Business name **Georgia Trailer Outlet LLC** / **Georgia Trailer Outlet, LLC** shown on the opt-in form.
- Phone is optional unless a consent checkbox is checked.
- Marketing and transactional consents are separate, unchecked by default, and optional (not mandatory).
- Full consent copy is visible inline: message type, frequency, message & data rates, STOP/HELP opt-out, non-purchase condition.
- Form links Privacy Policy, Terms of Service, and SMS Terms; 18+ confirmation on submit.
- Privacy, Terms, and SMS Terms pages cover required A2P disclosures (collection/use, SMS opt-in, cookies, security, user rights, mobile sharing, SMS use cases, carrier liability, support contact).
