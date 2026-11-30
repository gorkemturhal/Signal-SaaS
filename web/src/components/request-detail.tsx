"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Badge, Button, ButtonLink, Card, CardHeader, Collapse, iconButtonClass, Logo, MetaItem, SegmentMeter, StatusBadge } from "./ui";
import { SLACK_REQUEST as R } from "@/lib/data";

type Decision = { reason: string; notify: boolean };

function TopBar() {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-4 py-3">
      <nav aria-label="Breadcrumb" className="flex items-center gap-3">
        <Link href="/" aria-label="Back to dashboard" className="grid size-8 place-items-center rounded-control text-icon-primary hover:bg-bg-subtle">
          <Icon name="arrow-left" />
        </Link>
        <span className="t-body-md text-text-tertiary">/</span>
        <span className="flex items-center gap-1 t-label-md text-text-secondary">
          <Icon name="tag" className="text-icon-secondary" /> Requests <Badge>46</Badge>
        </span>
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

function SplitBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div
      className="relative flex items-center gap-4 overflow-hidden rounded-card py-3 pr-3 pl-4"
      style={{
        border: "1px solid transparent",
        background:
          "linear-gradient(var(--color-bg-surface),var(--color-bg-surface)) padding-box, linear-gradient(90deg,#bae6fd,#c4b5fd 40%,#f9a8d4 70%,#fed7aa) border-box",
      }}
    >
      <p className="relative flex-1 t-label-md text-text-primary">31 pending messages may be two separate asks: email digests and Slack alerts.</p>
      <div className="relative flex items-center gap-2">
        <Button>Review split</Button>
        <button onClick={onDismiss} aria-label="Dismiss" className={iconButtonClass}>
          <Icon name="close" size={12} />
        </button>
      </div>
    </div>
  );
}

function Messages() {
  return (
    <Card className="flex flex-col gap-4">
      <CardHeader title="Messages" action="View all 132" />
      <div>
        {R.messages.map((m, i) => (
          <article key={m.who} className={`flex flex-col gap-3 ${i ? "pt-4" : ""} ${i < R.messages.length - 1 ? "border-b border-border-subtle pb-4" : ""}`}>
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

function AccountRow({ a, risk }: { a: (typeof R.atRisk)[number]; risk?: boolean }) {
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

function Customers() {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex flex-col gap-1">
          <h2 className="t-heading-section">Customers</h2>
          <p className="t-body-sm text-text-secondary">29 customers · $58k at risk</p>
        </div>
        <Button variant="ghost">View all 29</Button>
      </div>
      <p className="t-overline text-status-error-text">At risk · 2</p>
      <div className="-mt-3">{R.atRisk.map((a) => <AccountRow key={a.name} a={a} risk />)}</div>
      <div className="h-px bg-border-subtle" />
      <p className="t-overline text-text-tertiary">Others · 27</p>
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

function DecisionCard({ decision, onPlan, onDecline, onChange }: {
  decision: Decision | null; onPlan: (d: Decision) => void; onDecline: (d: Decision) => void; onChange: () => void;
}) {
  const [reason, setReason] = useState("");
  const [notify, setNotify] = useState(true);
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="t-heading-section">Decision</h2>
      <div className="flex flex-col gap-3">
        <Property icon="dollar" label="Requested ARR"><span className="t-num-sm">$412k</span></Property>
        <Property icon="alert-triangle" label="At churn risk"><SegmentMeter value={2} /><span className="t-num-sm text-data-negative">$58k</span></Property>
        <Property icon="users" label="Customers"><span className="t-num-sm">29</span></Property>
        <Property icon="message" label="Messages"><span className="t-body-md">132 · 31 pending</span></Property>
        <Property icon="clock" label="Open for"><span className="t-body-md">83 days</span></Property>
      </div>

      {decision ? (
        <div key="done" className="enter flex flex-col gap-3 rounded-inset bg-bg-subtle p-4">
          <div className="flex items-center gap-2">
            <Icon name="status-planned" className="text-icon-primary" />
            <span className="flex-1 t-label-md">Planned for Q1</span>
            <span className="t-caption text-text-tertiary">Board · Next</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="t-caption text-text-tertiary">Reason</span>
            <p className="t-body-sm text-text-primary">{decision.reason || "Renewal blocker for Arcadia Labs. Starting with Slack alert controls, then email digests."}</p>
          </div>
          {decision.notify && (
            <span className="flex items-center gap-1.5 t-caption text-text-secondary"><Icon name="check" size={14} className="text-icon-secondary" />29 customers will be notified when it ships</span>
          )}
        </div>
      ) : (
        <form key="form" id="decide" className="enter flex flex-col gap-4 rounded-inset bg-bg-canvas p-4" onSubmit={(e) => { e.preventDefault(); onPlan({ reason, notify }); }}>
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
          <label className="flex cursor-pointer items-center gap-2 t-body-md">
            <input type="checkbox" checked={notify} onChange={(e) => setNotify(e.target.checked)} className="size-4 accent-[var(--color-brand-primary)]" />
            Notify 29 customers when it ships
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Button type="button" onClick={() => onDecline({ reason, notify })}>Not planned</Button>
            <Button type="submit" variant="primary">Plan it</Button>
          </div>
        </form>
      )}

      {decision && (
        <div className="enter grid grid-cols-2 gap-2">
          <Button onClick={onChange}>Change decision</Button>
          <ButtonLink href="/" variant="primary">Open on board</ButtonLink>
        </div>
      )}
    </Card>
  );
}

function Activity({ planned }: { planned: boolean }) {
  const items = planned
    ? [{ icon: "status-planned", title: "Planned by Emily Carter", desc: "Moved to Next · 29 to notify", date: "Just now" }, ...R.activity]
    : R.activity;
  return (
    <Card className="flex flex-col gap-4">
      <h2 className="t-heading-section">Activity</h2>
      <ol>
        {items.map((a, i) => (
          <li key={a.title} className={`relative flex gap-3 pb-4 last:pb-0 ${a.title.startsWith("Planned by") ? "enter" : ""}`}>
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

function Toast({ text, onUndo, onClose }: { text: string; onUndo: () => void; onClose: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const remaining = useRef(6000);
  const startedAt = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  // Exit is faster than enter; unmount once the exit transition has played.
  const close = useCallback(() => { setLeaving(true); window.setTimeout(onClose, 160); }, [onClose]);
  const pause = useCallback(() => { window.clearTimeout(timer.current); remaining.current -= Date.now() - startedAt.current; }, []);
  const resume = useCallback(() => { startedAt.current = Date.now(); timer.current = window.setTimeout(close, Math.max(remaining.current, 0)); }, [close]);

  useEffect(() => {
    resume();
    // Don't let the toast expire while the tab is hidden.
    const onVisibility = () => (document.hidden ? pause() : resume());
    document.addEventListener("visibilitychange", onVisibility);
    return () => { window.clearTimeout(timer.current); document.removeEventListener("visibilitychange", onVisibility); };
  }, [pause, resume]);

  return (
    <div
      role="status"
      data-leaving={leaving}
      onMouseEnter={pause}
      onMouseLeave={resume}
      className="toast fixed right-6 bottom-6 z-50 flex items-center gap-3 rounded-inset bg-bg-surface py-2.5 pr-2.5 pl-3 shadow-popover"
    >
      <Icon name="check-circle" className="text-status-success-solid" />
      <span className="t-label-md">{text}</span>
      <Button onClick={() => { onUndo(); close(); }}>Undo</Button>
      <button onClick={close} aria-label="Close" className={iconButtonClass}><Icon name="close" size={12} /></button>
    </div>
  );
}

export function RequestDetail() {
  const [decision, setDecision] = useState<Decision | null>(null);
  const [banner, setBanner] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const prevBanner = useRef(true);
  const planned = !!decision;

  const plan = (d: Decision) => { prevBanner.current = banner; setDecision(d); setBanner(false); setToast("Moved to Next on the board"); };
  const undo = () => { setDecision(null); setBanner(prevBanner.current); };

  return (
    <>
      <TopBar />
      <header className="flex items-center gap-3 px-8 pt-6">
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center gap-2">
            <h1 className="t-heading-xl">{R.name}</h1>
            <span key={planned ? "planned" : "considering"} className="swap"><StatusBadge status={planned ? "Planned" : "Considering"} /></span>
          </div>
          <p className="t-body-md">{R.description}</p>
        </div>
        <span key={planned ? "p" : "c"} className="swap t-caption text-text-tertiary">{planned ? "Planned just now by Emily Carter" : "Opened Aug 18 · updated 2 h ago"}</span>
      </header>
      <div className="flex flex-col gap-6 px-8 pt-6 pb-8">
        <Collapse open={banner}><SplitBanner onDismiss={() => setBanner(false)} /></Collapse>
        <div className="grid grid-cols-[1fr_360px] items-start gap-6">
          <div className="flex flex-col gap-6"><Messages /><Customers /></div>
          <div className="flex flex-col gap-6">
            <DecisionCard decision={decision} onPlan={plan} onDecline={plan} onChange={() => setDecision(null)} />
            <Activity planned={planned} />
          </div>
        </div>
      </div>
      {toast && <Toast text={toast} onUndo={undo} onClose={() => setToast(null)} />}
    </>
  );
}
