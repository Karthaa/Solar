# Greenline Solar Plus website

Business website for Greenline Solar Plus (Pudukkad, Thrissur, with a branch at Kannadi, Palakkad).
Built with Next.js, React and Tailwind CSS, and runs entirely on Cloudflare (Workers, D1, R2, Access and Turnstile).

## What is where

| Path | What it holds |
| --- | --- |
| `src/config/whatsapp.ts` | **WhatsApp number and every prefilled message.** Change the number here only. |
| `src/content/company.ts` | Verified business facts: name, phones, offices, map pins, brands, districts |
| `src/content/technologies.ts` | Technology pages. Set `published: false` to hide one |
| `src/content/projects.ts` | Completed projects. Add only real projects with real photos |
| `src/content/solutions.ts` | Solutions page and PM Surya Ghar subsidy table |
| `assets/originals/` | Original project photographs, untouched (not served) |
| `public/images/projects/` | Optimised WebP and JPEG versions, made by `npm run images` |
| `src/components/Diagram.tsx` | Illustrative SVG technology diagrams |
| `src/app/api/enquiry` | Saves enquiries to D1 after Turnstile and rate-limit checks |
| `src/app/admin` | Enquiry inbox, protected by Cloudflare Access |
| `migrations/` | D1 database schema |

## WhatsApp enquiries

Every enquiry button is a plain `https://wa.me/919567135014?text=...` link with a URL-encoded, context-aware message
(general, free consultation, each technology, each project, and the contact form). Nothing is sent automatically:
WhatsApp opens with the message ready and the customer presses Send. On phones a sticky Call/WhatsApp bar is shown;
on larger screens a floating WhatsApp button.

The contact form can also send the details to the admin inbox: "Send on WhatsApp" opens WhatsApp and keeps a copy,
"Request a call back" saves the enquiry only.

## Adding a project

1. Put the original photo in `assets/originals/` and add it to `PHOTOS` in `scripts/build-project-images.py`.
2. Run `npm run images`.
3. Add the project to `src/content/projects.ts`. Leave `capacityKw`, `systemType` and `completedOn` out until confirmed.

## Local development

```bash
npm install
cp .dev.vars.example .dev.vars
npx wrangler d1 migrations apply greenline --local
npm run dev          # Next.js dev server
npm run preview      # production build running in the Workers runtime
```

## First deployment to Cloudflare

```bash
npx wrangler login
npx wrangler d1 create greenline              # copy the database_id into wrangler.jsonc
npx wrangler d1 migrations apply greenline --remote
npx wrangler r2 bucket create greenline-media # reserved for admin photo uploads
npx wrangler secret put TURNSTILE_SECRET_KEY  # from Cloudflare dashboard > Turnstile
npx wrangler secret put IP_HASH_SALT          # any long random string
NEXT_PUBLIC_TURNSTILE_SITE_KEY=<site key> NEXT_PUBLIC_SITE_URL=https://<your-domain> npm run deploy
```

Then, in Cloudflare Zero Trust > Access > Applications, add a self-hosted application for `<your-domain>/admin*`
and `<your-domain>/api/admin*`, allow the owners' email addresses, and put the team domain and the application's
AUD tag into `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` in `wrangler.jsonc`.

Free-tier fit: Workers free (100,000 requests a day), D1 free (5 GB), R2 free (10 GB), Access free up to 50 users,
Turnstile free.
