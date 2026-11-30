"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "./Icon";
import { Badge, Button, ButtonLink, Logo, SegmentMeter } from "./ui";

/* Faded-but-opaque surfaces sit behind the one crisp card on each step, so depth
   comes from opacity alone and connector lines can pass underneath them. */
const FADED = "bg-[color-mix(in_oklab,white_52%,#b9c8b1)]";
const INK = "bg-[#3d4738]";

const ROLES = [
  { id: "Product", icon: "target", desc: "Decide what to build next", opens: "Dashboard" },
  { id: "Customer Success", icon: "users", desc: "Close the loop with accounts", opens: "Customer updates" },
  { id: "Leadership", icon: "chart-line", desc: "See revenue at risk", opens: "Revenue at risk" },
  { id: "Sales", icon: "dollar", desc: "Track asks from open deals", opens: "Open deals" },
];

function Steps({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`Step ${step} of 3`}>
      {[1, 2, 3].map((s) => (
        <span key={s} className={`h-1 rounded-full transition-[width,background-color] duration-[240ms] ease-[var(--ease-out)] ${s === step ? "w-8" : "w-3"} ${s <= step ? "bg-data-primary" : "bg-data-track"}`} />
      ))}
    </div>
  );
}

function Shell({ step, left, right, footer }: { step: number; left: React.ReactNode; right: React.ReactNode; footer: React.ReactNode }) {
  return (
    <div className="grid min-h-screen grid-cols-2 bg-bg-surface">
      <div className="flex flex-col px-8 py-8">
        <div className="flex items-center gap-2"><Logo name="signal" size={20} /><span className="t-label-md">Signal</span></div>
        <div className="flex flex-1 items-center justify-center py-10">
          <div key={step} className="enter w-full max-w-[480px]">{left}</div>
        </div>
        <div className="relative flex items-center justify-between">
          {footer}
          <div className="absolute left-1/2 -translate-x-1/2"><Steps step={step} /></div>
        </div>
      </div>
      <div className="sage relative overflow-hidden" aria-hidden>{right}</div>
    </div>
  );
}

function Heading({ title, body }: { title: string; body: string }) {
  return (
    <div className="mb-8 flex flex-col gap-2">
      <h1 className="t-heading-xl">{title}</h1>
      <p className="t-body-md text-text-secondary">{body}</p>
    </div>
  );
}

/* ---------- Step 1 ---------- */
function StepWorkspace() {
  const router = useRouter();
  const [name, setName] = useState("Flowboard");
  const [role, setRole] = useState("Product");
  const r = ROLES.find((x) => x.id === role)!;
  return (
    <Shell
      step={1}
      left={
        <>
          <Heading title="Set up your workspace" body="Tell us what you do and Signal will open on the view you need first." />
          <label className="flex flex-col gap-1.5">
            <span className="t-label-sm">Workspace name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} className="h-8 rounded-control bg-bg-control px-3 t-body-md shadow-control outline-none transition-shadow duration-[160ms] ease-[var(--ease-out)] focus:shadow-control-focus" />
            <span className="t-caption text-text-tertiary">Your team will see this name when they join.</span>
          </label>
          <fieldset className="mt-8 flex flex-col gap-2">
            <legend className="mb-2 t-label-sm">What best describes your role?</legend>
            <div role="radiogroup" className="grid grid-cols-2 gap-2">
              {ROLES.map((x) => {
                const on = x.id === role;
                return (
                  <button
                    key={x.id}
                    role="radio"
                    aria-checked={on}
                    onClick={() => setRole(x.id)}
                    className={`press flex flex-col items-start gap-3 rounded-inset p-4 text-left transition-[background-color,box-shadow,transform] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.98] ${
                      on ? "bg-bg-subtle shadow-[inset_0_0_0_1.5px_var(--color-text-primary)]" : "shadow-[inset_0_0_0_1px_var(--color-border-subtle)] hover:bg-bg-subtle"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between">
                      <Icon name={x.icon} size={20} className={on ? "text-icon-primary" : "text-icon-secondary"} />
                      <span className={`grid size-4 place-items-center rounded-full transition-colors duration-[120ms] ${on ? "bg-brand-primary" : "shadow-[inset_0_0_0_1px_var(--color-border-strong)]"}`}>
                        <span className={`size-1.5 rounded-full bg-bg-surface transition-transform duration-[160ms] ease-[var(--ease-out)] ${on ? "scale-100" : "scale-0"}`} />
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5"><span className="t-label-md">{x.id}</span><span className="t-body-sm text-text-secondary">{x.desc}</span></div>
                  </button>
                );
              })}
            </div>
          </fieldset>
        </>
      }
      footer={<><span /><Button size="md" variant="primary" onClick={() => router.push("/onboarding/sources")}>Continue</Button></>}
      right={
        <>
          <div className={`absolute top-[23%] left-[17%] h-[1000px] w-[1000px] overflow-hidden rounded-card ${FADED} shadow-[inset_0_0_0_1px_#ffffff80]`}>
            <div className={`absolute inset-y-0 left-0 w-[200px] bg-[color-mix(in_oklab,white_40%,#b9c8b1)]`}>
              <span className={`absolute top-[22px] left-5 size-5 rounded-md ${INK} opacity-25`} />
              {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className={`absolute left-11 h-2 rounded ${INK} opacity-15`} style={{ top: 74 + i * 32, width: [88, 64, 76, 92, 56, 70][i] }} />)}
            </div>
            <span className={`absolute top-[30px] left-[232px] h-3.5 w-[200px] rounded-md ${INK} opacity-25`} />
            {[0, 1, 2].map((i) => <span key={i} className="absolute top-[88px] h-[92px] w-[200px] rounded-xl bg-white/35" style={{ left: 232 + i * 216 }} />)}
            <span className="absolute top-[200px] left-[232px] h-[420px] w-[640px] rounded-xl bg-white/35" />
          </div>
          <div className="enter absolute top-[16%] left-[8%] flex w-[320px] flex-col gap-4 rounded-card bg-bg-surface p-5 shadow-popover">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-bg-subtle t-label-md text-text-secondary">{(name.trim()[0] || "F").toUpperCase()}</span>
              <div className="flex flex-col"><span className="t-label-md">{name || "Your workspace"}</span><span className="t-caption text-text-tertiary">New workspace</span></div>
            </div>
            <dl className="flex flex-col gap-3">
              {[["user", "Role", r.id], ["board", "Opens on", r.opens], ["users", "Team", "Just you"]].map(([ic, l, v]) => (
                <div key={l} className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 t-body-sm text-text-secondary"><Icon name={ic} size={14} className="text-icon-secondary" />{l}</dt>
                  <dd key={v} className="swap t-label-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </>
      }
    />
  );
}

/* ---------- Step 2 ---------- */
const SOURCES = [
  { id: "slack", name: "Slack", detail: "3 channels · 768 messages", connected: true },
  { id: "intercom", name: "Intercom", detail: "Last 90 days · 516 messages", connected: true },
  { id: "salesforce", name: "Salesforce", detail: "Matches each message to an account and its ARR", connected: false },
];
const FADED_BUBBLES = [
  { x: 30, y: 100, w: 150, logo: "slack" }, { x: 260, y: 90, w: 170, logo: "intercom" }, { x: 488, y: 104, w: 170, logo: "slack" },
  { x: 24, y: 264, w: 170, logo: "intercom" }, { x: 494, y: 260, w: 170, logo: "salesforce" }, { x: 64, y: 420, w: 150, logo: "slack" }, { x: 474, y: 424, w: 170, logo: "intercom" },
];
const QUOTES = [
  { x: 24, y: 180, logo: "intercom", text: "“Is a calendar view coming to mobile?”" },
  { x: 380, y: 180, logo: "slack", text: "“Our team plans the week on phones.”" },
  { x: 190, y: 340, logo: "slack", text: "“We need the calendar on iOS, not just web.”" },
];

function StepSources() {
  const router = useRouter();
  const [sources, setSources] = useState(SOURCES);
  const connected = sources.filter((s) => s.connected).length;
  return (
    <Shell
      step={2}
      left={
        <>
          <Heading title="Connect where customers talk to you" body="Signal reads these conversations, groups them into requests, and weighs each one by the revenue behind it." />
          <ul className="flex flex-col gap-2">
            {sources.map((s) => (
              <li key={s.id} className="flex items-center gap-3 rounded-inset p-4 shadow-[inset_0_0_0_1px_var(--color-border-subtle)]">
                <Logo name={s.id} size={28} />
                <div className="flex flex-1 flex-col gap-0.5">
                  <span className="flex items-center gap-2 t-label-md">{s.name}{!s.connected && <Badge tone="info">Recommended</Badge>}</span>
                  <span className="t-body-sm text-text-secondary">{s.detail}</span>
                </div>
                {s.connected ? (
                  <span key="c" className="swap"><Badge tone="success" dot>Connected</Badge></span>
                ) : (
                  <Button variant="primary" onClick={() => setSources((all) => all.map((x) => (x.id === s.id ? { ...x, connected: true, detail: "412 accounts matched" } : x)))}>Connect</Button>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between px-1">
            <span className="t-body-sm text-text-tertiary">Zendesk, Jira, Notion and 6 more</span>
            <Button variant="ghost">Browse sources</Button>
          </div>
          <p className="mt-6 flex items-center gap-1.5 t-caption text-text-tertiary"><Icon name="lock" size={14} className="text-icon-secondary" />Read-only access. Signal never posts in your channels.</p>
        </>
      }
      footer={
        <>
          <ButtonLink href="/onboarding" variant="ghost" size="md">Back</ButtonLink>
          <div className="flex items-center gap-4">
            <span className="t-caption text-text-tertiary">{connected} of 3 connected</span>
            <Button size="md" variant="primary" onClick={() => router.push("/onboarding/requests")}>Continue</Button>
          </div>
        </>
      }
      right={
        <div className="absolute top-1/2 left-1/2 h-[620px] w-[688px] -translate-x-1/2 -translate-y-1/2">
          <svg className="absolute inset-0" width="688" height="620" fill="none">
            {[[160, 224, 258], [512, 224, 430], [334, 384, 344]].map(([sx, sy, ex], i) => (
              <path key={i} d={`M${sx} ${sy} C${sx} ${(sy + 470) / 2} ${ex} ${(sy + 470) / 2} ${ex} 470`} stroke="#3d4738" strokeOpacity=".25" strokeDasharray="3 4" />
            ))}
          </svg>
          {FADED_BUBBLES.map((b, i) => (
            <div key={i} className={`absolute flex h-11 items-center gap-2.5 rounded-[14px] rounded-bl-[4px] pl-2.5 ${FADED}`} style={{ left: b.x, top: b.y, width: b.w }}>
              <span className="grid size-6 place-items-center rounded-full bg-white opacity-70"><Logo name={b.logo} size={14} /></span>
              <span className="flex flex-1 flex-col gap-1.5 pr-4"><span className={`h-1.5 rounded ${INK} opacity-20`} /><span className={`h-1.5 w-3/5 rounded ${INK} opacity-[.13]`} /></span>
            </div>
          ))}
          {QUOTES.map((q) => (
            <div key={q.text} className="absolute flex h-11 items-center gap-2.5 rounded-[14px] rounded-bl-[4px] bg-bg-surface pr-3.5 pl-2.5 shadow-card" style={{ left: q.x, top: q.y }}>
              <span className="grid size-6 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--color-border-subtle)]"><Logo name={q.logo} size={14} /></span>
              <span className="t-caption text-text-primary">{q.text}</span>
            </div>
          ))}
          <div className="absolute top-[470px] left-[174px] flex w-[340px] flex-col gap-4 rounded-card bg-bg-surface p-5 shadow-popover">
            <div className="flex flex-col gap-0.5"><span className="t-label-md">Mobile calendar view</span><span className="t-caption text-text-tertiary">214 messages grouped</span></div>
            <div className="flex items-center justify-between rounded-[10px] bg-bg-subtle px-3 py-2.5">
              <span className="flex items-center gap-2 t-body-sm text-text-secondary"><Icon name="dollar" size={14} />Requested ARR</span>
              <span className="t-num-sm">$1.12M</span>
            </div>
          </div>
        </div>
      }
    />
  );
}

/* ---------- Step 3 ---------- */
const STACK = [
  ["#5", "Custom report builder", "$326k"], ["#4", "Slack notifications too noisy", "$412k"],
  ["#3", "Gantt export to PDF", "$538k"], ["#2", "SSO & SCIM provisioning", "$864k"],
];

function StepRequests() {
  const [progress, setProgress] = useState(72);
  const done = progress >= 100;
  useEffect(() => {
    if (done) return;
    const t = window.setTimeout(() => setProgress((p) => Math.min(100, p + 4)), 260);
    return () => window.clearTimeout(t);
  }, [progress, done]);
  const found = Math.round(38 + ((progress - 72) / 28) * 8);
  const items = [
    { label: "Read 1,284 messages from Slack and Intercom", state: "done" },
    { label: "Matched 412 customers to Salesforce accounts", state: "done" },
    { label: "Grouping messages into requests", sub: `${Math.min(found, 46)} found so far`, state: done ? "done" : "active" },
    { label: "Weighing each request by ARR at churn risk", state: done ? "done" : "todo" },
  ];
  return (
    <Shell
      step={3}
      left={
        <>
          <Heading title={done ? "Your first requests are ready" : "Finding your first requests"} body="Signal is grouping 1,284 messages into requests and matching each customer to their ARR in Salesforce." />
          <div className="flex flex-col gap-2">
            <div className="flex justify-between"><span className="t-label-sm">{done ? "Done" : "Grouping messages"}</span><span className="t-num-xs text-text-secondary">{progress}%</span></div>
            <div className="h-1.5 overflow-hidden rounded-full bg-data-track" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
              <div className="h-full origin-left rounded-full bg-data-primary transition-transform duration-[260ms] ease-linear" style={{ transform: `scaleX(${progress / 100})` }} />
            </div>
          </div>
          <ol className="mt-6 flex flex-col gap-3">
            {items.map((it) => (
              <li key={it.label} className="flex gap-3">
                <Icon name={it.state === "done" ? "check" : it.state === "active" ? "loader" : "status-considering"} className={`mt-0.5 ${it.state === "todo" ? "text-icon-tertiary" : "text-icon-primary"} ${it.state === "active" ? "motion-safe:animate-spin" : ""}`} />
                <div className="flex flex-col">
                  <span className={`t-body-md ${it.state === "todo" ? "text-text-tertiary" : "text-text-primary"}`}>{it.label}</span>
                  {it.sub && <span className="t-caption text-text-tertiary">{it.sub}</span>}
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 t-caption text-text-tertiary">About 2 minutes left. You can close this tab, we’ll email you when it’s done.</p>
        </>
      }
      footer={
        <>
          <span />
          {done ? <ButtonLink href="/" variant="primary" size="md">Open dashboard</ButtonLink> : <Button size="md" variant="primary" disabled className="disabled:opacity-40">Open dashboard</Button>}
        </>
      }
      right={
        <div className="absolute top-1/2 left-1/2 w-[440px] -translate-x-1/2 -translate-y-1/2 pt-[184px]">
          {STACK.map(([rank, name, arr], i) => (
            <div
              key={rank}
              className={`absolute left-1/2 flex h-[60px] -translate-x-1/2 items-center gap-3 rounded-card px-4 ${FADED}`}
              style={{ top: i * 46, width: 440 - (4 - i) * 28, opacity: 0.55 + i * 0.12 }}
            >
              <span className="t-num-sm text-[#3d4738]/60">{rank}</span>
              <span className="flex-1 t-label-md text-[#3d4738]/70">{name}</span>
              <span className="t-num-sm text-[#3d4738]/70">{arr}</span>
            </div>
          ))}
          <div className="relative flex flex-col gap-3 rounded-card bg-bg-surface p-4 shadow-popover">
            <div className="flex items-center gap-3">
              <span className="t-num-sm text-text-tertiary">#1</span>
              <div className="flex flex-1 flex-col"><span className="t-label-md">Mobile calendar view</span><span className="t-caption text-text-tertiary">214 messages · 38 customers</span></div>
              <span className="t-num-sm">$1.12M</span>
            </div>
            <div className="flex items-center gap-2 border-t border-border-subtle pt-3">
              <span className="flex-1 t-caption text-text-secondary">Share at churn risk</span>
              <SegmentMeter value={2} />
              <span className="t-num-xs text-status-error-text">$184k</span><span className="t-num-xs text-text-secondary">· 16%</span>
            </div>
          </div>
        </div>
      }
    />
  );
}

export function Onboarding({ step }: { step: "workspace" | "sources" | "requests" }) {
  if (step === "sources") return <StepSources />;
  if (step === "requests") return <StepRequests />;
  return <StepWorkspace />;
}

