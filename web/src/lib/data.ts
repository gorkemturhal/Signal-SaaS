import type { Status } from "@/components/ui";

export type Request = {
  slug: string;
  name: string;
  meta: string;
  customers: number;
  arr: string;
  arrValue: number;
  risk?: { meter: number; label: string };
  status: Status;
  decide?: boolean;
};

export const ALL_REQUESTS: Request[] = [
  { slug: "mobile-calendar-view", name: "Mobile calendar view", meta: "214 messages", customers: 38, arr: "$1.12M", arrValue: 1120, risk: { meter: 2, label: "$184k · 16%" }, status: "Planned" },
  { slug: "sso-scim-provisioning", name: "SSO & SCIM provisioning", meta: "96 messages", customers: 12, arr: "$864k", arrValue: 864, risk: { meter: 3, label: "$243k · 28%" }, status: "In progress" },
  { slug: "gantt-export-to-pdf", name: "Gantt export to PDF", meta: "158 messages", customers: 41, arr: "$538k", arrValue: 538, status: "Considering" },
  { slug: "slack-notifications-too-noisy", name: "Slack notifications too noisy", meta: "132 messages · 31 pending", customers: 29, arr: "$412k", arrValue: 412, risk: { meter: 2, label: "$58k · 14%" }, status: "Considering", decide: true },
  { slug: "custom-report-builder", name: "Custom report builder", meta: "74 messages", customers: 24, arr: "$326k", arrValue: 326, status: "Considering" },
  { slug: "time-tracking-per-task", name: "Time tracking per task", meta: "141 messages", customers: 22, arr: "$284k", arrValue: 284, status: "Planned" },
  { slug: "two-factor-authentication", name: "Two-factor authentication", meta: "63 messages", customers: 9, arr: "$251k", arrValue: 251, status: "In progress" },
  { slug: "gantt-critical-path", name: "Gantt critical path", meta: "118 messages", customers: 17, arr: "$233k", arrValue: 233, status: "Considering" },
  { slug: "zapier-triggers", name: "Zapier triggers for status changes", meta: "172 messages", customers: 26, arr: "$198k", arrValue: 198, status: "Considering" },
  { slug: "offline-mode-on-mobile", name: "Offline mode on mobile", meta: "95 messages", customers: 14, arr: "$176k", arrValue: 176, status: "Planned" },
];

export const TOP_REQUESTS = ALL_REQUESTS.slice(0, 5);

/** Totals across all 46 requests (the table shows the first page of 10). */
export const STATUS_COUNTS = { All: 46, Considering: 21, Planned: 14, "In progress": 11, Shipped: 12 } as const;

export const KPIS = [
  { label: "Requested ARR", icon: "dollar", value: "$6.8M", change: "+$620k", tone: "neutral" as const, context: "412 unique customers · 1,284 messages" },
  { label: "ARR at churn risk", icon: "alert-triangle", value: "$485k", change: "+$95k", tone: "error" as const, context: "7 customers mention a blocker" },
  { label: "ARR without a decision", icon: "clock", value: "$3.4M", change: "−$520k", tone: "neutral" as const, context: "21 of 46 requests still Considering" },
];

export const CUSTOMER_UPDATES = [
  { title: "Bulk edit tasks", customers: "22 customers", second: { icon: "clock", label: "Waiting 12 days" }, action: "notify" as const },
  { title: "Dark mode for Gantt", customers: "12 customers", second: { icon: "clock", label: "Waiting 19 days", warning: true }, action: "notify" as const },
  { title: "Recurring tasks", customers: "9 customers", second: { icon: "calendar", label: "Nov 8" }, badge: { tone: "info" as const, label: "Scheduled" } },
  { title: "Custom fields", customers: "31 customers", second: { icon: "calendar", label: "Oct 12" }, badge: { tone: "success" as const, label: "Notified" } },
];

export const LATEST_MESSAGES = [
  { quote: "“We plan our week on phones. Without a mobile calendar view the team keeps going back to spreadsheets.”", tag: "Mobile calendar view", sentiment: { tone: "warning" as const, label: "Mixed" }, source: "intercom", who: "Daniel Reed · Northwind · $48k ARR", ago: "2h" },
  { quote: "“IT won’t approve the renewal until we can provision users through Okta.”", tag: "SSO & SCIM provisioning", sentiment: { tone: "error" as const, label: "Negative" }, source: "salesforce", who: "Sarah Bennett · Lumen Health · $120k ARR", ago: "5h" },
];

export const SLACK_REQUEST = {
  slug: "slack-notifications-too-noisy",
  name: "Slack notifications too noisy",
  description: "Customers want fewer Slack alerts, grouped or sent as a daily email.",
  messages: [
    { quote: "“Our team muted the Flowboard channel. Every small edit sends a ping.”", tags: ["Renewal blocker"], sentiment: { tone: "warning" as const, label: "Negative" }, source: "slack", who: "Maya Collins · Brightline · $36k ARR", ago: "2d" },
    { quote: "“Renewal at risk: they need notification controls before Q1.”", tags: ["Renewal blocker"], sentiment: { tone: "warning" as const, label: "Negative" }, source: "salesforce", who: "Chris Walker (AE) · Arcadia Labs · $22k ARR", ago: "3d" },
    { quote: "“A daily summary email would be enough for our managers.”", tags: [], sentiment: { tone: "warning" as const, label: "Mixed" }, source: "intercom", who: "Liam Foster · Northwind · $48k ARR", ago: "5d" },
    { quote: "“Can we choose which projects post to Slack?”", tags: [], sentiment: { tone: "warning" as const, label: "Mixed" }, source: "slack", who: "Alex Morgan · Kestrel · $14k ARR", ago: "1w" },
  ],
  atRisk: [
    { logo: "brightline", name: "Brightline", contact: "Maya Collins", messages: "3 messages", renews: "Renews Dec 14 · 35 days", arr: "$36k" },
    { logo: "arcadia", name: "Arcadia Labs", contact: "Chris Walker", messages: "2 messages", renews: "Renews Jan 9 · 61 days", arr: "$22k" },
  ],
  others: [
    { logo: "northwind", name: "Northwind", contact: "Liam Foster", messages: "5 messages", renews: "Renews Mar 2", arr: "$48k" },
    { logo: "kestrel", name: "Kestrel", contact: "Alex Morgan", messages: "1 message", renews: "Renews Jun 20", arr: "$14k" },
  ],
  activity: [
    { icon: "alert-triangle", risk: true, title: "Risk rose to $58k", desc: "Arcadia Labs called it a renewal blocker", date: "Nov 7" },
    { icon: "sparkles", title: "AI suggested a split", desc: "Email digests and Slack alerts · 81%", date: "Nov 6" },
    { icon: "users", title: "29th customer asked", desc: "Kestrel, via Slack", date: "Nov 2" },
    { icon: "status-considering", title: "Set to Considering", desc: "Automatically, when the request was created", date: "Aug 18" },
  ],
};
