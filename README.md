# Nike Pegasus 43 product page (prototype)

**Live:** https://nike-pegasus-phone-page-beta.vercel.app/ (open it on your phone)

Mobile product page at 375px, built with Next.js (App Router) and TypeScript.

Order: photo, name and price, sizes, then Details and Reviews tabs.
Sizes and stock come from `data/stock.json`, a copy of the 8 December 2026 size and stock snapshot. Photos and copy are placeholders.
The bag is kept in local state; there is no backend.

## Run

```bash
npm install
```

```bash
npm run dev
```

## Deploy

Hosted on a free Vercel account, project `nike-pegasus-phone-page`, connected to this
GitHub repo. A push to `main` deploys to production.

First-time setup (already done):

```bash
vercel login
```

```bash
vercel link --project nike-pegasus-phone-page
```

```bash
vercel git connect
```

Manual deploy:

```bash
vercel deploy --prod
```

Use the `-beta` address above. `nike-pegasus-phone-page.vercel.app` (without `-beta`)
is not this project.

## Lighthouse (live page, mobile)

28 December 2026: performance 99, 100, 100 over three runs (needs 90 or higher).
Full results are in [PROMPT_NOTES.md](PROMPT_NOTES.md), section 7.

See [PROMPT_NOTES.md](PROMPT_NOTES.md) for the prompts behind this build.
