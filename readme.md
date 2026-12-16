# Eye Smart Security Systems — Marketing Website

Marketing website for a Delhi NCR-based CCTV and security systems business.

## Tech Stack

- **Framework:** Next.js 16.5 (App Router, Turbopack) + TypeScript (strict)
- **UI:** React 19, Tailwind CSS v4 + `@tailwindcss/typography`, custom UI components (Button, Sheet, DropdownMenu)
- **Animations:** Framer Motion (respects `prefers-reduced-motion`)
- **Forms:** React Hook Form + Zod validation
- **Email:** Nodemailer (SMTP)
- **Spam protection:** Google reCAPTCHA v3 (score-based) + honeypot + per-IP rate limit
- **Icons:** Lucide React
- **Deployment:** Vercel

> **i18n (planned):** `messages/en.json`, `messages/hi.json` and `LocaleSwitcher` exist but are **not wired up yet**. The site is English-only for now.

## Getting Started

### Prerequisites
- Node.js 20.19+ (tested on v24)
- npm 10+

### Installation

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

### Scripts

```bash
npm run dev      # Dev server (port 3000)
npm run build    # Production build
npm start        # Run the production build
npm run lint     # ESLint
```

## Environment Variables

See [`.env.example`](.env.example). Locally they go in `.env.local` (git-ignored); on Vercel in **Project → Settings → Environment Variables**.

| Variable | Required | Purpose |
|---|---|---|
| `RECAPTCHA_SECRET_KEY` | **Yes** | reCAPTCHA v3 server-side verification. Without it the contact form rejects every submission. |
| `SMTP_HOST` / `SMTP_PORT` | Yes | SMTP server (e.g. `smtp.gmail.com` / `465`) |
| `SMTP_USER` / `SMTP_PASS` | Yes | SMTP login (for Gmail: address + 16-char [App Password](https://myaccount.google.com/apppasswords)) |
| `MAIL_FROM` | No | Sender, e.g. `"Eye Smart Security <info@...>"` |
| `MAIL_TO` | No | Where submissions are delivered (default `info@eyesmartsecuritysystems.com`) |
| `NEXT_PUBLIC_SITE_URL` | No | Canonical URL, sitemap, robots (default production domain) |
| `NEXT_PUBLIC_PHONE` / `NEXT_PUBLIC_WHATSAPP` | No | Contact numbers |
| `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` | No | Overrides the public site key hardcoded in `src/lib/constants.ts` |

> The reCAPTCHA **site key** is public by design and hardcoded. The **secret key** must only ever live in env vars — never commit it.

### reCAPTCHA v3

- Admin: https://www.google.com/recaptcha/admin (key label: `eyesmartWeb`)
- Add every domain that serves the site (production domain, `*.vercel.app` preview domain if used, `localhost` for dev).
- Server checks `success`, action `contact`, and **score ≥ 0.5** (`src/lib/constants.ts`).
- The floating badge is hidden via CSS; the required Google notice is shown under the form.

## Contact Form (`/api/contact`)

- Zod validation: name, Indian mobile (accepts `+91`, `0`, spaces; must be 10 digits starting 6–9), email, service, message (≤ 2000 chars)
- reCAPTCHA v3 always required + honeypot field
- Rate limit: 5 requests / 10 min per IP (in-memory, best-effort — per serverless instance)
- User input is HTML-escaped before going into the email; `Reply-To` is set to the customer

## Security Headers

Set in `next.config.ts` for all routes: HSTS, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`. `X-Powered-By` is disabled. No CSP yet.

## Content

- **Products:** `src/data/products.ts`
- **Blog posts:** `src/data/blog/*.json` (cover images in `public/images/blogs/`)
- **FAQs / services / testimonials / navigation:** `src/data/*.ts`
- **Business info (single source of truth):** `src/data/business.ts`
- **Theme colors:** `src/app/globals.css`

## Deployment (Vercel)

1. Import the GitHub repo in Vercel (framework preset: Next.js).
2. Add the environment variables above (at minimum `RECAPTCHA_SECRET_KEY` and the `SMTP_*` values) for Production (and Preview if used).
3. Add the production domain to the reCAPTCHA key's allowed domains.
4. Push to `main` → auto-deploys.

## Before Launch

- [ ] Env vars set on Vercel
- [ ] reCAPTCHA domains configured
- [ ] Domain + DNS
- [ ] Logo image for JSON-LD (`/logo.png` is referenced but missing)
- [ ] Real testimonials and stats
- [ ] Social URLs
- [ ] Hindi translations (i18n wiring)

---

© 2026 Eye Smart Security Systems
