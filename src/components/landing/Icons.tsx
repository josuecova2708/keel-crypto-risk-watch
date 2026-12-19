import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  "aria-hidden": true,
} as const;

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" {...base} strokeWidth={2.5} strokeLinecap="square" {...props}>
      <path d="M5 2v16M5 10l11-8M5 10l11 8" />
    </svg>
  );
}

export function ArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 20 20" {...base} {...props}>
      <path d="M2 10h15M11 4l6 6-6 6" />
    </svg>
  );
}

/** Two accounts joined by one line. */
export function ConnectIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <rect x="3" y="15" width="14" height="18" />
      <rect x="31" y="15" width="14" height="18" />
      <path d="M17 24h14" />
      <path d="M24 20v8" />
    </svg>
  );
}

/** A reading moving against a limit line. */
export function MonitorIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <path d="M3 45V3M3 45h42" />
      <path d="M3 16h42" strokeDasharray="3 3" />
      <path d="M8 36l9-8 7 5 9-14 9-9" />
    </svg>
  );
}

/** A message with one line crossing the edge. */
export function AlertIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" {...base} {...props}>
      <path d="M3 8h42v26H22l-9 8v-8H3z" />
      <path d="M11 17h26M11 25h16" />
    </svg>
  );
}
