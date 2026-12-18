"use client";
import { useRouter } from "next/navigation";
import { Icon } from "./Icon";
import { ButtonLink, SegmentMeter, StatusBadge } from "./ui";
import type { Request } from "@/lib/data";

const COLS =
  "-mx-2 grid grid-cols-[minmax(220px,3.2fr)_minmax(72px,0.6fr)_minmax(96px,1fr)_minmax(204px,1.6fr)_minmax(190px,1.45fr)] items-center gap-x-4 px-2";
// Straight separator drawn as a pseudo-element; hidden on the hovered row and the row above it.
const LINE =
  "relative after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border-subtle after:transition-opacity after:duration-[120ms] [&:has(+[role=row]:hover)]:after:opacity-0";

export function RequestsTable({
  rows, label, sortDir = "desc", onSort, empty,
}: { rows: Request[]; label: string; sortDir?: "asc" | "desc"; onSort?: () => void; empty?: React.ReactNode }) {
  const router = useRouter();
  const open = (slug: string) => router.push(`/requests/${slug}`);
  return (
    <div role="table" aria-label={label}>
      <div role="row" className={`${COLS} ${LINE}`}>
        <span role="columnheader" className="py-1 t-caption text-text-secondary">Request</span>
        <span role="columnheader" className="py-1 text-right t-caption text-text-secondary">Customers</span>
        <span role="columnheader" aria-sort={sortDir === "desc" ? "descending" : "ascending"} className="flex justify-end py-1 whitespace-nowrap t-caption text-text-secondary">
          {onSort ? (
            <button onClick={onSort} className="-mr-1 flex items-center gap-0.5 rounded px-1 hover:text-text-primary">
              <Icon name="chevron-down" className={`transition-transform duration-200 ease-[var(--ease-in-out)] ${sortDir === "asc" ? "rotate-180" : ""}`} /> Requested ARR
            </button>
          ) : (
            <span className="flex items-center gap-0.5"><Icon name="chevron-down" /> Requested ARR</span>
          )}
        </span>
        <span role="columnheader" className="py-1 pl-4 t-caption text-text-secondary">Share at churn risk</span>
        <span role="columnheader" className="py-1 t-caption text-text-secondary">Status</span>
      </div>
      {rows.length === 0 && empty}
      {rows.map((r, i) => (
        <div
          key={r.slug}
          role="row"
          tabIndex={0}
          onClick={() => open(r.slug)}
          onKeyDown={(e) => e.key === "Enter" && open(r.slug)}
          className={`group ${COLS} cursor-pointer rounded-control py-3 transition-colors duration-[120ms] ease-[ease] hover:bg-bg-subtle hover:after:opacity-0 focus-visible:outline-2 focus-visible:outline-border-focus ${i < rows.length - 1 ? LINE : ""}`}
        >
          <div role="cell" className="flex flex-col gap-1">
            <span className="t-label-md text-text-primary">{r.name}</span>
            <span className="t-caption text-text-secondary">{r.meta}</span>
          </div>
          <span role="cell" className="text-right t-num-sm text-text-primary">{r.customers}</span>
          <span role="cell" className="text-right t-num-sm text-text-primary">{r.arr}</span>
          <div role="cell" className="flex items-center gap-3 pl-4">
            {r.risk ? (
              <>
                <SegmentMeter value={r.risk.meter} />
                <span className="whitespace-nowrap t-num-sm text-text-secondary">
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
  );
}
