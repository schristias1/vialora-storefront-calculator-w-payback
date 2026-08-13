# Vialora Storefront Revenue Calculator (Fee Payback Version)

A single-page Next.js app that estimates revenue and earning potential for a Vialora storefront partner.

- **Calculator** — Month 1 and Annual cards showing gross revenue, revenue after processing fees, your storefront earnings (40%), and Vialora's share (60%)
- **Monthly Detail** — a 12-month model with the one-time $7,500 launch fee paid back from the 40% payouts (nothing up front), plus net and cumulative earnings
- **How It Works** — plain-language explanation of the inputs and the math

## Business model (baked into `lib/model.js`)

| Constant | Value |
| --- | --- |
| Payment processing fee | 6% average, deducted before the split |
| Storefront share | 40% (after processing fees) |
| Vialora share | 60% (covers COGS + operating costs) |
| Launch fee | $7,500 one time, paid back from the 40% payouts (nothing up front) |

The 12-month table spreads Total Annual Orders across the year as a straight-line ramp starting from Month 1 Orders, so the months always sum exactly to the annual total. When Total Annual Orders = 12 × Month 1 Orders (the default), every month is flat.

To change any assumption (fee rate, split, launch fee, default inputs), edit the constants at the top of `lib/model.js` — the calculator cards and the monthly table both read from that one file.

## Run locally

Requires Node.js 18.17 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Production build (what Vercel runs)

```bash
npm run build
npm start
```

## Deploy to Vercel via GitHub

1. Push this folder to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Vialora storefront revenue calculator"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. In Vercel, click **Add New → Project**, import the repo, and accept the defaults (framework is auto-detected as Next.js). No environment variables are needed.
3. Deploy. Every push to `main` redeploys automatically.

## Project structure

```
app/
  layout.js        # fonts + metadata
  page.js          # renders the calculator
  globals.css      # brand styling (navy / cream / gold)
components/
  StorefrontCalculator.jsx   # all three sections, client component
  icons.js                   # inline SVG icons + Vialora mark
lib/
  model.js         # revenue math — single source of truth
```
