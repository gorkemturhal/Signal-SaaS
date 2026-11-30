import Link from "next/link";
import { Icon } from "./Icon";

type BtnVariant = "primary" | "secondary" | "ghost";
type BtnSize = "sm" | "md";

export function buttonClass(variant: BtnVariant = "secondary", size: BtnSize = "sm", extra = "") {
  const base =
    "inline-flex items-center justify-center gap-1.5 press rounded-control whitespace-nowrap transition-[background-color,transform] duration-[160ms] ease-[var(--ease-out)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-focus";
  const sz = size === "md" ? "h-8 px-3 t-label-md" : "h-7 px-2 t-label-sm";
  const v =
    variant === "primary"
      ? "bg-brand-primary text-text-on-brand shadow-control-primary hover:bg-brand-primary-hover"
      : variant === "secondary"
        ? "bg-bg-control text-text-primary shadow-control hover:bg-bg-control-hover"
        : "text-text-primary hover:bg-bg-subtle";
  return `${base} ${sz} ${v} ${extra}`;
}

export function Button({
  variant = "secondary", size = "sm", icon, iconRight, children, className = "", ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant; size?: BtnSize; icon?: string; iconRight?: string }) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {iconRight && <Icon name={iconRight} size={16} />}
    </button>
  );
}

export function ButtonLink({
  href, variant = "secondary", size = "sm", icon, children, className = "",
}: { href: string; variant?: BtnVariant; size?: BtnSize; icon?: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={buttonClass(variant, size, className)}>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </Link>
  );
}

type Tone = "neutral" | "success" | "warning" | "error" | "info";
const DOT: Record<Tone, string> = {
  neutral: "bg-text-tertiary", success: "bg-status-success-solid", warning: "bg-status-warning-solid",
  error: "bg-status-error-solid", info: "bg-status-info-solid",
};
const SOFT: Record<Tone, string> = {
  neutral: "bg-bg-subtle text-text-secondary border-border-default",
  success: "bg-status-success-bg text-status-success-text border-status-success-border",
  warning: "bg-status-warning-bg text-status-warning-text border-status-warning-border",
  error: "bg-status-error-bg text-status-error-text border-status-error-border",
  info: "bg-status-info-bg text-status-info-text border-status-info-border",
};

export function Badge({
  tone = "neutral", outline = false, dot = false, icon, children,
}: { tone?: Tone; outline?: boolean; dot?: boolean; icon?: string; children: React.ReactNode }) {
  const cls = outline ? "bg-bg-surface text-text-primary border-border-default" : SOFT[tone];
  return (
    <span className={`inline-flex h-5 items-center gap-1 rounded-full border px-2 t-caption whitespace-nowrap ${cls}`}>
      {dot && <span className={`size-1.5 rounded-full ${DOT[tone]}`} />}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  );
}

export type Status = "Considering" | "Planned" | "In progress" | "Shipped";
export function StatusBadge({ status }: { status: Status }) {
  const map: Record<Status, [Tone, string]> = {
    Considering: ["neutral", "status-considering"],
    Planned: ["info", "status-planned"],
    "In progress": ["warning", "status-in-progress"],
    Shipped: ["success", "status-shipped"],
  };
  const [tone, icon] = map[status];
  return <Badge tone={tone} icon={icon}>{status}</Badge>;
}

/** Segment Meter: 10 segments, value = filled count (data/negative). */
export function SegmentMeter({ value }: { value: number }) {
  return (
    <span className="inline-flex gap-0.5" role="meter" aria-valuemin={0} aria-valuemax={10} aria-valuenow={value}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className={`h-2.5 w-[5px] rounded-[1.5px] ${i < value ? "bg-data-negative" : "bg-data-track"}`} />
      ))}
    </span>
  );
}

export function MetaItem({ icon, warning, children }: { icon: string; warning?: boolean; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 t-caption ${warning ? "text-status-warning-text" : "text-text-secondary"}`}>
      <Icon name={icon} size={12} className={warning ? "" : "text-icon-secondary"} />
      {children}
    </span>
  );
}

export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return <section className={`rounded-card bg-bg-surface p-4 shadow-card ${className}`}>{children}</section>;
}

export function CardHeader({ title, action, href }: { title: string; action?: string; href?: string }) {
  return (
    <div className="flex h-7 items-center justify-between gap-3">
      <h2 className="t-heading-section text-text-primary">{title}</h2>
      {action && (href ? <ButtonLink href={href} variant="ghost">{action}</ButtonLink> : <Button variant="ghost">{action}</Button>)}
    </div>
  );
}

export function Logo({ name, size = 16 }: { name: string; size?: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/logos/${name}.svg`} alt="" width={size} height={size} className="shrink-0" style={{ width: size, height: size }} />;
}

/** Animated show/hide for in-flow blocks (banners). Content below glides instead of jumping. */
export function Collapse({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div className="collapsible" data-open={open} aria-hidden={!open} inert={!open}>
      <div>{children}</div>
    </div>
  );
}

/** Small square icon button (dismiss, close): same press feedback as Button. */
export const iconButtonClass =
  "press grid size-6 place-items-center rounded-md text-text-tertiary transition-[background-color,transform] duration-[160ms] ease-[var(--ease-out)] hover:bg-bg-subtle active:scale-[0.97]";

/**
 * Checkbox (Figma: Checkbox, 39:122). Native input kept for a11y and keyboard,
 * visually replaced by a 16px box: border/strong -> brand/primary with an on-brand check.
 */
export function Checkbox({
  checked, onChange, disabled, indeterminate, children,
}: { checked: boolean; onChange: (v: boolean) => void; disabled?: boolean; indeterminate?: boolean; children: React.ReactNode }) {
  const on = checked || indeterminate;
  return (
    <label className={`group inline-flex items-start gap-2 t-body-md ${disabled ? "cursor-not-allowed text-text-disabled" : "text-text-primary"}`}>
      <span className="relative flex h-5 w-4 shrink-0 items-center">
        <input
          type="checkbox"
          className="peer absolute inset-0 m-0 size-full cursor-[inherit] appearance-none opacity-0"
          checked={checked}
          disabled={disabled}
          aria-checked={indeterminate ? "mixed" : checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        <span
          aria-hidden
          className={`pointer-events-none grid size-4 place-items-center rounded-[4px] transition-[background-color,box-shadow] duration-[120ms] ease-[var(--ease-out)] peer-focus-visible:shadow-control-focus ${
            disabled
              ? `bg-bg-disabled shadow-[inset_0_0_0_1px_var(--color-border-default)] ${on ? "text-icon-disabled" : ""}`
              : on
                ? "bg-brand-primary text-icon-on-brand group-hover:bg-brand-primary-hover"
                : "bg-bg-surface shadow-[inset_0_0_0_1px_var(--color-border-strong)] group-hover:bg-bg-subtle"
          }`}
        >
          <span className={`transition-[opacity,transform] duration-[120ms] ease-[var(--ease-out)] ${on ? "scale-100 opacity-100" : "scale-75 opacity-0"}`}>
            {indeterminate ? <Icon name="minus" size={12} /> : <Icon name="check" size={16} />}
          </span>
        </span>
      </span>
      <span>{children}</span>
    </label>
  );
}
