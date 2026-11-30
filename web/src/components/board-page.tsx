"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Icon } from "./Icon";
import { Badge, Button, ButtonLink, MetaItem, SegmentMeter } from "./ui";
import { BOARD, type BoardCard } from "@/lib/data";

function Card({ c, highlight }: { c: BoardCard; highlight?: boolean }) {
  const router = useRouter();
  const href = c.notify || c.notified ? `/notify/${c.slug}` : `/requests/${c.slug}`;
  return (
    <article
      tabIndex={0}
      onClick={() => router.push(href)}
      onKeyDown={(e) => e.key === "Enter" && router.push(href)}
      className={`flex cursor-pointer flex-col gap-3 rounded-inset bg-bg-surface p-3 transition-shadow duration-[160ms] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-border-focus ${
        highlight
          ? "enter shadow-[inset_0_0_0_1.5px_var(--color-text-primary)]"
          : "shadow-[inset_0_0_0_1px_var(--color-border-subtle)] hover:shadow-[inset_0_0_0_1px_var(--color-border-strong)]"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="t-label-md text-text-primary">{c.title}</h3>
        {highlight && <Badge tone="info">Just planned</Badge>}
      </div>
      {c.risk && (
        <div className="flex items-center gap-2">
          <SegmentMeter value={c.risk.meter} />
          <span className="t-caption text-status-error-text">{c.risk.label}</span>
        </div>
      )}
      <div className="flex items-center gap-3">
        {c.arr && <MetaItem icon="dollar">{c.arr}</MetaItem>}
        <MetaItem icon="users">{c.customers}</MetaItem>
        {c.third && <MetaItem icon={c.third.icon} warning={c.third.warning}>{c.third.label}</MetaItem>}
        {c.notified && <span className="ml-auto"><Badge tone="success">Notified</Badge></span>}
      </div>
      {(c.decide || c.notify) && (
        <div className="pt-1" onClick={(e) => e.stopPropagation()}>
          {c.decide && <ButtonLink href={`/requests/${c.slug}#decide`}>Decide</ButtonLink>}
          {c.notify && <ButtonLink href={`/notify/${c.slug}`}><span className="flex items-center gap-1.5">Notify <Icon name="send" /></span></ButtonLink>}
        </div>
      )}
    </article>
  );
}

export function BoardPage() {
  const planned = useSearchParams().get("planned");
  const columns = BOARD.map((col) => {
    if (!planned) return col;
    const moved = BOARD.flatMap((c) => c.cards).find((c) => c.slug === planned);
    if (!moved) return col;
    if (col.status === "Planned") return { ...col, cards: [{ ...moved, decide: false, third: { icon: "calendar", label: "Q1" } }, ...col.cards] };
    return { ...col, cards: col.cards.filter((c) => c.slug !== planned) };
  });

  return (
    <>
      <header className="flex items-center gap-3 px-8 pt-6">
        <div className="flex flex-1 flex-col gap-2">
          <h1 className="t-heading-xl">Board</h1>
          <p className="t-body-md">What we are building, ranked by the revenue behind each request.</p>
        </div>
        <Button size="md" variant="primary" icon="share">Share board</Button>
      </header>
      <div className="px-8 pt-6 pb-8">
        <div className="grid grid-cols-4 items-start gap-4">
          {columns.map((col) => (
            <section key={col.status} aria-label={col.status} className="flex flex-col gap-2 rounded-card bg-bg-canvas p-3">
              <header className="flex items-center gap-2 px-1 pb-1">
                <Icon name={col.icon} className="text-icon-secondary" />
                <h2 className="t-label-md">{col.status}</h2>
                <Badge>{col.cards.length}</Badge>
              </header>
              {col.cards.map((c) => <Card key={c.slug} c={c} highlight={c.slug === planned && col.status === "Planned"} />)}
            </section>
          ))}
        </div>
        <p className="mt-4 t-caption text-text-tertiary">
          Cards are sorted by requested ARR. <Link href="/requests" className="underline-offset-2 hover:underline">See every request</Link>
        </p>
      </div>
    </>
  );
}
