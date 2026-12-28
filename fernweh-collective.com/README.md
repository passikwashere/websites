# fernweh-collective.com

Next.js 16 + Tailwind 4. Design direction and reasons: `DESIGN.md`.

- All content (sets, about text, people, contact email): `lib/site.ts`
- Hosted on Vercel, root directory `fernweh-collective.com`, production branch `prod`
- `manaawa.com` redirects here (`manaawa.com/next.config.ts`)

New episode: add a line at the top of `sets` in `lib/site.ts`.

```bash
npm run dev
```

Contact form: `/api/contact` hands the message to `passikmusic.com/api/booking`, which mails it to `hello@passikmusic.com`. The Resend key lives only in the PASSIK project.
