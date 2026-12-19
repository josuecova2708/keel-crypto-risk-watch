import { COPY, type PlanId } from "@/content/copy";
import { track } from "@/lib/analytics";
import { formatPrice, monthlyPriceFor, yearlyTotal, type BillingPeriod } from "@/lib/pricing";
import { cn } from "@/lib/utils";

import { ArrowRight } from "./Icons";
import { SectionHeader } from "./SectionHeader";
import { btnOutline, btnPrimaryInverted, FINAL_EMAIL_ID, goToSignup } from "./ui";

const t = COPY.pricing;

type Props = {
  period: BillingPeriod;
  onPeriodChange: (period: BillingPeriod) => void;
  onSelectPlan: (plan: PlanId) => void;
};

export function Pricing({ period, onPeriodChange, onSelectPlan }: Props) {
  const setPeriod = (next: BillingPeriod) => {
    if (next === period) return;
    onPeriodChange(next);
    track("pricing_toggle", { period: next });
  };

  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-16 py-16 md:py-28">
      <div className="shell">
        <SectionHeader id="pricing-title" index={t.index} label={t.label} title={t.title} />

        <div className="mt-10 flex flex-wrap items-center gap-4 md:mt-14">
          <div role="group" aria-label={t.toggleLabel} className="inline-flex border border-foreground">
            {(["monthly", "yearly"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={period === option}
                onClick={() => setPeriod(option)}
                className={cn(
                  "label-mono h-11 cursor-pointer px-5 transition-colors",
                  option === "yearly" && "border-l border-foreground",
                  period === option ? "bg-foreground text-background" : "hover:bg-secondary",
                )}
              >
                {option === "monthly" ? t.monthly : t.yearly}
              </button>
            ))}
          </div>
          <p className="label-mono text-muted-foreground">{t.yearlyBadge}</p>
        </div>

        <ul className="mt-6 grid border border-foreground md:grid-cols-3">
          {t.plans.map((plan, i) => {
            const price = monthlyPriceFor(plan.monthly, period);
            const hl = plan.highlighted;
            const note =
              plan.monthly === 0
                ? t.freeNote
                : period === "yearly"
                  ? `${t.billedYearlyPrefix} ${formatPrice(yearlyTotal(plan.monthly))}`
                  : t.billedMonthly;
            return (
              <li
                key={plan.id}
                className={cn(
                  "flex flex-col p-6 md:p-8",
                  i > 0 && "border-t border-foreground md:border-t-0 md:border-l",
                  hl && "bg-foreground text-background",
                )}
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="display text-3xl">{plan.name}</h3>
                  {hl ? <span className="label-mono border border-background px-2 py-1">{t.highlightLabel}</span> : null}
                </div>
                <p className={cn("mt-3 min-h-12 text-base", hl ? "text-background/75" : "text-muted-foreground")}>
                  {plan.blurb}
                </p>
                <p className="mt-8 flex items-baseline gap-3" aria-live="polite">
                  <span className={cn("display text-7xl tabular-nums", hl && "text-primary")}>
                    {formatPrice(price)}
                  </span>
                  <span className="label-mono">{t.perMonth}</span>
                </p>
                <p className={cn("label-mono mt-3", hl ? "text-background/70" : "text-muted-foreground")}>{note}</p>

                <a
                  href="#signup"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectPlan(plan.id);
                    track("cta_click", { location: `pricing_${plan.id}` });
                    goToSignup(FINAL_EMAIL_ID);
                  }}
                  className={cn(hl ? btnPrimaryInverted : btnOutline, "mt-8 h-14 justify-between px-5")}
                >
                  {plan.cta}
                  <ArrowRight className="h-4 w-4" />
                </a>

                <p className={cn("label-mono mt-8", hl ? "text-background/70" : "text-muted-foreground")}>
                  {t.includesLabel}
                </p>
                <ul className="mt-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className={cn(
                        "flex gap-3 border-t py-3 text-base",
                        hl ? "border-background/25" : "border-foreground/20",
                      )}
                    >
                      <span aria-hidden="true" className="font-mono text-sm leading-6">
                        +
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
        <p className="label-mono mt-4 text-muted-foreground">{t.footnote}</p>
      </div>
    </section>
  );
}
