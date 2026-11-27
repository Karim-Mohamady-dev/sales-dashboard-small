# Fern & Field — Small Shop Sales Dashboard

An original sales dashboard for a small home-goods shop, headlined by
**£4,023** in total sales this week, written from scratch in React 19 +
TypeScript + Vite + Tailwind CSS v4. All code, copy, and demo content in this
project is original.

## Honest note on the source

This project was inspired by a Code & Chill Facebook reel titled
"Sales Dashboard Animation £4,023" (86k views). Only the reel's title was
visible — Facebook's login wall blocked watching the video itself — so this is
**not a frame-by-frame copy**. It is a faithful interpretation of that kind of
dashboard (a sales dashboard headlined by £4,023) rebuilt as a small-shop
dashboard in a light, warm house style, with the headline figure reproduced
exactly as the title stated.

This is a deliberately different, smaller dashboard from the batch-4
`sales-dashboard` project (Northwind Sales, £42,025, dark sidebar, channels,
team leaderboard): different brand ("Fern & Field"), light warm theme, compact
single-column layout, small-shop focus, and a low-stock/reorder feature
instead of channels and a team leaderboard.

## What it does

- **Total sales £4,023** — live-computed from the 14 demo orders for the
  current week (23–29 November 2026) in `src/data/orders.ts` (their amounts
  sum to exactly 4,023; verified by script). Nothing headline is hard-coded.
- **Week / Month toggle** — genuinely re-aggregates everything. Week view
  shows the 7-day orders totalling £4,023; month view shows all 46 orders
  across 2–29 November 2026, totalling **£15,118**. The chart, totals, best
  sellers and recent sales all change with the toggle.
- **Sales chart** — hand-drawn SVG bar chart: 7 daily bars (Mon–Sun) in week
  view, 4 weekly bars in month view. The best day/week is highlighted in
  terracotta.
- **Best sellers** — ranked by revenue, computed from the orders in the
  current view, with bars.
- **Low-stock alerts** — five items running low, each with a working
  **Reorder** button that marks the item as reordered. Reorder states
  persist in `localStorage` (`sales-dash-small-reorders`); a "Reset demo
  data" button restores them.
- **Recent sales** — every sale in the current view, newest first, with
  customer, item, amount and date.
- **Bilingual EN / عربي** — full language toggle (saved in `localStorage`
  under `sales-dash-small-lang`); switches the whole UI to Arabic with RTL
  layout. Currency is £ throughout, in both languages.

## Demo data

All orders, customers, products and figures are **fictional sample data**
for a made-up shop ("Fern & Field"), covering 2–29 November 2026. The footer
labels the page as demo data, and reorder states are stored only in the
visitor's own browser — nothing is sent anywhere.

## Run it

```bash
npm run build   # tsc + vite build -> dist/
npm run dev     # local dev server
npm run preview # serve the production build
```

## Tech

- React 19, TypeScript (strict), Vite 8
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Phosphor icons (`@phosphor-icons/react`)
- Hand-rolled JSON i18n (`src/i18n.ts`, `locales/en/common.json`,
  `locales/ar/common.json`) — no i18n library
