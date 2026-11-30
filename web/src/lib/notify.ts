import { BOARD } from "./data";
import { getRequest } from "./requests";

/* Customer updates for shipped features. Recipients are the people whose messages are on the request,
   so the notify page and the request page always quote the same customers. Mock data. */

export type Recipient = { name: string; first: string; company: string; logo: string; channel: string; source: string; where: string; date: string; quote: string };
export type Reply = { logo: string; who: string; meta: string; quote: string; ago: string };
export type Update = {
  slug: string;
  name: string;
  short: string;
  subject: string;
  body: string;
  shipped: string;
  waiting: string;
  customers: number;
  channels: { intercom: number; slack: number; email: number };
  recipients: Recipient[];
  replies: Reply[];
  stats: { read: number; replied: number };
  /** Set when the update already went out before this visit. */
  sentOn?: string;
};

type Entry = Omit<Update, "slug" | "name" | "customers" | "recipients" | "waiting" | "replies" | "stats"> & {
  replies: [string, string, string];
  ago: [string, string, string];
  stats?: { read: number; replied: number };
};

const ENTRIES: Record<string, Entry> = {
  "bulk-edit-tasks": {
    short: "bulk edit", subject: "Bulk edit is live, thanks to you", shipped: "Oct 28",
    body: "Bulk edit is now live. Select several tasks and change the owner, due date or status in one go.",
    channels: { intercom: 14, slack: 6, email: 2 }, stats: { read: 17, replied: 5 },
    replies: ["Finally! This saves us an hour every sprint planning.", "Tried it this morning, works great with our 200-task boards.", "Thanks for closing the loop on this."],
    ago: ["12 min", "18 min", "26 min"],
  },
  "dark-mode-gantt": {
    short: "dark mode on the Gantt", subject: "The Gantt now has a dark theme", shipped: "Oct 21",
    body: "The Gantt chart and timeline now follow your dark theme. Switch it on in Settings → Appearance.",
    channels: { intercom: 7, slack: 4, email: 1 },
    replies: ["Our night shift says thank you.", "Looks great, no more bright flash when we open the timeline.", "Switched the whole team over this morning."],
    ago: ["9 min", "21 min", "34 min"],
  },
  "recurring-tasks": {
    short: "recurring tasks", subject: "Recurring tasks are here", shipped: "Nov 1", sentOn: "Nov 8",
    body: "Tasks can now repeat daily, weekly or monthly, including weekdays only.",
    channels: { intercom: 5, slack: 3, email: 1 }, stats: { read: 8, replied: 4 },
    replies: ["Our Monday checklist builds itself now.", "Weekdays only was exactly what we needed.", "Set up our monthly invoices in five minutes."],
    ago: ["Nov 8", "Nov 9", "Nov 9"],
  },
  "custom-fields": {
    short: "custom fields", subject: "Custom fields are live", shipped: "Oct 5", sentOn: "Oct 12",
    body: "You can now add text, number, date and dropdown fields to any task.",
    channels: { intercom: 18, slack: 10, email: 3 }, stats: { read: 26, replied: 9 },
    replies: ["We moved client and budget out of the titles on day one.", "Dropdown fields fixed our triage.", "Procurement signed off thanks to this."],
    ago: ["Oct 12", "Oct 13", "Oct 15"],
  },
  "task-priority-field": {
    short: "a priority field", subject: "Tasks now have a priority", shipped: "Oct 1", sentOn: "Oct 8",
    body: "Every task now has a priority you can sort and filter by, on the list and the board.",
    channels: { intercom: 8, slack: 5, email: 1 }, stats: { read: 12, replied: 4 },
    replies: ["Goodbye emoji priorities.", "Our standups are shorter already.", "Filtering the board by priority is great."],
    ago: ["Oct 8", "Oct 8", "Oct 10"],
  },
  "board-filters": {
    short: "board filters", subject: "Filter your board", shipped: "Sep 26", sentOn: "Oct 3",
    body: "Filter the board by assignee, label and due date, and save filters as views.",
    channels: { intercom: 11, slack: 6, email: 2 }, stats: { read: 16, replied: 6 },
    replies: ["‘Only mine’ is my new favourite button.", "Saved views made our board usable again.", "Due this week is all we look at now."],
    ago: ["Oct 3", "Oct 4", "Oct 6"],
  },
};

const LOGOS: Record<string, string> = { Northwind: "northwind", Brightline: "brightline", "Arcadia Labs": "arcadia", Kestrel: "kestrel" };
const CHANNEL: Record<string, [string, string]> = { slack: ["Slack", "slack"], intercom: ["Intercom", "intercom"], salesforce: ["Email", "mail"] };

export function getUpdate(slug: string): Update | null {
  const e = ENTRIES[slug];
  const r = getRequest(slug);
  const card = BOARD.find((c) => c.status === "Shipped")?.cards.find((c) => c.slug === slug);
  if (!e || !r || !card) return null;
  const recipients: Recipient[] = r.quotes.map((m) => {
    const [name, company] = m.who.replace(/ \(AE\)/, "").split(" · ");
    const [channel, source] = CHANNEL[m.source] ?? ["Email", "mail"];
    const logo = LOGOS[company] ?? "flowboard";
    const where = channel === "Slack" ? `Slack · #flowboard-feedback · ${company}` : `${channel} · ${company}`;
    return { name, first: name.split(" ")[0], company, logo, channel, source, where, date: m.ago, quote: m.quote.replace(/[“”]/g, "") };
  });
  // Bulk edit matches the Figma screen: Alex Morgan was asked over email.
  if (slug === "bulk-edit-tasks") Object.assign(recipients[2], { channel: "Email", source: "mail", where: "Email · Kestrel" });
  const replies: Reply[] = [0, 2, 1].map((i, k) => {
    const p = recipients[i];
    return { logo: p.logo, who: p.name, meta: `${p.company} · ${p.channel}`, quote: `“${e.replies[k]}”`, ago: e.ago[k] };
  });
  const n = r.customers;
  return {
    ...e, slug, name: r.name, customers: n, recipients, replies,
    waiting: card.third?.label ?? "",
    stats: e.stats ?? { read: Math.round(n * 0.77), replied: Math.round(n * 0.23) },
  };
}

export const UPDATE_SLUGS = Object.keys(ENTRIES);
