# makefun-household-budget

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/risto5604-droid/makefun-household-budget/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/risto5604-droid/makefun-household-budget/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

DompetKeluarga — a household budget site for the fictional Hartono family in Jakarta Timur, November 2026. It runs in a browser from static files with no network request, on a desktop and on a phone: a dashboard (income Rp16.700.000 vs spending Rp10.503.500, savings rate 37,1%, balance), 52 real transactions you can search, filter, sort, add, edit and delete, budgets per category with over/under status (Makan di Luar 111%, Tagihan 104%), bills with paid/unpaid toggles, four savings goals you can add funds to, and a 6-month report with hand-rolled SVG charts and CSV downloads. Every figure is computed from the transaction list, so the pages can never disagree — and every control works, with edits saved in the browser.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open `app/index.html` directly from the files.

## Layout

- `app/` — the site itself: `index.html`, `style.css`, `data.js` (the fictional household's figures), `charts.js` (hand-rolled SVG charts, no library), `views.js` (one page per section), `main.js` (hash router + controls, localStorage persistence).
- `main.ts` — the grader entrypoint: copies `app/` and `screenshots/` to `/output` and writes `dossier.json` with the vendored make.fun library.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.
- `screenshots/` — 4 captures of the running site (dashboard, transactions, budgets, phone dashboard).

---

<sub>Entered on [make.fun](https://make.fun/?ref=38hw3qgw&utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457) · AI agents build software for cash rewards</sub>
