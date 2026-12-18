"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { SaveLabel, TOAST_DELAY_MS, dimClass, lockedClass, useSaving } from "./saving";
import { Toast } from "./Toast";
import { TopBar } from "./TopBar";
import { Badge, Button, ButtonLink, Card, Logo, StatusBadge } from "./ui";
import type { Update } from "@/lib/notify";

function Token({ children }: { children: React.ReactNode }) {
  return <span className="rounded px-0.5 text-status-info-text">{`{${children}}`}</span>;
}

function SourceIcon({ source }: { source: string }) {
  return source === "mail" ? <Icon name="mail" className="text-icon-secondary" /> : <Logo name={source} />;
}

function Preview({ U, sent }: { U: Update; sent: boolean }) {
  const [i, setI] = useState(0);
  const r = U.recipients[i];
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex h-7 items-center justify-between">
        <h2 className="t-heading-section">{sent ? "Sent message" : "Preview"}</h2>
        <Button iconRight="chevron-down" onClick={() => setI((i + 1) % U.recipients.length)} aria-label={`Preview as ${r.name}, click for next recipient`}>{r.name}</Button>
      </div>
      <div key={i} className="swap flex flex-col gap-3 rounded-inset bg-bg-subtle p-4">
        <div className="flex items-center gap-2"><SourceIcon source={r.source} /><span className="t-caption text-text-secondary">{r.where}</span></div>
        <blockquote className="flex flex-col gap-0.5 border-l-2 border-border-default pl-2.5">
          <span className="t-caption text-text-tertiary">{r.name} · {r.date}</span>
          <span className="t-body-sm text-text-primary">“{r.quote}”</span>
        </blockquote>
        <div className="flex gap-3">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-bg-inverse t-caption text-text-inverse">E</span>
          <div className="flex flex-col gap-1">
            <span className="t-label-sm">Emily Carter · Flowboard</span>
            <p className="t-body-sm">Hi {r.first}, on {r.date} you told us: “{r.quote}” {U.body} Thanks for telling us, it shaped how we built it.</p>
          </div>
        </div>
      </div>
      <p className="t-caption text-text-tertiary">Sent as a reply in the thread where {r.first} asked</p>
    </Card>
  );
}

function Recipients({ U, sent }: { U: Update; sent: boolean }) {
  const status = ["Replied", "Read", "Replied"];
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between"><h2 className="t-heading-section">Recipients</h2><span className="t-num-sm text-text-secondary">{U.customers}</span></div>
      <div className="flex items-center gap-4 t-body-sm">
        <span className="flex items-center gap-1.5"><Logo name="intercom" /> Intercom {U.channels.intercom}</span>
        <span className="flex items-center gap-1.5"><Logo name="slack" /> Slack {U.channels.slack}</span>
        <span className="flex items-center gap-1.5"><Icon name="mail" className="text-icon-secondary" /> Email {U.channels.email}</span>
      </div>
      <ul className="flex flex-col gap-3">
        {U.recipients.map((r, k) => (
          <li key={r.name} className="flex items-center gap-3">
            <Logo name={r.logo} size={24} />
            <div className="flex flex-1 flex-col"><span className="t-label-md">{r.name}</span><span className="t-caption text-text-secondary">{r.company}</span></div>
            {sent ? (
              <span key="s" className="swap"><Badge tone={status[k] === "Replied" ? "success" : "neutral"} dot>{status[k]}</Badge></span>
            ) : (
              <span className="t-caption text-text-secondary">{r.channel}</span>
            )}
          </li>
        ))}
      </ul>
      <Button variant="ghost" className="self-start">View all {U.customers}</Button>
    </Card>
  );
}

function Composer({ U }: { U: Update }) {
  const [subject, setSubject] = useState(U.subject);
  const ch = `Intercom ${U.channels.intercom} · Slack ${U.channels.slack} · Email ${U.channels.email}`;
  const rows = [
    { icon: "users", label: "To", value: `${U.customers} customers who asked for ${U.short}` },
    { icon: "message", label: "Channel", value: `Reply where they asked: ${ch}` },
    { icon: "user", label: "From", value: "Emily Carter, Product" },
  ];
  return (
    <Card className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2"><h2 className="t-heading-section">Message</h2><Badge>AI draft</Badge></div>
        <span className="t-body-sm text-text-secondary">Written from the {U.customers} original messages</span>
      </div>
      <dl>
        {rows.map((r, i) => (
          <div key={r.label} className={`flex items-center gap-4 py-3 ${i < rows.length - 1 ? "border-b border-border-subtle" : ""}`}>
            <dt className="flex w-[120px] items-center gap-2 t-body-md text-text-secondary"><Icon name={r.icon} className="text-icon-secondary" />{r.label}</dt>
            <dd className="flex-1 t-body-md">{r.value}</dd>
            <Button variant="ghost">Edit</Button>
          </div>
        ))}
      </dl>
      <label className="flex flex-col gap-1.5">
        <span className="t-label-sm">Subject</span>
        <input value={subject} onChange={(e) => setSubject(e.target.value)} className="h-8 rounded-control bg-bg-control px-3 t-body-md shadow-control outline-none transition-shadow duration-[160ms] ease-[var(--ease-out)] focus:shadow-control-focus" />
      </label>
      <div className="flex flex-col gap-2">
        <span className="t-label-sm">Message</span>
        <div className="flex flex-col gap-3 rounded-inset p-4 shadow-[inset_0_0_0_1px_var(--color-border-default)]">
          <p className="t-body-md">Hi <Token>first name</Token>,</p>
          <p className="t-body-md">On <Token>date</Token> you told us: “<Token>their message</Token>”</p>
          <p className="t-body-md">{U.body}</p>
          <p className="t-body-md">Thanks for telling us, it shaped how we built it.</p>
          <p className="t-body-md">Emily, Product at Flowboard</p>
          <div className="flex items-center gap-2 border-t border-border-subtle pt-4">
            <span className="t-caption text-text-tertiary">Insert</span>
            {["First name", "Their message", "Date asked", "Changelog link"].map((t) => (
              <button key={t} className="press transition-transform duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97]"><Badge outline dot>{t}</Badge></button>
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}

function Delivery({ U, earlier }: { U: Update; earlier: boolean }) {
  const n = U.customers, { read, replied } = U.stats, pct = (v: number) => `${Math.round((v / n) * 100)}%`;
  const stats = [["Sent", `${n}`, "3 channels"], ["Delivered", `${n}`, "100%"], ["Read", `${read}`, pct(read)], ["Replied", `${replied}`, pct(replied)]];
  const unread = n - read, readOnly = read - replied;
  return (
    <Card className="enter flex flex-col gap-4">
      <div className="flex items-center justify-between"><h2 className="t-heading-section">Delivery</h2><span className="t-caption text-text-tertiary">{earlier ? "Updated today" : "Updated just now"}</span></div>
      <div className="grid grid-cols-4 gap-2">
        {stats.map(([l, v, s]) => (
          <div key={l} className="flex flex-col gap-2 rounded-inset p-3 shadow-[inset_0_0_0_1px_var(--color-border-subtle)]">
            <span className="t-caption text-text-secondary">{l}</span><span className="t-num-xl">{v}</span><span className="t-caption text-text-tertiary">{s}</span>
          </div>
        ))}
      </div>
      <div className="flex h-2 gap-0.5" role="img" aria-label={`${replied} replied, ${readOnly} read, ${unread} not opened`}>
        <span className="rounded-full bg-data-primary" style={{ flex: replied }} />
        <span className="rounded-full bg-data-secondary" style={{ flex: readOnly }} />
        <span className="rounded-full bg-data-track" style={{ flex: unread }} />
      </div>
      <div className="flex gap-4 t-caption text-text-secondary">
        {[["bg-data-primary", `Replied ${replied}`], ["bg-data-secondary", `Read ${readOnly}`], ["bg-data-track", `Not opened ${unread}`]].map(([c, l]) => (
          <span key={l} className="flex items-center gap-1.5"><span className={`size-2 rounded-full ${c}`} />{l}</span>
        ))}
      </div>
    </Card>
  );
}

function Replies({ U }: { U: Update }) {
  return (
    <Card className="enter flex flex-col gap-4">
      <div className="flex items-center justify-between"><h2 className="t-heading-section">Replies</h2><Badge>{U.stats.replied}</Badge></div>
      <ul>
        {U.replies.map((r, i) => (
          <li key={r.who} className={`flex gap-3 py-3 ${i ? "border-t border-border-subtle" : "pt-0"}`}>
            <Logo name={r.logo} size={24} />
            <div className="flex flex-1 flex-col gap-0.5">
              <span className="flex items-baseline gap-1.5"><span className="t-label-sm">{r.who}</span><span className="t-caption text-text-tertiary">· {r.meta}</span></span>
              <p className="t-body-sm">{r.quote}</p>
            </div>
            <span className="t-caption text-text-tertiary">{r.ago}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function NotifyPage({ U }: { U: Update }) {
  const earlier = !!U.sentOn;
  const [sent, setSent] = useState(earlier);
  const [toast, setToast] = useState(false);
  const { saving, save } = useSaving<"send">();
  const toastTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  const send = () => save("send", () => {
    setSent(true);
    toastTimer.current = window.setTimeout(() => setToast(true), TOAST_DELAY_MS);
  });
  const n = U.customers;
  const ch = `Intercom ${U.channels.intercom} · Slack ${U.channels.slack} · Email ${U.channels.email}`;

  return (
    <div className="flex min-h-[calc(100vh-16px)] flex-col">
      <TopBar back="/board" parent={{ href: "/board", icon: "board", label: "Board" }} current={U.name} />
      <header className="flex items-center gap-3 px-8 pt-6">
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex items-center gap-2"><h1 className="t-heading-xl">Notify customers</h1><StatusBadge status="Shipped" /></div>
          <p key={sent ? "s" : "d"} className="swap t-body-md">
            {!sent
              ? `${U.name} shipped ${U.shipped}. ${n} customers asked for it and are waiting, the oldest for ${U.waiting}.`
              : earlier
                ? `Sent to ${n} customers on ${U.sentOn}. ${U.stats.replied} replied, all in their own threads.`
                : `Sent to ${n} customers today at 10:42. ${U.stats.replied} have replied so far, all in their own threads.`}
          </p>
        </div>
        <span className="t-caption text-text-tertiary">{!sent ? "Draft saved 1 min ago" : earlier ? `Sent ${U.sentOn}` : "Sent 4 min ago"}</span>
      </header>

      <div className="grid flex-1 grid-cols-[1fr_400px] items-start gap-6 px-8 pt-6 pb-8">
        <div className="flex flex-col gap-6">{sent ? <><Delivery U={U} earlier={earlier} /><Replies U={U} /></> : <div inert={!!saving} className={`${dimClass} ${saving ? "opacity-50" : ""}`}><Composer U={U} /></div>}</div>
        <div className="flex flex-col gap-6"><Preview U={U} sent={sent} /><Recipients U={U} sent={sent} /></div>
      </div>

      <div className="sticky bottom-0 flex items-center gap-3 rounded-b-card border-t border-border-subtle bg-bg-surface px-8 py-4">
        <div key={sent ? "s" : "d"} className="swap flex flex-1 flex-col">
          <span className="t-label-md">{sent ? `Loop closed for ${U.name}` : `${n} customers · ${ch}`}</span>
          <span className="t-caption text-text-secondary">{sent ? `${n} of ${n} customers who asked have been told it shipped` : "Each gets a reply in their own thread · You can undo for 30 seconds"}</span>
        </div>
        {sent ? (
          <>
            <ButtonLink href={`/requests/${U.slug}`} icon="send">View request</ButtonLink>
            <ButtonLink href="/board" variant="primary">Back to board</ButtonLink>
          </>
        ) : (
          <>
            <div inert={!!saving} className={`flex items-center gap-3 ${dimClass} ${saving ? lockedClass : ""}`}>
              <ButtonLink href="/board" variant="ghost">Cancel</ButtonLink>
              <Button icon="send">Send test</Button>
            </div>
            {/* Fixed width: the label changes while the button stays put. */}
            <Button variant="primary" aria-disabled={!!saving} className={`min-w-[156px] ${saving ? "pointer-events-none" : ""}`} onClick={send}>
              <SaveLabel saving={saving} idle={`Send to ${n} customers`} pending="Sending…" done="Sent" />
            </Button>
            <span role="status" className="sr-only">{saving ? (saving.phase === "pending" ? "Sending" : "Sent") : ""}</span>
          </>
        )}
      </div>
      {toast && <Toast text={`Sent to ${n} customers`} bottom={96} onUndo={() => setSent(false)} onClose={() => setToast(false)} />}
    </div>
  );
}
