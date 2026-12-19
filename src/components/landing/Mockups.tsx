import type { ReactNode } from "react";

import { COPY } from "@/content/copy";
import { cn } from "@/lib/utils";

const SEGMENTS = ["bg-foreground", "bg-foreground/60", "bg-foreground/30", "bg-foreground/10"] as const;

function Frame({
  label,
  title,
  children,
  className,
}: {
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure aria-label={label} className={cn("w-full border border-foreground bg-background", className)}>
      <figcaption className="flex items-center justify-between gap-4 border-b border-foreground px-4 py-2.5">
        <span className="label-mono">{title}</span>
        <span className="label-mono text-muted-foreground">{COPY.features.illustrative}</span>
      </figcaption>
      {children}
    </figure>
  );
}

export function DashboardMockup() {
  const d = COPY.dashboard;
  return (
    <Frame label={d.figureLabel} title={`${COPY.brand.name} / ${d.title}`}>
      <dl className="grid grid-cols-2 border-b border-foreground sm:grid-cols-[1fr_1fr_1.3fr]">
        <div className="border-r border-foreground p-4">
          <dt className="label-mono text-muted-foreground">{d.exchangesLabel}</dt>
          <dd className="mt-2 text-lg font-semibold tracking-tight">{d.exchangesValue}</dd>
        </div>
        <div className="p-4 sm:border-r sm:border-foreground">
          <dt className="label-mono text-muted-foreground">{d.syncLabel}</dt>
          <dd className="mt-2 text-lg font-semibold tracking-tight">{d.syncValue}</dd>
        </div>
        <div className="col-span-2 border-t border-foreground p-4 sm:col-span-1 sm:border-t-0">
          <dt className="label-mono text-muted-foreground">{d.concentrationLabel}</dt>
          <dd className="mt-1 flex items-baseline gap-3">
            <span className="display text-5xl text-primary">{d.concentrationValue}</span>
            <span className="label-mono text-muted-foreground">{d.concentrationNote}</span>
          </dd>
        </div>
      </dl>

      <div className="border-b border-foreground p-4">
        <p className="label-mono text-muted-foreground">{d.allocationLabel}</p>
        <div role="img" aria-label={d.allocationAria} className="mt-3 flex h-9 border border-foreground">
          {d.allocation.map((a, i) => (
            <span
              key={a.ticker}
              style={{ width: `${a.percent}%` }}
              className={cn("h-full", SEGMENTS[i % SEGMENTS.length], i > 0 && "border-l border-foreground")}
            />
          ))}
        </div>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
          {d.allocation.map((a, i) => (
            <li key={a.ticker} className="flex items-center gap-2 font-mono text-xs">
              <span
                aria-hidden="true"
                className={cn("h-2.5 w-2.5 shrink-0 border border-foreground", SEGMENTS[i % SEGMENTS.length])}
              />
              <span>{a.ticker}</span>
              <span className="ml-auto tabular-nums sm:ml-0">{a.percent}%</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center justify-between px-4 pt-4">
          <p className="label-mono text-muted-foreground">{d.alertsLabel}</p>
          <p className="label-mono tabular-nums">{d.alertsCount}</p>
        </div>
        <ul className="mt-3">
          {d.alerts.map((alert) => (
            <li
              key={alert.text}
              className="grid grid-cols-[3.25rem_minmax(0,1fr)] items-start gap-3 border-t border-foreground/20 px-4 py-3 sm:grid-cols-[3.25rem_minmax(0,1fr)_auto]"
            >
              <span className="label-mono mt-0.5 border border-foreground px-1.5 py-0.5 text-center">
                {alert.level}
              </span>
              <span className="text-sm leading-snug">{alert.text}</span>
              <span className="label-mono col-start-2 text-muted-foreground sm:col-start-3 sm:mt-0.5">
                {alert.time}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

export function AlertsMockup() {
  const m = COPY.features.alertsMock;
  return (
    <Frame label={m.figureLabel} title={m.ruleLabel}>
      <dl>
        {m.rule.map((r) => (
          <div key={r.key} className="grid grid-cols-[6.5rem_minmax(0,1fr)] border-b border-foreground/20">
            <dt className="label-mono border-r border-foreground/20 px-4 py-3 text-muted-foreground">{r.key}</dt>
            <dd className="px-4 py-2.5 font-mono text-sm">{r.value}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-foreground p-4">
        <div className="flex items-center justify-between gap-4">
          <p className="label-mono text-muted-foreground">{m.messageLabel}</p>
          <p className="label-mono">{m.status}</p>
        </div>
        <p className="mt-3 text-lg leading-snug font-medium tracking-tight md:text-xl">{m.message}</p>
      </div>
    </Frame>
  );
}

export function FeesMockup() {
  const m = COPY.features.feesMock;
  return (
    <Frame label={m.figureLabel} title={m.title}>
      <div className="flex items-baseline justify-between gap-4 border-b border-foreground p-4">
        <span className="label-mono text-muted-foreground">{m.totalLabel}</span>
        <span className="display text-4xl text-primary tabular-nums md:text-5xl">{m.total}</span>
      </div>
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-foreground/20">
            <th scope="col" className="label-mono px-4 py-2 text-muted-foreground">
              {m.columns.exchange}
            </th>
            <th scope="col" className="label-mono px-4 py-2 text-right text-muted-foreground">
              {m.columns.trades}
            </th>
            <th scope="col" className="label-mono px-4 py-2 text-right text-muted-foreground">
              {m.columns.fees}
            </th>
          </tr>
        </thead>
        <tbody>
          {m.rows.map((row) => (
            <tr key={row.exchange} className="border-b border-foreground/20 last:border-b-0">
              <th scope="row" className="px-4 py-3 text-sm font-medium">
                {row.exchange}
                <span aria-hidden="true" className="mt-2 block h-1.5 w-full bg-foreground/10">
                  <span className="block h-full bg-foreground" style={{ width: `${row.share}%` }} />
                </span>
              </th>
              <td className="px-4 py-3 text-right align-top font-mono text-sm tabular-nums">{row.trades}</td>
              <td className="px-4 py-3 text-right align-top font-mono text-sm tabular-nums">{row.fees}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Frame>
  );
}

export function TaxMockup() {
  const m = COPY.features.taxMock;
  return (
    <Frame label={m.figureLabel} title={m.title}>
      <dl className="grid grid-cols-2">
        {m.fields.map((f, i) => (
          <div
            key={f.key}
            className={cn("border-b border-foreground/20 p-4", i % 2 === 0 && "border-r border-r-foreground/20")}
          >
            <dt className="label-mono text-muted-foreground">{f.key}</dt>
            <dd className="mt-1.5 font-mono text-sm tabular-nums">{f.value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid grid-cols-2 border-t border-foreground">
        <div className="border-r border-foreground p-4">
          <p className="label-mono text-muted-foreground">{m.reviewLabel}</p>
          <p className="display mt-1 text-4xl text-primary tabular-nums md:text-5xl">{m.reviewValue}</p>
        </div>
        <div className="p-4">
          <p className="label-mono text-muted-foreground">{m.formatsLabel}</p>
          <ul className="mt-3 flex gap-2">
            {m.formats.map((format) => (
              <li key={format} className="label-mono border border-foreground px-3 py-2">
                {format}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Frame>
  );
}
