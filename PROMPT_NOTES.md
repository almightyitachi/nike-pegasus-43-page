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
