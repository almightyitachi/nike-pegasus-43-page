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
