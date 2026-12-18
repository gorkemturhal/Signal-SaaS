"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { InsightBanner } from "./InsightBanner";
import { SaveLabel, TOAST_DELAY_MS, dimClass, lockedClass, useSaving } from "./saving";
import { Toast } from "./Toast";
import { Badge, Button, ButtonLink, Card, CardHeader, Checkbox, Collapse, Logo, MetaItem, SegmentMeter, StatusBadge } from "./ui";
import type { Account, RequestDetail as Req } from "@/lib/requests";

type Decision = { icon: string; label: string; meta: string; reason: string; notify: boolean };
const PLANNED = { icon: "status-planned", label: "Planned for Q1", meta: "Board · Next" };

function TopBar({ R }: { R: Req }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-4 py-3">
      <nav aria-label="Breadcrumb" className="flex items-center gap-3">
        <Link href="/" aria-label="Back to dashboard" className="grid size-8 place-items-center rounded-control text-icon-primary hover:bg-bg-subtle">
          <Icon name="arrow-left" />
        </Link>
        <span className="t-body-md text-text-tertiary">/</span>
        <Link href="/requests" className="flex items-center gap-1 rounded-md t-label-md text-text-secondary transition-colors duration-[120ms] hover:text-text-primary">
          <Icon name="tag" className="text-icon-secondary" /> Requests <Badge>46</Badge>
        </Link>
        <span className="t-body-md text-text-tertiary">/</span>
        <span className="t-label-md text-text-primary" aria-current="page">{R.name}</span>
      </nav>
      <Button
        size="md"
        onClick={() => { navigator.clipboard?.writeText(location.href); setCopied(true); setTimeout(() => setCopied(false), 1600); }}
      >
        <span key={copied ? "copied" : "copy"} className="swap inline-flex items-center gap-1.5">
          <Icon name={copied ? "check" : "link"} />
          {copied ? "Copied" : "Copy link"}
        </span>
      </Button>
    </div>
  );
}

function Messages({ R }: { R: Req }) {
  return (
    <Card className="flex flex-col gap-4">
      <CardHeader title="Messages" action={`View all ${R.messages}`} />
      <div>
        {R.quotes.map((m, i) => (
          <article key={m.who} className={`flex flex-col gap-3 ${i ? "pt-4" : ""} ${i < R.quotes.length - 1 ? "border-b border-border-subtle pb-4" : ""}`}>
            <div className="flex flex-col gap-2">
              <p className="t-body-md text-text-primary">{m.quote}</p>
              <div className="flex gap-1">
                {m.tags.map((t) => <Badge key={t}>{t}</Badge>)}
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

function AccountRow({ a, risk }: { a: Account; risk?: boolean }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <Logo name={a.logo} size={28} />
      <div className="flex flex-1 flex-col">
        <span className="t-label-md text-text-primary">{a.name}</span>
        <div className="flex items-center gap-3">
          <MetaItem icon="user">{a.contact}</MetaItem>
          <MetaItem icon="message">{a.messages}</MetaItem>
          <MetaItem icon="calendar" warning={risk}>{a.renews}</MetaItem>
        </div>
      </div>
      <span className={`t-num-sm ${risk ? "text-status-error-text" : "text-text-primary"}`}>{a.arr}</span>
    </div>
  );
}

function Customers({ R }: { R: Req }) {
  const others = R.customers - R.atRisk.length;
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="t-heading-section">Customers</h2>
          <p className="t-body-sm text-text-secondary">{R.customers} customers{R.risk ? ` · ${R.risk.amount} at risk` : ""}</p>
        </div>
        <Button variant="ghost">View all {R.customers}</Button>
      </div>
      {R.atRisk.length > 0 && (
        <>
          <p className="t-overline text-status-error-text">At risk · {R.atRisk.length}</p>
          <div className="-mt-3">{R.atRisk.map((a) => <AccountRow key={a.name} a={a} risk />)}</div>
          <div className="h-px bg-border-subtle" />
        </>
      )}
      <p className="t-overline text-text-tertiary">{R.atRisk.length ? "Others" : "All"} · {others}</p>
      <div className="-mt-3">{R.others.map((a) => <AccountRow key={a.name} a={a} />)}</div>
    </Card>
  );
}

function Property({ icon, label, children }: { icon: string; label: string; children: React.ReactNode }) {
  return (
    <div className="flex h-5 items-center justify-between">
      <span className="flex items-center gap-2 t-body-md text-text-secondary"><Icon name={icon} className="text-icon-secondary" />{label}</span>
      <span className="flex items-center gap-2">{children}</span>
    </div>
  );
}

function DecisionCard({ R, decision, justPlanned, onPlan, onDecline, onChange }: {
  R: Req; decision: Decision | null; justPlanned: boolean; onPlan: (d: Decision) => void; onDecline: (d: Decision) => void; onChange: () => void;
}) {
  const [reason, setReason] = useState("");
  const [notify, setNotify] = useState(true);
  const { saving, save } = useSaving<"plan" | "decline">();

  return (
    <Card className="flex flex-col gap-4">
      <h2 className="t-heading-section">Decision</h2>
      <div className="flex flex-col gap-3">
        <Property icon="dollar" label="Requested ARR"><span className="t-num-sm">{R.arr}</span></Property>
        <Property icon="alert-triangle" label="At churn risk">
          {R.risk ? <><SegmentMeter value={R.risk.meter} /><span className="t-num-sm text-data-negative">{R.risk.amount}</span></> : <span className="t-body-md text-text-tertiary">None</span>}
        </Property>
        <Property icon="users" label="Customers"><span className="t-num-sm">{R.customers}</span></Property>
        <Property icon="message" label="Messages"><span className="t-body-md">{R.messages}{R.pending ? ` · ${R.pending} pending` : ""}</span></Property>
        <Property icon="clock" label={R.status === "Shipped" ? "Was open for" : "Open for"}><span className="t-body-md">{R.openFor}</span></Property>
      </div>

      {decision ? (
        <div key="done" className="enter flex flex-col gap-3 rounded-inset bg-bg-subtle p-4">
          <div className="flex items-center gap-2">
            <Icon name={decision.icon} className="text-icon-primary" />
            <span className="flex-1 t-label-md">{decision.label}</span>
            <span className="t-caption text-text-tertiary">{decision.meta}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="t-caption text-text-tertiary">Reason</span>
            <p className="t-body-sm text-text-primary">{decision.reason || R.defaultReason}</p>
          </div>
          {decision.notify && (
            <span className="flex items-center gap-1.5 t-caption text-text-secondary"><Icon name="check" size={14} className="text-icon-secondary" />{R.customers} customers will be notified when it ships</span>
          )}
        </div>
      ) : (
        <form key="form" id="decide" className="enter flex flex-col gap-4 rounded-inset bg-bg-canvas p-4" aria-busy={!!saving} onSubmit={(e) => { e.preventDefault(); save("plan", () => onPlan({ ...PLANNED, reason, notify })); }}>
          <div inert={!!saving} className={`flex flex-col gap-4 ${dimClass} ${saving ? "opacity-50" : ""}`}>
          <label className="flex flex-col gap-1.5">
            <span className="t-label-sm text-text-primary">Reason</span>
            <input
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Why plan or decline this?"
              className="h-8 rounded-control bg-bg-control px-3 t-body-md shadow-control outline-none transition-shadow duration-[160ms] ease-[var(--ease-out)] placeholder:text-text-tertiary focus:shadow-[0_0_0_1px_var(--color-border-focus),0_0_0_4px_#3b82f652]"
            />
            <span className="t-caption text-text-tertiary">Shown to your team and in the customer update.</span>
          </label>
          <Checkbox checked={notify} onChange={setNotify}>Notify {R.customers} customers when it ships</Checkbox>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className={`grid ${dimClass} ${saving?.action === "plan" ? lockedClass : ""}`}>
              <Button
                type="button"
                aria-disabled={!!saving}
                className={saving ? "pointer-events-none" : ""}
                onClick={() => save("decline", () => onDecline({ icon: "close", label: "Not planned", meta: "Board · Closed", reason, notify: false }))}
              >
                <SaveLabel saving={saving?.action === "decline" ? saving : null} idle="Not planned" pending="Saving…" done="Saved" />
              </Button>
            </div>
            <div className={`grid ${dimClass} ${saving?.action === "decline" ? lockedClass : ""}`}>
              <Button type="submit" variant="primary" aria-disabled={!!saving} className={saving ? "pointer-events-none" : ""}>
                <SaveLabel saving={saving?.action === "plan" ? saving : null} idle="Plan it" pending="Planning…" done="Planned" />
              </Button>
            </div>
            <span role="status" className="sr-only">{saving ? (saving.phase === "pending" ? "Saving decision" : "Decision saved") : ""}</span>
          </div>
        </form>
      )}

      {decision && (
        <div className="enter grid grid-cols-2 gap-2">
          {R.notify ? (
            <>
              <ButtonLink href="/board">Open on board</ButtonLink>
              <ButtonLink href={`/notify/${R.slug}`} variant="primary">{R.notify === "sent" ? "View update" : "Notify customers"}</ButtonLink>
            </>
          ) : (
            <>
              <Button onClick={onChange}>Change decision</Button>
              <ButtonLink href={justPlanned ? `/board?planned=${R.slug}` : "/board"} variant="primary">Open on board</ButtonLink>
            </>
          )}
        </div>
      )}
    </Card>
  );
}

function Activity({ R, planned }: { R: Req; planned: boolean }) {
  const items = planned
    ? [{ icon: "status-planned", title: "Planned by Emily Carter", desc: `Moved to Next · ${R.customers} to notify`, date: "Just now" }, ...R.activity]
    : R.activity;
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="t-heading-section">Activity</h2>
      <ol>
        {items.map((a, i) => (
          <li key={a.title} className={`relative flex gap-3 pb-4 last:pb-0 ${planned && i === 0 ? "enter" : ""}`}>
            {i < items.length - 1 && <span aria-hidden className="absolute top-7 bottom-0 left-[13px] w-px bg-border-default" />}
            <span className={`grid size-7 shrink-0 place-items-center rounded-full ${"risk" in a && a.risk ? "bg-status-error-bg text-status-error-text" : "bg-bg-subtle text-icon-secondary"}`}>
              <Icon name={a.icon} size={14} />
            </span>
            <div className="flex flex-1 flex-col gap-0.5 pt-1">
              <div className="flex items-baseline justify-between gap-2">
                <span className="t-label-md text-text-primary">{a.title}</span>
                <span className="t-caption text-text-tertiary">{a.date}</span>
              </div>
              <span className="t-caption text-text-secondary">{a.desc}</span>
            </div>
          </li>
        ))}
      </ol>
    </Card>
  );
}

export function RequestDetail({ R }: { R: Req }) {
  const initial: Decision | null = R.decided ? { ...R.decided, notify: false } : null;
  const [decision, setDecision] = useState<Decision | null>(initial);
  const [banner, setBanner] = useState(!!R.insight);
  const [toast, setToast] = useState<string | null>(null);
  const prevBanner = useRef(banner);
  const toastTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const justPlanned = !R.decided && !!decision;
  const status = justPlanned ? (decision!.label === "Not planned" ? R.status : "Planned") : R.status;

  const plan = (d: Decision) => {
    prevBanner.current = banner; setDecision(d); setBanner(false);
    // The toast follows the card change instead of competing with it.
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(d.label === "Not planned" ? "Marked as not planned" : "Moved to Next on the board"), TOAST_DELAY_MS);
  };
  const undo = () => { setDecision(initial); setBanner(prevBanner.current); };

  return (
    <>
      <TopBar R={R} />
      <header className="flex items-center gap-3 px-8 pt-6">
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center gap-2">
            <h1 className="t-heading-xl">{R.name}</h1>
            <span key={status} className="swap"><StatusBadge status={status} /></span>
          </div>
          <p className="t-body-md">{R.description}</p>
        </div>
        <span key={justPlanned ? "p" : "c"} className="swap t-caption text-text-tertiary">{justPlanned ? `${decision!.label === "Not planned" ? "Closed" : "Planned"} just now by Emily Carter` : `Opened ${R.opened} · updated ${R.updated}`}</span>
      </header>
      <div className="flex flex-col gap-6 px-8 pt-6 pb-8">
        {R.insight && (
          <Collapse open={banner}>
            <InsightBanner
              message={R.insight.message}
              detail={R.insight.detail}
              action={<Button>Review split</Button>}
              onDismiss={() => setBanner(false)}
            />
          </Collapse>
        )}
        <div className="grid grid-cols-[1fr_360px] items-start gap-6">
          <div className="flex flex-col gap-6"><Messages R={R} /><Customers R={R} /></div>
          <div className="flex flex-col gap-6">
            <DecisionCard R={R} decision={decision} justPlanned={justPlanned} onPlan={plan} onDecline={plan} onChange={() => setDecision(null)} />
            <Activity R={R} planned={justPlanned && decision!.label !== "Not planned"} />
          </div>
        </div>
      </div>
      {toast && <Toast text={toast} onUndo={undo} onClose={() => setToast(null)} />}
    </>
  );
}
