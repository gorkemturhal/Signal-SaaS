"use client";
import { useMemo, useState } from "react";
import { Icon } from "./Icon";
import { RequestsTable } from "./RequestsTable";
import { Button, Card } from "./ui";
import { ALL_REQUESTS, STATUS_COUNTS } from "@/lib/data";

type Tab = keyof typeof STATUS_COUNTS;
const TABS = Object.keys(STATUS_COUNTS) as Tab[];

/** Segmented control (Figma: Tab / Style=Segmented). */
function Segmented({ value, onChange }: { value: Tab; onChange: (t: Tab) => void }) {
  return (
    <div role="tablist" aria-label="Filter by status" className="flex gap-0.5 rounded-control bg-bg-subtle p-0.5">
      {TABS.map((t) => {
        const active = t === value;
        return (
          <button
            key={t}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(t)}
            className={`press flex h-7 items-center gap-1.5 rounded-md px-2 t-label-sm transition-[background-color,color,box-shadow,transform] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] ${
              active ? "bg-bg-surface text-text-primary shadow-control" : "text-text-secondary hover:text-text-primary"
            }`}
          >
            {t}
            <span className={`inline-flex h-5 items-center rounded-full px-2 t-caption ${active ? "bg-bg-subtle" : "bg-bg-overlay-subtle"} text-text-secondary`}>
              {STATUS_COUNTS[t]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function RequestsPage() {
  const [tab, setTab] = useState<Tab>("All");
  const [query, setQuery] = useState("");
  const [dir, setDir] = useState<"asc" | "desc">("desc");

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_REQUESTS.filter((r) => (tab === "All" || r.status === tab) && (!q || r.name.toLowerCase().includes(q)))
      .sort((a, b) => (dir === "desc" ? b.arrValue - a.arrValue : a.arrValue - b.arrValue));
  }, [tab, query, dir]);

  return (
    <>
      <header className="flex items-center gap-3 px-8 pt-6">
        <div className="flex flex-1 flex-col gap-2">
          <h1 className="t-heading-xl">Requests</h1>
          <p className="t-body-md">46 open requests from 412 customers, ranked by the ARR of the customers who asked.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="t-caption text-text-tertiary">Synced 4 min ago</span>
          <Button size="md" variant="primary" icon="plus">New request</Button>
        </div>
      </header>
      <div className="px-8 pt-6 pb-8">
        <Card className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Segmented value={tab} onChange={setTab} />
            <div className="flex items-center gap-2">
              <label className="flex h-7 w-[220px] items-center gap-1.5 rounded-control bg-bg-control px-2 shadow-control transition-shadow duration-[160ms] ease-[var(--ease-out)] focus-within:shadow-control-focus">
                <Icon name="search" size={14} className="text-icon-tertiary" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search requests"
                  aria-label="Search requests"
                  className="min-w-0 flex-1 bg-transparent t-body-sm outline-none placeholder:text-text-tertiary"
                />
              </label>
              <Button icon="filter">Filter</Button>
              <Button iconRight="chevron-down" onClick={() => setDir((d) => (d === "desc" ? "asc" : "desc"))}>
                Requested ARR
              </Button>
            </div>
          </div>

          <RequestsTable
            rows={rows}
            label="Requests"
            sortDir={dir}
            onSort={() => setDir((d) => (d === "desc" ? "asc" : "desc"))}
            empty={
              <div className="flex flex-col items-center gap-1 py-12 text-center">
                <span className="t-label-md">No requests match “{query}”</span>
                <span className="t-body-sm text-text-secondary">Try another name or clear the search.</span>
                <Button className="mt-2" onClick={() => setQuery("")}>Clear search</Button>
              </div>
            }
          />

          <div className="flex items-center justify-between border-t border-border-subtle pt-4">
            <span className="t-body-sm text-text-secondary">Showing {rows.length} of {STATUS_COUNTS[tab]}</span>
            <div className="flex gap-2">
              <Button disabled className="disabled:opacity-50">Previous</Button>
              <Button>Next</Button>
            </div>
          </div>
        </Card>
      </div>
    </>
  );
}
