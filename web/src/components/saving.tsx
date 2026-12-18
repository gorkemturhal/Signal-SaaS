"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

/* Saving is shown in the pressed button first: spinner, then a check, then the page changes.
   SAVE_MS stands in for the request; the check is held long enough to be read. */
const SAVE_MS = 800;
const CONFIRM_MS = 550;
/** Wait before the toast, so it follows the page change instead of competing with it. */
export const TOAST_DELAY_MS = 300;

export type Saving<A extends string = string> = { action: A; phase: "pending" | "done" };

export function useSaving<A extends string>() {
  const [saving, setSaving] = useState<Saving<A> | null>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const save = (action: A, commit: () => void) => {
    if (saving) return;
    setSaving({ action, phase: "pending" });
    timers.current = [
      window.setTimeout(() => setSaving({ action, phase: "done" }), SAVE_MS),
      window.setTimeout(() => { setSaving(null); commit(); }, SAVE_MS + CONFIRM_MS),
    ];
  };
  return { saving, save };
}

/** Classes for controls next to the pressed button while it saves. */
export const dimClass = "transition-opacity duration-[160ms] ease-[var(--ease-out)]";
export const lockedClass = "pointer-events-none opacity-50";

export function SaveLabel({ saving, idle, pending, done }: { saving: Saving | null; idle: string; pending: string; done: string }) {
  const phase = saving?.phase;
  return (
    <span key={phase ?? "idle"} className="swap inline-flex items-center gap-1.5">
      {phase === "pending" && <Icon name="loader" className="motion-safe:animate-[spin_700ms_linear_infinite]" />}
      {phase === "done" && <Icon name="check" />}
      {phase === "pending" ? pending : phase === "done" ? done : idle}
    </span>
  );
}
