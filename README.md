# Signal

Customer feedback, weighed by the revenue behind it. A self-initiated product design concept by Görkem Turhal: Signal reads customer conversations from Slack, Intercom and Salesforce, groups them into requests, and ranks each one by the ARR of the customers who asked.

This repo holds the coded version of the design (built from the Figma library and screens) plus portfolio assets.

## Structure

| Path | What |
|---|---|
| `web/` | Next.js 15 + Tailwind 4 app. Dashboard and Request detail (with the Decide → Plan it flow) |
| `web/src/app/globals.css` | Design tokens exported from Figma (`Tokens / Color` light + dark, text styles, shadows) |
| `web/src/components/` | UI built from the library: Button, Badge, Status Badge, Segment Meter, Meta Item, cards, sidebar |
| `web/src/lib/data.ts` | Mock data, consistent with the Figma screens |
| `portfolio/` | Loop videos and LinkedIn copy rendered from the Figma screens |


## Run

```bash
cd web
npm install
npm run dev
```

Open http://localhost:3000. Click **Decide** on "Slack notifications too noisy" to open the request, then **Plan it** (Undo is available in the toast).

## Status

- Coded: Dashboard, Request detail (Considering → Planned)
- Designed in Figma, not coded yet: Onboarding, Requests, Board, Review queue, Notify customers
