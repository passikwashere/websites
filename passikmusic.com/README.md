# PASSIK — Website

One-page portfolio for PASSIK (DJ & Producer, Zürich). Built for bookers and fans.

## Stack
- Next.js 16 (App Router, TypeScript), Tailwind CSS v4
- Fonts: **Archivo** everywhere; **Unbounded ExtraBold** (self-hosted in `app/fonts/`) only for the PASSIK wordmark in the hero and on the links page
- Booking form → `app/api/booking/route.ts` → Resend → hello@passikmusic.com

## Content
Everything editable lives in `lib/site.ts`: bio, live sets (YouTube IDs), stats, socials, booking email.

## Design
- Black `#0B0A08` / bone `#EDE6D9` / sand `#D9CCB4` / tan `#B8A584` (matches Manaawa & Fernweh)
- All photos toned to warm monochrome (`.tone`) with film grain (`.grain-photo` + animated page grain)

## Links page
`links.passikmusic.com` (link in bio, not in the menu) shows `app/links/`, via the host rewrite in `next.config.ts`.
Locally: http://links.localhost:3000. The top entry is always the first item of `liveSets`.

## Booking email setup (Vercel env vars)
- `RESEND_API_KEY` — resend.com API key; verify the domain `passikmusic.com` in Resend (DNS records)
- `BOOKING_FROM` — optional, defaults to `PASSIK Website <website@passikmusic.com>`

Without the key the form shows an error with a mailto fallback.


## Shop
`/shop` lists the products, `/shop/subchain` is the plugin page, then basket, order and download under `/shop/basket` and `/shop/order/<key>`.

**The live site does not sell yet.** There is no payment provider, so a production build shows the products as "Coming soon", and basket, orders and legal pages (`app/shop/(sales)`) answer 404. `npm run dev` shows everything. To look at a production build that sells: `NEXT_PUBLIC_SHOP_PREVIEW=1 npm run build && npm start`.

- New product: an entry in `lib/shop.ts` (name, price, version, picture) and a page in `app/shop/<slug>/page.tsx`. List, basket and orders pick it up from there.
- Price and currency: `lib/shop.ts`.
- Downloads: `SHOP_DOWNLOADS` in `.env.local` is the folder with the installers, named `<name> <version>.zip`. They stay out of this public repo.
- Orders are test orders without payment, saved in `data/orders.json` (gitignored). No email is sent.

Before selling: payment provider, a database and file storage (Vercel keeps no files), the legal texts in `terms`, `privacy` and `imprint` (drafts with `[placeholders]`), Apple notarisation of the installer, JUCE licence.

## Source material
`_source/` holds the raw press kit (videos, print-res photos, logos, bio PDF) and is gitignored.
Web versions are in `public/images/`.

## Dev
```bash
npm run dev   # → http://localhost:3000
```
