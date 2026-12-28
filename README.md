# Nike Pegasus 43 product page (prototype)

**Live:** https://nike-pegasus-phone-page-beta.vercel.app/ (open it on your phone)

Mobile product page at 375px, built with Next.js (App Router) and TypeScript.

Order: photo, name and price, sizes, then Details and Reviews tabs.
Sizes and stock come from `data/stock.json`, a copy of the 8 December 2026 size and stock snapshot. The Details tab is reference content from the Nike Pegasus Premium page on nike.in,
in our own words; Pegasus 43 details are not confirmed. There are no reviews. Photos in `public/shoes` are Nike Pegasus Premium (HQ2592-110)
images from nike.in, used as stand-ins: they are Nike's, and show a different model and colour.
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

## Checks on every push

[.github/workflows/checks.yml](.github/workflows/checks.yml) type-checks, builds, then runs:

- `npm run test:grid`: the size grid does not move; size buttons are at least 44px.
- `npm run test:lighthouse`: mobile Lighthouse, three runs; median score 90 or higher, no layout shift.

Limits come from `speed-budget.json`.

**Holding the release until checks pass** needs one setting in Vercel. Until it is on,
Vercel releases each push without waiting.

1. Open the project in Vercel, then Settings > Deployment Checks.
2. Add Checks > GitHub, and select **Grid test and mobile Lighthouse**.

## Lighthouse (live page, mobile)

28 December 2026, before the photos were added: performance 99, 100, 100 (needs 90 or higher).
Full results are in [PROMPT_NOTES.md](PROMPT_NOTES.md), section 7.

See [PROMPT_NOTES.md](PROMPT_NOTES.md) for the prompts behind this build.
