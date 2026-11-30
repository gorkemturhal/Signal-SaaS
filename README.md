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

Open http://localhost:3000.

| Route | Screen |
|---|---|
| `/onboarding` → `/onboarding/sources` → `/onboarding/requests` | Workspace & role, connect sources, first requests |
| `/` | Dashboard |
| `/requests` | Requests list (status filter, search, ARR sort) |
| `/requests/slack-notifications-too-noisy` | Request detail: Decide → Plan it → Undo |
| `/board` | Board; "Open on board" after Plan it highlights the moved card |
| `/notify/bulk-edit-tasks` | Notify customers: draft → Send to 22 → delivery and replies |

## Status

- Coded: Onboarding, Dashboard, Requests, Request detail, Board, Notify customers
- Designed in Figma, not coded yet: Review queue (design still parked)
