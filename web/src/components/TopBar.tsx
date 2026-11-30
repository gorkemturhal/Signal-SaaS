import Link from "next/link";
import { Icon } from "./Icon";
import { Badge } from "./ui";

/** Page top bar: back, slash breadcrumb (parent / current), actions; separated by a hairline. */
export function TopBar({
  back, parent, current, actions,
}: { back: string; parent: { href: string; icon: string; label: string; count?: number }; current: string; actions?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-4 py-3">
      <nav aria-label="Breadcrumb" className="flex items-center gap-3">
        <Link href={back} aria-label="Back" className="press grid size-8 place-items-center rounded-control text-icon-primary transition-[background-color,transform] duration-[160ms] ease-[var(--ease-out)] hover:bg-bg-subtle active:scale-[0.97]">
          <Icon name="arrow-left" />
        </Link>
        <span className="t-body-md text-text-tertiary">/</span>
        <Link href={parent.href} className="flex items-center gap-1 rounded-md t-label-md text-text-secondary transition-colors duration-[120ms] hover:text-text-primary">
          <Icon name={parent.icon} className="text-icon-secondary" /> {parent.label} {parent.count !== undefined && <Badge>{parent.count}</Badge>}
        </Link>
        <span className="t-body-md text-text-tertiary">/</span>
        <span className="t-label-md text-text-primary" aria-current="page">{current}</span>
      </nav>
      {actions}
    </div>
  );
}
