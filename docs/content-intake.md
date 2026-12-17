# Content intake: what the site still needs from Eye Smart

The redesign is live-ready. The items below are real-world facts only the business can supply. Until they're filled in, the site hides the related sections or uses safe wording.

## Proof (sections stay hidden until filled)
- [ ] **Real Google reviews**, at least 6. For each: first name, locality and city, property type (Retail Shop / Office / Café / Apartment / Factory), star rating, date, and review text. Add them to `src/data/testimonials.ts` with `verified: true`. The 6 current sample reviews are placeholders and never render.
- [ ] **Real recent jobs**, 3–4 per city if possible. For each: title, city, locality, property type, camera count, system used, turnaround time and a photo. Add them to `src/data/projects.ts` with `verified: true`. This also turns on the "Projects" nav link.
- [ ] **Installation photos** for the homepage hero, to replace the product images.

## Facts to confirm
- [ ] Google review count is still **295+**, and the **Google reviews URL**: set it as `socials.google` in `src/data/business.ts`.
- [ ] **Map pin**: the lat/lng 28.5355, 77.391 matches the Google Business Profile pin for Sector 81.
- [ ] **Agra repair-visit price**: currently shown as "quoted on request".
- [ ] **GSTIN**, to show in the footer and next to the price tables.
- [ ] **Warranty terms**: does the 1-year warranty cover parts only, or parts and labour?
- [ ] **Payment terms** (e.g. pay after installation; UPI / card / bank transfer) and whether **technicians carry ID**. These trust lines are left off the price table until confirmed.
- [ ] Social URLs (Facebook, Instagram).

## Copy to approve
- [ ] City page intros, local needs and FAQs in `src/data/cities.ts`. Each city is marked `reviewed: false`, so check every claim and the localities mentioned.
- [ ] **Privacy policy** (`/privacy-policy`): legal review, the data retention period (drafted as 12 months), and the Grievance Officer details (Sonu Verma, vermasonu4027@gmail.com).

## Setup
- [ ] **GA4 Measurement ID**: set `NEXT_PUBLIC_GA_ID` on Vercel. The consent notice and tracking switch on automatically.
- [ ] **Google Maps embed URL**: set `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL` to show the map on `/contact`.
- [ ] **Google Business Profile website link**: set it to `https://eyesmartsecuritysystems.com/?utm_source=gbp&utm_medium=organic&utm_campaign=profile`.
- [ ] Keep GBP **hours (Mon–Sat 9 AM – 8 PM)** and the service areas identical to the website. Agra is on the website only, because the team travels from Noida.
