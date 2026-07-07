# Vertex AI UZ — Agency Website

Production-grade Next.js 15 site. Dark premium design (black / white / electric blue),
trilingual (UZ default / EN / RU) with per-locale SEO, fully static-rendered.

## Run

```bash
npm install
npm run dev     # local dev at :3000
npm run build   # production build (verified passing)
```

## Stack

Next.js 15 (App Router) · TypeScript · Tailwind v4 · Framer Motion · next-intl · Lucide.

## Structure

```
messages/            uz.json / en.json / ru.json — all UI strings
src/
  app/[locale]/      pages (home, about, services, case-studies, pricing, contact, book)
  app/api/contact/   lead intake endpoint (Telegram delivery, see below)
  components/        layout chrome, ui primitives, home sections, contact form
  data/              CMS-style content: services, case studies, testimonials,
                     pricing, FAQ, stats, site config — edit content WITHOUT touching components
  i18n/              next-intl routing / middleware config
```

URLs: `/` (Uzbek), `/en/...`, `/ru/...` — language switcher preserves the current page;
choice remembered via cookie (next-intl middleware). hreflang alternates + JSON-LD included.

## Leads → your Telegram (recommended setup)

The contact form posts to `/api/contact`. Set two env vars and every lead arrives
as a Telegram message:

```
TELEGRAM_BOT_TOKEN=...   # create a bot via @BotFather
TELEGRAM_CHAT_ID=...     # your chat id (message the bot, then getUpdates)
```

Without them the endpoint validates and returns 200 (wire email/CRM later).
Spam protection: honeypot field + server-side validation.

## What's wired in (production-polish pass)

- **Showreel** — home renders a lazy, muted, looping reel from `public/videos/showreel.mp4`
  (instructions in `public/videos/README.txt`). Section hides itself if the file is absent.
- **No fake trust signals** — placeholder testimonials, placeholder case studies and invented
  client logos are filtered out at the data layer. Add real entries (flip `placeholder: false`,
  fill `src/data/clients.ts`) and the sections reappear automatically.
- **Analytics** — vendor-agnostic `track()` (`src/lib/analytics.ts`). Set
  `NEXT_PUBLIC_PLAUSIBLE_DOMAIN=vertexai.uz` to enable Plausible (cookieless), or it forwards
  to gtag/dataLayer if present. Tracked: pageviews (per locale), scroll depth, form submits,
  every Telegram CTA, hero/final CTAs, phone clicks, language switches, video plays.
- **OG image** — `public/og-cover.jpg` (1200×630), referenced by every page. Telegram link
  previews now show a branded card.
- **Fonts** — self-hosted via @fontsource (zero third-party requests; no Google CDN).
- **LCP** — hero H1 paints immediately (no animation on the LCP element).
- **SEO** — per-page canonicals + hreflang via `src/lib/seo.ts`; every subpage has a real h1.
- **A11y** — Escape closes mobile menu (dialog semantics), aria-invalid/-describedby on the
  form, 44px language-switcher touch targets, `--color-faint` lifted to ≥4.5:1 contrast.
- **Form** — only name + phone required (email optional); click-to-call links in contact
  page + footer; success state offers Telegram follow-up.

## ⚠️ Before launch — honesty checklist

1. **Showreel** — add `public/videos/showreel.mp4` (this is your highest-converting asset).
2. **Testimonials / case studies** — placeholders are auto-hidden; add REAL entries as they land.
3. **Stats** (`src/data/stats.ts`) — views/videos are real; keep the client count honest.
4. **Contacts** (`src/data/site.ts`) — set the real phone (click-to-call uses it) and email.
5. **Analytics** — set `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` in production.
6. **Brand color** — accent is #3B82F6 per spec; your logo elsewhere is purple. To unify:
   `--color-accent`/`--color-accent2` in `app/globals.css` + polygon fills in
   `components/layout/Logo.tsx` + regenerate og-cover. One decision, three files.
7. **RU copy** — one native-speaker read-through before launch.

## Deploy

Vercel: import repo → set the two Telegram env vars → deploy. Zero further config
(sitemap, robots, i18n routing all work out of the box).
