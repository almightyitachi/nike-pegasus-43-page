# Prompt notes

Prompts used to plan and build this page with Claude Code, in order.
Wording is as typed, including typos.

## 1. Setup and data

1. "Create a new folder with name: ZERO Projects and in that add a folder: Nike Pegasus 43 Edits, in this sub folder will be doing all this session work."
2. "Access the json doc present in the folder and open it here"
3. "list every page part from the file."

## 2. Design and PRD

4. "Provide a complete plan for the page design and structure."
5. > Restructure the plan on the basis of following information:
   >
   > 1. Screen order (photo, name and price, sizes, then details and reviews in a tab appraoch)
   > 2. Page width is 375 pixels wide with 44 by 44 size buttons
   > 3. Sold-out sizes representation: greyed out in place
   >
   > Plan the page design in a PRD format which can be easily understood by the developers and designers both. Even by the ones who missed the meeting.
6. "I'll review first"
7. "Save this prd in the folder as well as a file"
8. "Make a PDF"

## 3. Data checks

9. "Check the stock_status field in the stock list and write down every size marked sold_out."
10. "which sizes are marked low_stock in the stock list?"
11. "Now look at the price and colorway columns across all 26 rows."
12. "Why did you pick next.js as the tech for building this webpage"

## 4. Build

13. > Build the Nike Pegasus 43 mobile product page in Next.js (App Router, TypeScript).
    >
    > Read these two files first:
    > - "Pegasus 43 product page PRD.md" (requirements)
    > - "Pegasus 43 size and stock list.json" (data, 26 sizes)
    >
    > Put the app in a new subfolder called "web". Copy the JSON into it and leave the original unchanged.
    >
    > Must follow:
    > - Page width 375px. Order: photo, name and price, sizes, then Details and Reviews tabs.
    > - Size buttons exactly 44x44px, 6 columns, ordered by display_order.
    > - Sold-out sizes are greyed out in their normal position and cannot be selected.
    > - Button states come from stock_status. Do not hardcode sizes, price or stock.
    > - US M / US W / EU switch changes only the button text.
    > - Sticky "Add to bag" button. Keep the bag in local state; there is no backend.
    >
    > Do not invent product photos, description, shipping text or reviews. Use clearly
    > marked placeholders, and show "No reviews yet" in the Reviews tab.
    >
    > Before writing code, show me a short plan and wait for my approval.
    >
    > When done, run the app, check it at 375px wide, and test every item in section 9
    > of the PRD. Report each as pass or fail.
14. "Approve, build it"

## 5. Publish

15. "On this create a project: ZERO and in that create repo in that push the show page code and the prompt notes."

## 6. Speed test

### Prompt

> Using Chrome DevTools MCP, record a phone performance trace of the local production build in web/.
> Server: http://localhost:3100. If it is not running: npm --prefix web run build, then npm --prefix web run start -- -p 3100.
>
> Before tracing, set all emulation in ONE emulate call:
> - viewport: "375x812x3,mobile,touch"
> - networkConditions: "Slow 4G"
> - cpuThrottlingRate: 4
>
> Then open the URL and run performance_start_trace with reload: true, autoStop: true, ignoreCache: true.
>
> Report:
> - LCP, and which element it is (expected: main-photo; the page has no data-testid yet)
> - CLS, and every layout shift that moves the size grid
> - size grid top edge in CSS px at first paint and when fully loaded
> - anything arriving late above the grid (photo, price, font)
>
> Do not change any code.

### Report (28 December 2026)

Measured at commit `9ee8247`, before the line-height fix below.

Setup: 375 x 812 at 3x, mobile and touch, Slow 4G, 4x CPU, local production build, cold load.

| Metric | Result |
|---|---|
| LCP | 1,319 ms |
| LCP element | `h1` "Nike Pegasus 43" (text), not `main-photo` |
| CLS | 0.00 |
| Layout shifts moving the size grid | None |
| Size grid top at first paint | 645.97 px |
| Size grid top when fully loaded | 645.97 px (moved 0 px) |

LCP breakdown:

- Time to first byte: 564 ms
- Element render delay: 754 ms, mainly waiting for one render-blocking CSS file (estimated saving up to 550 ms)

Late arrivals above the grid: none.

- Photo: placeholder only, no image requests; its 375 px box is there from first paint.
- Price: in the server HTML, painted with the page.
- Font: system font, no web font downloads.

Repeat runs: three more cold loads gave LCP 1,228, 1,240 and 1,240 ms, with no layout shifts and the same grid position (measured with an in-page observer).

Also seen:

- The first screen shows only the top two size rows; the sticky "Add to bag" bar covers the rest.
- JavaScript finishes at about 2.7 s. Tap delay was not measured.
- `favicon.ico` returns 404. About 14 kB of unneeded older-browser JavaScript.

Limits:

- The DevTools MCP server was driven by a script, in headless Chrome.
- That version has no `ignoreCache` option for traces; the trace showed nothing came from cache.
- No Lighthouse score was measured.
- There is no `main-photo` element or real image yet. Real photos will likely become the LCP element, so trace again then.

### Follow-up

Prompts:

1. "What would you do so neither the price nor its font can move the grid? Fixing their position and adding a skeleton loader is my answer what would be yours"
2. "Go ahead with your idea"

Change: fixed line heights in the title block and kept the price on one line.
`npm run test:grid` (app running on port 3100):

| Case | Grid movement before | After |
|---|--:|--:|
| Serif font | -1 px | 0 px |
| Wide monospace font | -1 px | 0 px |
| Very long price text | 24 px | 0 px |

The speed trace was not repeated after this change.

## 7. Vercel launch and Lighthouse

### Prompt

> Put the Nike Pegasus 43 phone page live on Vercel and run a mobile
> Lighthouse check on the live URL.
>
> Project folder: Nike Pegasus 43 Edits
> App and git repo: web/
> Vercel project name: nike-pegasus-phone-page
>
> Stock data
> - Use "Pegasus Size and Stock Snapshot, 8 December 2026.json".
> - Do NOT use "Pegasus 43 size and stock list.json" (the older list).
> - Copy the snapshot into web/data/stock.json. Do not edit either original.
> - Expected: 26 sizes; sold out US men's 4.5, 6, 9, 10, 11.5, 14, 15,
>   15.5, 16. If the file does not match this, stop and tell me.
>
> Deploy
> 1. Run typecheck, build and the grid test locally. Stop if anything fails.
> 2. Commit and push the data change.
> 3. Deploy web/ to production in the Vercel project above. If you are not
>    signed in to Vercel, ask me to sign in. Do not handle my password or
>    tokens yourself.
> 4. Open the live URL signed out. Confirm it loads publicly, shows all 26
>    sizes, and greys out exactly the 9 sold-out sizes above.
>
> Lighthouse
> - Run it on the live production URL, not localhost, 3 times.
> - Use the lighthouse_settings block from
>   "Web Platform Slow 4G Mobile Check Profile.yaml" unchanged.
> - Pass marks: performance score 90 or higher, size grid movement 0 px,
>   every size button (sold-out too) at least 44 x 44 px.
> - Confirm size-grid, size-button, size-button-sold-out, main-photo and
>   price data-testids are all on the live page.
> - Lighthouse does not measure grid movement or button size directly, so
>   check those separately on the live URL.
>
> Report
> The live URL, each run's score, LCP, CLS and TBT, pass or fail for each
> mark, and anything you could not check. Do not change page code or budget
> values to make a check pass; report the failure.

### How the page went live (28 December 2026)

1. Copied the 8 December snapshot into `data/stock.json`.
2. Typecheck, build and grid test passed; committed and pushed.
3. `vercel link --project nike-pegasus-phone-page` on a free Vercel account.
4. `vercel git connect` confirmed the GitHub repo is connected.
5. `vercel deploy --prod`.

Live address: https://nike-pegasus-phone-page-beta.vercel.app/

The name without `-beta` belongs to a different deployment, so do not use it.

### Lighthouse on the live page

Lighthouse 13.9.1, performance only, with the profile's mobile settings (simulated
Slow 4G, 4x CPU, 375 x 812 at 3x).

| Run | Score | FCP | LCP | TBT | CLS | Speed Index |
|---|---|---|---|---|---|---|
| 1 | 99 | 1.22 s | 1.22 s | 107 ms | 0 | 1.69 s |
| 2 | 100 | 0.77 s | 0.77 s | 5 ms | 0 | 0.88 s |
| 3 | 100 | 0.76 s | 0.76 s | 11 ms | 0 | 0.87 s |

| Check | Needs | Result |
|---|---|---|
| Performance score | 90 or higher | Pass (99 to 100) |
| Size grid movement | 0 px | Pass (CLS 0; grid test 0.00 px on the live page) |
| Size buttons | at least 44 x 44 px | Pass (all 26 are 44 x 44) |
| Watched `data-testid`s | all five present | Pass |
| Sold-out sizes | the 9 in the snapshot | Pass |

Limits:

- Photos are placeholders, so real images will likely lower the score.
- Checked in Chrome on a computer with a phone-sized screen, not on a real phone.
- The profile's review date (7 December 2026) has passed.

## 8. Photos, low-stock dot and checks on every push

### Prompt

> Set up a GitHub Action that runs the grid test and a mobile Lighthouse check on every
> push before it goes live.
> https://www.nike.in/nike-pegasus-premium-men-s-road-running-shoes/p/27761895
> Use these images for the image carousel.
> Also, low stock should have a red dot, not green.
> Once all are done, push the changes on the repo with notes.

### Changes

- Carousel: nine photos from that page, saved in `public/shoes` at 1125 x 1125.
  The first loads early; the rest load lazily.
- Low-stock dot: red (`#d7261e`).
- Action: `.github/workflows/checks.yml`, job "Grid test and mobile Lighthouse".
- Grid test now also checks the smallest size button and reads its limits from
  `speed-budget.json`.
- New `npm run test:lighthouse`, with the profile's mobile settings.

### Results

- Local: grid moved 0.00 px; smallest button 44 px; Lighthouse 100, 100, 100;
  LCP 1.28 s, 1.28 s, 1.83 s; CLS 0.
- GitHub: the first run (commit `f9d4aae`) passed.

### Open items

- "Before it goes live" is not enforced yet. Turn on the Vercel Deployment Check
  (steps in README.md).
- The photos show Pegasus Premium in White/Midnight Navy/Green Spark, while the page
  says Pegasus 43 in Black/White-Volt. Replace them with Pegasus 43 photos before launch,
  and confirm you may use Nike's images on a public page.

### Deployment Check test (28 December 2026)

Pushed an empty commit (`de76596`) after the setting was reported on. The new
deployment went live 36 to 48 seconds after the push, while its GitHub check took
1m 13s. So `nike-pegasus-phone-page` did **not** wait for the check. Confirm the
check is saved on that project (not another one for this repo), then test again.

## 9. Details and Reviews content

### Prompt

> Also take the reference of Details, and reviews from the link of nike and add content.

### Changes

- Details: features, specifications, delivery and returns, based on the Nike Pegasus
  Premium page and written in our own words. Labelled on the page as reference content.
- Reviews: the reference page showed no reviews, so none were added. The tab says so.
  No reviews were made up.
