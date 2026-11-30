"use client";
import { Icon } from "./Icon";
import { iconButtonClass } from "./ui";

/**
 * Insight Banner (Figma: Insight Banner, 286:450). One component for every AI
 * suggestion: gradient hairline border, soft colour glows, message + optional
 * detail, an action slot and a dismiss button.
 */
export function InsightBanner({
  message, detail, action, onDismiss,
}: { message: string; detail?: string; action?: React.ReactNode; onDismiss?: () => void }) {
  return (
    <div
      role="note"
      className="relative flex items-center gap-4 overflow-hidden rounded-card py-3 pr-3 pl-4"
      style={{
        border: "1px solid transparent",
        background:
          "linear-gradient(var(--color-bg-surface),var(--color-bg-surface)) padding-box, linear-gradient(90deg,#bae6fd,#c4b5fd 40%,#f9a8d4 70%,#fed7aa) border-box",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(60% 140% at 0% 50%, #bae6fd59, transparent 70%), radial-gradient(40% 160% at 45% 50%, #c4b5fd33, transparent 70%), radial-gradient(40% 160% at 75% 50%, #f9a8d433, transparent 70%), radial-gradient(40% 160% at 100% 50%, #fed7aa59, transparent 70%)",
        }}
      />
      <p className="relative flex flex-1 flex-wrap items-center gap-x-2">
        <span className="t-label-md text-text-primary">{message}</span>
        {detail && <span className="t-body-md text-text-secondary">{detail}</span>}
      </p>
      <div className="relative flex items-center gap-2">
        {action}
        {onDismiss && (
          <button onClick={onDismiss} aria-label="Dismiss" className={iconButtonClass}>
            <Icon name="close" size={12} />
          </button>
        )}
      </div>
    </div>
  );
}
