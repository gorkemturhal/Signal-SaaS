"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Icon } from "./Icon";
import { Badge, Button, ButtonLink, Card, CardHeader, Collapse, iconButtonClass, Logo, MetaItem, SegmentMeter, StatusBadge } from "./ui";
import { CUSTOMER_UPDATES, KPIS, LATEST_MESSAGES, TOP_REQUESTS } from "@/lib/data";

export function InsightBanner() {
  const [open, setOpen] = useState(true);
  return (
    <Collapse open={open}>
    <div
      className="relative flex items-center gap-4 overflow-hidden rounded-card py-3 pr-3 pl-4"
      style={{
        border: "1px solid transparent",
        background:
          "linear-gradient(var(--color-bg-surface),var(--color-bg-surface)) padding-box, linear-gradient(90deg,#bae6fd,#c4b5fd 40%,#f9a8d4 70%,#fed7aa) border-box",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(60% 140% at 0% 50%, #bae6fd59, transparent 70%), radial-gradient(40% 160% at 45% 50%, #c4b5fd33, transparent 70%), radial-gradient(40% 160% at 75% 50%, #f9a8d433, transparent 70%), radial-gradient(40% 160% at 100% 50%, #fed7aa59, transparent 70%)",
        }}
      />
      <p className="relative flex flex-1 items-center gap-2">
        <span className="t-label-md text-text-primary">A second account now calls Slack notifications a renewal blocker.</span>
        <span className="t-body-md text-text-secondary">+$22k at risk since Monday</span>
      </p>
      <div className="relative flex items-center gap-2">
        <ButtonLink href="/requests/slack-notifications-too-noisy">Review split</ButtonLink>
        <button onClick={() => setOpen(false)} aria-label="Dismiss" className={iconButtonClass}>
          <Icon name="close" size={12} />
        </button>
      </div>
    </div>
    </Collapse>
  );
}

export function Kpis() {
  return (
    <div className="grid grid-cols-3 gap-6">
      {KPIS.map((k) => (
        <Card key={k.label} className="flex flex-col gap-4">
          <div className="flex h-4 items-center justify-between">
            <span className="t-label-sm text-text-secondary">{k.label}</span>
            <Icon name={k.icon} className="text-icon-secondary" />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="t-num-xl text-text-primary">{k.value}</span>
              <span className={`inline-flex h-5 items-center rounded-md px-1.5 t-num-xs ${k.tone === "error" ? "bg-status-error-bg text-status-error-text" : "bg-bg-subtle text-text-secondary"}`}>
                {k.change}
              </span>
            </div>
            <span className="t-caption text-text-secondary">{k.context}</span>
          </div>
        </Card>
      ))}
    </div>
  );
}

export function TopRequests() {
  const router = useRouter();
  const cols = "-mx-2 grid grid-cols-[minmax(220px,3.2fr)_minmax(72px,0.6fr)_minmax(96px,1fr)_minmax(180px,1.6fr)_minmax(190px,1.45fr)] items-center gap-x-4 px-2";
  return (
    <Card className="flex flex-col gap-4">
      <CardHeader title="Top requests by revenue" action="View all 46" />
      <div role="table" aria-label="Top requests by revenue">
        <div role="row" className={`${cols} relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border-subtle after:transition-opacity after:duration-[120ms] [&:has(+[role=row]:hover)]:after:opacity-0`}>
          {["Request", "Customers"].map((h) => <span key={h} role="columnheader" className="py-1 t-caption text-text-secondary">{h}</span>)}
          <span role="columnheader" className="flex items-center gap-0.5 py-1 t-caption text-text-secondary">Requested ARR <Icon name="chevron-down" /></span>
          <span role="columnheader" className="py-1 pl-4 t-caption text-text-secondary">Share at churn risk</span>
          <span role="columnheader" className="py-1 t-caption text-text-secondary">Status</span>
        </div>
        {TOP_REQUESTS.map((r, i) => (
          <div
            key={r.slug}
            role="row"
            tabIndex={0}
            onClick={() => router.push(`/requests/${r.slug}`)}
            onKeyDown={(e) => e.key === "Enter" && router.push(`/requests/${r.slug}`)}
            className={`group ${cols} cursor-pointer rounded-control py-3 transition-colors duration-[120ms] ease-[ease] hover:bg-bg-subtle hover:after:opacity-0 focus-visible:outline-2 focus-visible:outline-border-focus ${i < TOP_REQUESTS.length - 1 ? "relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border-subtle after:transition-opacity after:duration-[120ms] [&:has(+[role=row]:hover)]:after:opacity-0" : ""}`}
          >
            <div role="cell" className="flex flex-col gap-1">
              <span className="t-label-md text-text-primary">{r.name}</span>
              <span className="t-caption text-text-secondary">{r.meta}</span>
            </div>
            <span role="cell" className="t-num-sm text-text-primary">{r.customers}</span>
            <span role="cell" className="t-num-sm text-text-primary">{r.arr}</span>
            <div role="cell" className="flex items-center gap-3 pl-4">
              {r.risk ? (
                <>
                  <SegmentMeter value={r.risk.meter} />
                  <span className="t-num-sm text-text-secondary">
                    <span className="text-status-error-text">{r.risk.label.split(" · ")[0]}</span> · {r.risk.label.split(" · ")[1]}
                  </span>
                </>
              ) : (
                <span className="t-num-sm text-text-tertiary">–</span>
              )}
            </div>
            <div role="cell" className="flex items-center gap-3">
              <StatusBadge status={r.status} />
              {r.decide && (
                <span onClick={(e) => e.stopPropagation()}>
                  <ButtonLink href={`/requests/${r.slug}#decide`}>Decide</ButtonLink>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function ChurnTrend() {
  // Plot area keeps Figma's proportions but stretches with the card: x in % of width, y in px.
  const H = 145;
  const pts: [number, number][] = [[0,103.74],[24.64,97.5],[49.27,88.92],[73.91,93.6],[98.55,75.66],[123.18,74.1],[147.82,64.74],[172.45,52.26],[197.09,42.12],[221.73,35.1],[246.36,17.16],[271,0]];
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  const pct = (x: number) => `${(x / 271) * 100}%`;
  return (
    <Card className="flex flex-col gap-2">
      <CardHeader title="Churn risk trend" action="View report" />
      <p className="pt-1.5 t-caption text-text-secondary">Last 12 weeks · up $133k, now $485k</p>
      <div className="grid grid-cols-[37px_1fr] gap-x-2 pt-2 pr-3">
        <div className="relative t-caption text-text-tertiary" style={{ height: H + 16 }}>
          {[["$500k", 4], ["$400k", 82], ["$300k", 160]].map(([l, y]) => <span key={l} className="absolute left-0" style={{ top: y }}>{l}</span>)}
        </div>
        <div className="relative" style={{ height: H + 16 }}>
          {[12, 90, 168].map((y) => <span key={y} className="absolute inset-x-0 h-px bg-border-subtle" style={{ top: y }} />)}
          <svg className="absolute inset-x-0 top-[24px] h-[145px] w-full overflow-visible" viewBox={`0 0 271 ${H}`} preserveAspectRatio="none" role="img" aria-label="ARR at churn risk rose from $352k to $485k over 12 weeks">
            <defs>
              <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--color-data-negative)" stopOpacity=".14" />
                <stop offset="1" stopColor="var(--color-data-negative)" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${d} L271 144.3 L0 144.3 Z`} fill="url(#area)" />
            <path d={d} fill="none" stroke="var(--color-data-negative)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="absolute size-2 -translate-1/2 rounded-full border-[1.5px] border-data-negative bg-bg-surface" style={{ left: pct(246.36), top: 24 + 17.16 }} />
          <span className="absolute size-2.5 -translate-1/2 rounded-full bg-data-negative" style={{ left: "100%", top: 24 }} />
          <span className="absolute -translate-x-full rounded border border-border-default bg-bg-surface px-1.5 py-0.5 t-caption whitespace-nowrap text-text-primary" style={{ left: `calc(${pct(246.36)} - 6px)`, top: 0 }}>Slack blocker · +$22k</span>
        </div>
        <span />
        <div className="relative h-4 t-caption text-text-tertiary">
          <span className="absolute left-0">Aug 18</span>
          <span className="absolute -translate-x-1/2" style={{ left: pct(98.55) }}>Sep 15</span>
          <span className="absolute -translate-x-1/2" style={{ left: pct(197.09) }}>Oct 13</span>
          <span className="absolute right-0">Nov 3</span>
        </div>
      </div>
    </Card>
  );
}

export function CustomerUpdates() {
  return (
    <Card className="flex flex-col gap-1">
      <CardHeader title="Customer updates" action="View all" />
      <div>
        {CUSTOMER_UPDATES.map((u, i) => (
          <div key={u.title} className={`flex items-center gap-3 py-3 ${i < CUSTOMER_UPDATES.length - 1 ? "border-b border-border-subtle" : "pb-0"}`}>
            <div className="flex flex-1 flex-col gap-1">
              <span className="t-label-sm text-text-primary">{u.title}</span>
              <div className="flex items-center gap-3">
                <MetaItem icon="users">{u.customers}</MetaItem>
                <MetaItem icon={u.second.icon} warning={"warning" in u.second && u.second.warning}>{u.second.label}</MetaItem>
              </div>
            </div>
            {u.action ? <Button iconRight="send">Notify</Button> : u.badge && <Badge tone={u.badge.tone}>{u.badge.label}</Badge>}
          </div>
        ))}
      </div>
    </Card>
  );
}

export function LatestMessages() {
  return (
    <Card className="flex flex-col gap-1">
      <CardHeader title="Latest messages" action="View all" />
      <div>
        {LATEST_MESSAGES.map((m, i) => (
          <article key={m.who} className={`flex flex-col gap-3 ${i === 0 ? "border-b border-border-subtle pt-3 pb-4" : "pt-4"}`}>
            <div className="flex flex-col gap-2">
              <p className="line-clamp-2 t-body-md text-text-primary">{m.quote}</p>
              <div className="flex gap-1">
                <Badge>{m.tag}</Badge>
                <Badge tone={m.sentiment.tone} outline dot>{m.sentiment.label}</Badge>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <Logo name={m.source} />
              <span className="flex-1 t-caption text-text-secondary">{m.who}</span>
              <span className="t-caption text-text-tertiary">{m.ago}</span>
            </div>
          </article>
        ))}
      </div>
    </Card>
  );
}

export function DashboardHeader() {
  return (
    <header className="flex items-center gap-3 px-8 pt-6">
      <div className="flex flex-1 flex-col gap-2">
        <h1 className="t-heading-xl text-text-primary">Good morning, Emily</h1>
        <p className="t-body-md text-text-primary">
          <b className="font-medium">$485k ARR</b> is at churn risk. <b className="font-medium">$58k</b> of it has no decision yet:{" "}
          <Link href="/requests/slack-notifications-too-noisy" className="font-medium hover:underline">Slack notifications too noisy</Link>.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <span className="t-caption text-text-tertiary">Synced 4 min ago</span>
        <Button size="md" icon="calendar" iconRight="chevron-down">This quarter</Button>
        <Button size="md" variant="primary" icon="share">Share report</Button>
      </div>
    </header>
  );
}
