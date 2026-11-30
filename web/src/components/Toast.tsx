"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";
import { Button, iconButtonClass } from "./ui";

/** Bottom-right toast with Undo. Pauses on hover and while the tab is hidden; exit is faster than enter. */
export function Toast({ text, onUndo, onClose, bottom = 24 }: { text: string; onUndo: () => void; onClose: () => void; bottom?: number }) {
  const [leaving, setLeaving] = useState(false);
  const remaining = useRef(6000);
  const startedAt = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  // Exit is faster than enter; unmount once the exit transition has played.
  const close = useCallback(() => { setLeaving(true); window.setTimeout(onClose, 160); }, [onClose]);
  const pause = useCallback(() => { window.clearTimeout(timer.current); remaining.current -= Date.now() - startedAt.current; }, []);
  const resume = useCallback(() => { startedAt.current = Date.now(); timer.current = window.setTimeout(close, Math.max(remaining.current, 0)); }, [close]);

  useEffect(() => {
    resume();
    // Don't let the toast expire while the tab is hidden.
    const onVisibility = () => (document.hidden ? pause() : resume());
    document.addEventListener("visibilitychange", onVisibility);
    return () => { window.clearTimeout(timer.current); document.removeEventListener("visibilitychange", onVisibility); };
  }, [pause, resume]);

  return (
    <div
      role="status"
      data-leaving={leaving}
      onMouseEnter={pause}
      onMouseLeave={resume}
      style={{ bottom }}
      className="toast fixed right-6 z-50 flex items-center gap-3 rounded-inset bg-bg-surface py-2.5 pr-2.5 pl-3 shadow-popover"
    >
      <Icon name="check-circle" className="text-status-success-solid" />
      <span className="t-label-md">{text}</span>
      <Button onClick={() => { onUndo(); close(); }}>Undo</Button>
      <button onClick={close} aria-label="Close" className={iconButtonClass}><Icon name="close" size={12} /></button>
    </div>
  );
}

