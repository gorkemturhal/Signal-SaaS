import type { Status } from "@/components/ui";
import { BOARD, SLACK_REQUEST } from "./data";

/* Per-request content for the detail page. Name, status, ARR and customer counts come from the board,
   so the board, the requests table and the detail page always agree. Everything is mock data. */

type Tone = "success" | "warning" | "error" | "neutral" | "info";
export type Message = { quote: string; tags: string[]; sentiment: { tone: Tone; label: string }; source: string; who: string; ago: string };
export type Account = { logo: string; name: string; contact: string; messages: string; renews: string; arr: string };
export type ActivityItem = { icon: string; title: string; desc: string; date: string; risk?: boolean };
export type RequestDetail = {
  slug: string;
  name: string;
  status: Status;
  description: string;
  arr: string;
  customers: number;
  messages: number;
  pending?: number;
  risk?: { meter: number; amount: string };
  opened: string;
  updated: string;
  openFor: string;
  quotes: Message[];
  atRisk: Account[];
  others: Account[];
  activity: ActivityItem[];
  /** Already decided: shown instead of the decision form. */
  decided?: { icon: string; label: string; meta: string; reason: string };
  insight?: { message: string; detail: string };
  defaultReason: string;
  /** Shipped requests link to their customer update. */
  notify?: "pending" | "sent";
};

const ACC = {
  n: { logo: "northwind", name: "Northwind", contact: "Liam Foster", arr: "$48k", renews: "Renews Mar 2" },
  b: { logo: "brightline", name: "Brightline", contact: "Maya Collins", arr: "$36k", renews: "Renews Dec 14 · 35 days" },
  a: { logo: "arcadia", name: "Arcadia Labs", contact: "Chris Walker", arr: "$22k", renews: "Renews Jan 9 · 61 days" },
  k: { logo: "kestrel", name: "Kestrel", contact: "Alex Morgan", arr: "$14k", renews: "Renews Jun 20" },
} as const;
type AccKey = keyof typeof ACC;

const SENT: Record<string, Tone> = { Negative: "error", Mixed: "warning", Positive: "success" };
/** q(quote, source, account, ago, sentiment, tags) */
function q(quote: string, source: string, acc: AccKey, ago: string, sentiment: "Negative" | "Mixed" | "Positive" = "Mixed", tags: string[] = []): Message {
  const a = ACC[acc];
  const who = source === "salesforce" ? `${a.name === "Arcadia Labs" ? "Chris Walker" : "Jordan Hale"} (AE) · ${a.name} · ${a.arr} ARR` : `${a.contact} · ${a.name} · ${a.arr} ARR`;
  return { quote: `“${quote}”`, tags, sentiment: { tone: SENT[sentiment], label: sentiment }, source, who, ago };
}

type Entry = {
  description: string;
  messages: number;
  opened: string;
  openFor: string;
  updated: string;
  lastAsked: string;
  quotes: Message[];
  decidedOn?: string;
  reason?: string;
  notified?: string;
};

const ENTRIES: Record<string, Entry> = {
  "gantt-export-to-pdf": {
    description: "Teams want to share the Gantt chart with clients as a clean, paginated PDF.",
    messages: 158, opened: "Jul 2", openFor: "131 days", updated: "5 h ago", lastAsked: "Nov 6",
    quotes: [
      q("We screenshot the Gantt and stitch it together for every client review.", "intercom", "n", "1d", "Negative"),
      q("Prospect asked for a printable timeline in the security review.", "salesforce", "a", "4d"),
      q("A PDF with our logo would make the weekly status mail much easier.", "slack", "k", "1w"),
    ],
  },
  "custom-report-builder": {
    description: "Customers want to build their own reports instead of exporting to spreadsheets.",
    messages: 74, opened: "Aug 30", openFor: "72 days", updated: "1 d ago", lastAsked: "Nov 3",
    quotes: [
      q("We export every Friday and rebuild the same pivot table by hand.", "intercom", "b", "3d", "Negative"),
      q("Finance needs utilisation per client, the default reports stop at projects.", "slack", "n", "6d"),
      q("Being able to save a filtered view as a report would cover most of it.", "intercom", "k", "2w"),
    ],
  },
  "gantt-critical-path": {
    description: "Highlight the chain of tasks that decides the end date of a project.",
    messages: 118, opened: "Jun 14", openFor: "149 days", updated: "2 d ago", lastAsked: "Nov 1",
    quotes: [
      q("When one task slips we can’t see what else moves with it.", "slack", "n", "2d", "Negative"),
      q("Our construction clients expect a critical path, it’s table stakes for them.", "salesforce", "a", "5d"),
      q("Even a highlight on the longest chain would help.", "intercom", "b", "1w"),
    ],
  },
  "zapier-triggers": {
    description: "Fire Zapier workflows when a task changes status.",
    messages: 172, opened: "May 20", openFor: "174 days", updated: "3 h ago", lastAsked: "Nov 7",
    quotes: [
      q("We want a Slack post and a CRM update the moment a task hits Done.", "intercom", "k", "5h"),
      q("Our ops team polls the API every five minutes as a workaround.", "slack", "n", "3d", "Negative"),
      q("Status-change triggers are the only thing stopping us from dropping our other tool.", "salesforce", "a", "1w"),
    ],
  },
  "calendar-sync-outlook": {
    description: "Two-way sync between task due dates and Outlook calendars.",
    messages: 88, opened: "Sep 3", openFor: "68 days", updated: "1 d ago", lastAsked: "Nov 4",
    quotes: [
      q("Half the company lives in Outlook, they never see Flowboard deadlines.", "intercom", "b", "1d", "Negative"),
      q("Google Calendar sync works great, we just need the same for Outlook.", "slack", "n", "4d"),
      q("Read-only sync would already be enough to start.", "intercom", "k", "2w"),
    ],
  },
  "task-dependencies-view": {
    description: "A list view of what each task is waiting on and what it blocks.",
    messages: 64, opened: "Sep 21", openFor: "50 days", updated: "4 d ago", lastAsked: "Oct 30",
    quotes: [
      q("Dependencies only show on the Gantt, our devs never open it.", "slack", "k", "4d"),
      q("A ‘blocked by’ column in the list would be perfect.", "intercom", "n", "1w"),
      q("We lose a day every sprint to tasks nobody knew were blocked.", "intercom", "b", "2w", "Negative"),
    ],
  },
  "mobile-calendar-view": {
    description: "A calendar of tasks and deadlines in the iOS and Android apps.",
    messages: 214, opened: "Apr 11", openFor: "213 days", updated: "2 h ago", lastAsked: "Nov 8",
    decidedOn: "Nov 4", reason: "Most requested by ARR and a blocker for two renewals. Week view first, month view after.",
    quotes: [
      q("We plan our week on phones. Without a mobile calendar view the team keeps going back to spreadsheets.", "intercom", "n", "2h", "Mixed", ["Renewal blocker"]),
      q("Field teams can’t see what’s due today without a laptop.", "slack", "b", "1d", "Negative"),
      q("Renewal depends on mobile planning, they are piloting another tool.", "salesforce", "a", "3d", "Negative", ["Renewal blocker"]),
    ],
  },
  "time-tracking-per-task": {
    description: "Log time against individual tasks and roll it up per project.",
    messages: 141, opened: "Jun 2", openFor: "160 days", updated: "1 d ago", lastAsked: "Nov 2",
    decidedOn: "Oct 30", reason: "Agencies bill by task. Starts with a timer and manual entries, reports follow.",
    quotes: [
      q("We bill clients by task and copy hours from another app every month.", "intercom", "b", "2d", "Negative"),
      q("A simple timer on the task would cover 90% of what we need.", "slack", "k", "5d"),
      q("Time per task is the first thing our clients ask about.", "salesforce", "a", "2w"),
    ],
  },
  "offline-mode-on-mobile": {
    description: "Read and update tasks without a connection, sync when back online.",
    messages: 95, opened: "Jul 19", openFor: "113 days", updated: "3 d ago", lastAsked: "Oct 28",
    decidedOn: "Oct 22", reason: "Needed by field teams. Read-only offline first, then queued edits.",
    quotes: [
      q("Our site managers lose signal on half the job sites.", "intercom", "n", "3d", "Negative"),
      q("Even read-only offline would help, they need the task list on site.", "slack", "b", "1w"),
      q("The app shows a blank screen in the subway.", "intercom", "k", "2w", "Negative"),
    ],
  },
  "portfolio-view": {
    description: "See the health of every project in one place.",
    messages: 59, opened: "Aug 8", openFor: "93 days", updated: "2 d ago", lastAsked: "Oct 26",
    decidedOn: "Oct 20", reason: "Requested by leadership at our largest accounts. Status and dates first.",
    quotes: [
      q("Our directors open twelve projects every Monday to see what’s late.", "salesforce", "a", "4d", "Negative"),
      q("One page with all project statuses would replace our weekly deck.", "intercom", "n", "1w"),
      q("We’d like to group projects by client.", "slack", "k", "2w"),
    ],
  },
  "workload-heatmap": {
    description: "Show who is over or under capacity across projects.",
    messages: 47, opened: "Aug 25", openFor: "76 days", updated: "5 d ago", lastAsked: "Oct 24",
    decidedOn: "Oct 18", reason: "Helps teams plan around capacity before work slips.",
    quotes: [
      q("We only find out someone is overloaded when deadlines slip.", "slack", "b", "5d", "Negative"),
      q("A weekly heatmap per person would make planning much easier.", "intercom", "n", "1w"),
      q("Please include time off in the capacity.", "intercom", "k", "3w"),
    ],
  },
  "slack-app-home-tab": {
    description: "A personal Flowboard summary inside the Slack app’s Home tab.",
    messages: 52, opened: "Sep 9", openFor: "62 days", updated: "6 d ago", lastAsked: "Oct 22",
    decidedOn: "Oct 15", reason: "Brings due tasks to where teams already work.",
    quotes: [
      q("Our team lives in Slack, they’d check tasks there every morning.", "slack", "k", "6d"),
      q("A list of my tasks due today in Slack would be enough.", "slack", "b", "2w"),
      q("We’d use it instead of the daily email.", "intercom", "n", "3w"),
    ],
  },
  "sso-scim-provisioning": {
    description: "Sign in with Okta or Azure AD and provision users automatically.",
    messages: 96, opened: "Mar 3", openFor: "252 days", updated: "1 h ago", lastAsked: "Nov 8",
    decidedOn: "Oct 14", reason: "Blocking renewals at three enterprise accounts. Okta first, Azure AD next.",
    quotes: [
      q("IT won’t approve the renewal until we can provision users through Okta.", "salesforce", "a", "5h", "Negative", ["Renewal blocker"]),
      q("Offboarding by hand is a security finding in our audit.", "intercom", "b", "2d", "Negative"),
      q("SAML login alone would unblock the pilot.", "slack", "n", "1w"),
    ],
  },
  "two-factor-authentication": {
    description: "Require a second factor at sign-in for every member of a workspace.",
    messages: 63, opened: "May 6", openFor: "188 days", updated: "1 d ago", lastAsked: "Nov 1",
    decidedOn: "Oct 9", reason: "Required by security reviews. Authenticator apps first, enforcement per workspace.",
    quotes: [
      q("Our security questionnaire asks for enforced 2FA.", "salesforce", "a", "1d", "Negative"),
      q("Admins need to require it, not just offer it.", "intercom", "n", "5d"),
      q("Authenticator apps are fine, no SMS needed.", "slack", "k", "2w"),
    ],
  },
  "bulk-archive-projects": {
    description: "Archive many finished projects at once.",
    messages: 41, opened: "Aug 12", openFor: "89 days", updated: "3 d ago", lastAsked: "Oct 20",
    decidedOn: "Oct 25", reason: "Quick win for workspaces with hundreds of old projects.",
    quotes: [
      q("We have 300 finished projects and archive them one by one.", "intercom", "b", "3d", "Negative"),
      q("Select-all on the project list would do it.", "slack", "n", "1w"),
      q("Archived projects should stay searchable.", "intercom", "k", "3w"),
    ],
  },
  "gantt-baseline": {
    description: "Save a baseline and compare the current plan against it.",
    messages: 57, opened: "Jul 28", openFor: "104 days", updated: "2 d ago", lastAsked: "Oct 29",
    decidedOn: "Oct 27", reason: "Asked for by PMOs to report slippage against the original plan.",
    quotes: [
      q("Clients ask how far we are from the original plan, we can’t show it.", "salesforce", "a", "2d"),
      q("A ghost bar for the baseline dates is all we need.", "intercom", "n", "1w"),
      q("We keep a copy of the project as a manual baseline.", "slack", "b", "2w", "Negative"),
    ],
  },
  "bulk-edit-tasks": {
    description: "Change the owner, due date or status of many tasks at once.",
    messages: 87, opened: "Apr 2", openFor: "209 days", updated: "12 d ago", lastAsked: "Oct 20",
    decidedOn: "Oct 28", reason: "Top request from agencies. Owner, due date and status in one action.",
    quotes: [
      q("Editing tasks one by one takes forever when a sprint slips.", "slack", "b", "Sep 12", "Negative"),
      q("We reassign forty tasks every Monday, one at a time.", "intercom", "n", "Aug 29", "Negative"),
      q("Changing due dates in bulk would save our PMs hours.", "intercom", "k", "Oct 2"),
    ],
  },
  "dark-mode-gantt": {
    description: "A dark theme for the Gantt chart and timeline.",
    messages: 46, opened: "May 15", openFor: "159 days", updated: "19 d ago", lastAsked: "Oct 12",
    decidedOn: "Oct 21", reason: "Most requested by teams working late shifts.",
    quotes: [
      q("The Gantt is the only bright screen left in our setup.", "slack", "k", "Sep 4"),
      q("Our support team works nights, dark mode would really help.", "intercom", "n", "Aug 18"),
      q("Please match the app’s dark theme on the timeline too.", "intercom", "b", "Sep 20"),
    ],
  },
  "recurring-tasks": {
    description: "Repeat tasks daily, weekly or monthly.",
    messages: 38, opened: "Jun 9", openFor: "145 days", updated: "Nov 8", lastAsked: "Oct 1",
    decidedOn: "Nov 1", notified: "Nov 8", reason: "Replaces copy-pasted weekly checklists.",
    quotes: [
      q("We copy the same weekly checklist every Monday.", "intercom", "n", "Aug 3", "Negative"),
      q("Monthly invoices should create themselves.", "slack", "b", "Sep 1"),
      q("Repeat on weekdays only, please.", "intercom", "k", "Sep 22"),
    ],
  },
  "custom-fields": {
    description: "Add your own fields to tasks: text, numbers, dates and dropdowns.",
    messages: 112, opened: "Feb 20", openFor: "227 days", updated: "Oct 12", lastAsked: "Sep 25",
    decidedOn: "Oct 5", notified: "Oct 12", reason: "Unlocks client and budget tracking for agencies.",
    quotes: [
      q("We track client and budget in the task title today.", "intercom", "b", "Jun 2", "Negative"),
      q("A dropdown field for priority tiers would fix our triage.", "slack", "n", "Jul 14"),
      q("Custom fields are a must for our procurement checklist.", "salesforce", "a", "Aug 9"),
    ],
  },
  "task-priority-field": {
    description: "A built-in priority on every task, with sorting and filters.",
    messages: 44, opened: "Jul 1", openFor: "92 days", updated: "Oct 8", lastAsked: "Sep 18",
    decidedOn: "Oct 1", notified: "Oct 8", reason: "Small change, asked for by every new team.",
    quotes: [
      q("We use emojis in titles to mark priority.", "slack", "k", "Jul 20"),
      q("Sorting the list by priority would save our standups.", "intercom", "n", "Aug 11"),
      q("Please make it filterable on the board.", "intercom", "b", "Sep 2"),
    ],
  },
  "board-filters": {
    description: "Filter the board by assignee, label and due date.",
    messages: 66, opened: "Jun 23", openFor: "95 days", updated: "Oct 3", lastAsked: "Sep 12",
    decidedOn: "Sep 26", notified: "Oct 3", reason: "Large boards became hard to scan.",
    quotes: [
      q("Our board has 400 cards, I only want to see mine.", "slack", "b", "Jul 8", "Negative"),
      q("Filter by label and save it as a view, please.", "intercom", "n", "Aug 2"),
      q("Due this week is the filter we’d use most.", "intercom", "k", "Aug 30"),
    ],
  },
};

const ORD = (n: number) => `${n}${n % 100 >= 11 && n % 100 <= 13 ? "th" : ({ 1: "st", 2: "nd", 3: "rd" } as Record<number, string>)[n % 10] ?? "th"}`;
const msgCount = (q: Message[], acc: string) => q.filter((m) => m.who.includes(acc)).length;

function build(slug: string): RequestDetail | null {
  const col = BOARD.find((c) => c.cards.some((x) => x.slug === slug));
  const card = col?.cards.find((x) => x.slug === slug);
  if (!col || !card) return null;
  const status = col.status;
  const customers = Number(card.customers);

  if (slug === SLACK_REQUEST.slug) {
    return {
      slug, name: card.title, status, description: SLACK_REQUEST.description, arr: card.arr!, customers, messages: 132, pending: 31,
      risk: { meter: 2, amount: "$58k" }, opened: "Aug 18", updated: "2 h ago", openFor: "83 days",
      quotes: SLACK_REQUEST.messages, atRisk: SLACK_REQUEST.atRisk, others: SLACK_REQUEST.others, activity: SLACK_REQUEST.activity,
      insight: { message: "31 pending messages may be two separate asks.", detail: "Email digests and Slack alerts · 81% confidence" },
      defaultReason: "Renewal blocker for Arcadia Labs. Starting with Slack alert controls, then email digests.",
    };
  }

  const e = ENTRIES[slug];
  if (!e) return null;
  const risk = card.risk ? { meter: card.risk.meter, amount: card.risk.label.replace(" at risk", "") } : undefined;
  const account = (k: AccKey) => {
    const n = Math.max(1, msgCount(e.quotes, ACC[k].name));
    return { ...ACC[k], messages: `${n} message${n > 1 ? "s" : ""}` };
  };
  const atRisk = risk ? [account("b"), account("a")] : [];
  const others = (risk ? (["n", "k"] as AccKey[]) : (["n", "b", "k"] as AccKey[])).map((k) => ({ ...account(k), renews: ACC[k].renews.split(" · ")[0] }));
  const last = e.quotes[0];
  const lastAcc = last.who.split(" · ")[1];
  const lastSrc = { slack: "Slack", intercom: "Intercom", salesforce: "Salesforce" }[last.source] ?? last.source;

  const activity: ActivityItem[] = [];
  if (e.notified) activity.push({ icon: "send", title: "Customers notified", desc: `${customers} customers, each in their own thread`, date: e.notified });
  if (status === "Shipped") activity.push({ icon: "status-shipped", title: "Shipped", desc: "Released to every workspace", date: e.decidedOn! });
  if (status === "In progress") activity.push({ icon: "status-in-progress", title: "Moved to In progress", desc: `Due ${card.third?.label}`, date: e.decidedOn! });
  if (status === "Planned") activity.push({ icon: "status-planned", title: "Planned by Emily Carter", desc: "Moved to Next on the board", date: e.decidedOn! });
  if (risk) activity.push({ icon: "alert-triangle", risk: true, title: `Risk rose to ${risk.amount}`, desc: "Arcadia Labs called it a renewal blocker", date: e.lastAsked });
  if (status === "Considering") activity.push({ icon: "users", title: `${ORD(customers)} customer asked`, desc: `${lastAcc}, via ${lastSrc}`, date: e.lastAsked });
  activity.push({ icon: "status-considering", title: "Set to Considering", desc: "Automatically, when the request was created", date: e.opened });

  const decided =
    status === "Planned" ? { icon: "status-planned", label: "Planned for Q1", meta: "Board · Next", reason: e.reason! }
    : status === "In progress" ? { icon: "status-in-progress", label: `In progress · due ${card.third?.label}`, meta: "Board · Now", reason: e.reason! }
    : status === "Shipped" ? { icon: "status-shipped", label: `Shipped ${e.decidedOn}`, meta: e.notified ? `Notified ${e.notified}` : `${customers} waiting for an update`, reason: e.reason! }
    : undefined;

  return {
    slug, name: card.title, status, description: e.description,
    arr: card.arr ?? `$${Math.round(customers * 9.6)}k`,
    customers, messages: e.messages, risk, opened: e.opened, updated: e.updated, openFor: e.openFor,
    quotes: e.quotes, atRisk, others, activity, decided,
    defaultReason: `Requested by ${customers} customers worth ${card.arr ?? "their renewals"}.`,
    notify: status === "Shipped" ? (e.notified ? "sent" : "pending") : undefined,
  };
}

export function getRequest(slug: string) {
  return build(slug);
}

export const REQUEST_SLUGS = BOARD.flatMap((c) => c.cards.map((x) => x.slug)).filter((s) => build(s));
