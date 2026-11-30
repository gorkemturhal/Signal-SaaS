import { ICONS } from "./icons.data";
import { ICONS2 } from "./icons.data2";
import { ICONS3 } from "./icons.data3";

const ALL = { ...ICONS, ...ICONS2, ...ICONS3 };
export type IconName = keyof typeof ALL;

export function Icon({ name, size = 16, className = "" }: { name: string; size?: number; className?: string }) {
  const icon = ALL[name] ?? ALL["link"];
  const [viewBox, paths] = icon;
  return (
    <svg width={size} height={size} viewBox={viewBox} fill="none" aria-hidden className={`shrink-0 ${className}`}>
      {paths.map((d, i) => (
        <path key={i} d={d} fill="currentColor" />
      ))}
    </svg>
  );
}
