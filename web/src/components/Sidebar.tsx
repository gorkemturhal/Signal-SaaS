"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./Icon";
import { Logo } from "./ui";

const MAIN = [
  { href: "/", icon: "dashboard", label: "Dashboard" },
  { href: "#", icon: "inbox", label: "Inbox" },
  { href: "/requests", icon: "tag", label: "Requests", count: 46, match: "/requests" },
  { href: "#", icon: "clipboard-check", label: "Review queue", count: 18 },
  { href: "/board", icon: "board", label: "Board", match: "/board" },
  { href: "#", icon: "link", label: "Sources" },
];
const PINNED = [
  { href: "/requests/mobile-calendar-view", label: "Mobile calendar view" },
  { href: "/requests/sso-scim-provisioning", label: "SSO & SCIM provisioning" },
];

function Item({ href, icon, label, count, active }: { href: string; icon: string; label: string; count?: number; active?: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`flex h-9 items-center gap-2 rounded-md px-2 transition-colors duration-[120ms] ease-[ease] ${
        active ? "bg-bg-pressed/70 text-text-primary t-label-md" : "text-text-secondary t-body-md hover:bg-bg-subtle hover:text-text-primary"
      }`}
    >
      <Icon name={icon} className={active ? "text-icon-primary" : "text-icon-secondary"} />
      <span className="flex-1 truncate">{label}</span>
      {count !== undefined && (
        <span className={`inline-flex h-5 min-w-8 items-center justify-center rounded-full border px-1.5 t-num-xs text-text-secondary ${active ? "border-border-strong" : "border-border-default"}`}>{count}</span>
      )}
    </Link>
  );
}

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col gap-6 px-2 py-3">
      <div className="flex h-8 items-center justify-between px-2">
        <div className="flex items-center gap-2">
          <Logo name="flowboard" size={20} />
          <span className="t-label-md">Flowboard</span>
        </div>
        <div className="flex items-center gap-3 text-icon-secondary">
          <button aria-label="Search"><Icon name="search" /></button>
          <button aria-label="Toggle sidebar"><Icon name="sidebar" /></button>
        </div>
      </div>

      <nav className="flex flex-col" aria-label="Main">
        {MAIN.map((i) => (
          <Item key={i.label} {...i} active={i.match ? path.startsWith(i.match) && !PINNED.some((p) => p.href === path) : path === i.href} />
        ))}
      </nav>

      <div className="flex flex-col">
        <div className="flex h-7 items-center justify-between px-2 text-text-tertiary">
          <span className="text-[13px] leading-4">Pinned</span>
          <button aria-label="Pin a request" className="text-icon-tertiary"><Icon name="plus" /></button>
        </div>
        {PINNED.map((p) => <Item key={p.href} href={p.href} icon="pin" label={p.label} active={path === p.href} />)}
      </div>

      <div className="mt-auto flex flex-col">
        <Item href="#" icon="help" label="Help" />
        <Item href="#" icon="settings" label="Settings" />
        <div className="flex h-11 items-center gap-2 rounded-lg px-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/avatar.png" alt="" className="size-8 rounded-full object-cover" />
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="t-label-sm text-text-primary">Emily Carter</span>
            <span className="t-caption truncate text-text-tertiary">emily@flowboard.io</span>
          </div>
          <Icon name="chevron-up-down" className="text-icon-tertiary" />
        </div>
      </div>
    </aside>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-bg-canvas">
      <Sidebar />
      <main className="flex-1 py-2 pr-2">
        <div className="min-h-[calc(100vh-16px)] rounded-card bg-bg-surface shadow-card">{children}</div>
      </main>
    </div>
  );
}
