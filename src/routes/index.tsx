import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { AlertIcon, ArrowRight, ConnectIcon, LogoMark, MonitorIcon } from "@/components/landing/Icons";
import { AlertsMockup, DashboardMockup, FeesMockup, TaxMockup } from "@/components/landing/Mockups";
import { Pricing } from "@/components/landing/Pricing";
import { SectionHeader } from "@/components/landing/SectionHeader";
import { SignupForm } from "@/components/landing/SignupForm";
import { StickyCta } from "@/components/landing/StickyCta";
import { btnPrimary, FINAL_EMAIL_ID, goToSignup, HERO_EMAIL_ID } from "@/components/landing/ui";
import { COPY, type PlanId } from "@/content/copy";
import { track } from "@/lib/analytics";
import type { BillingPeriod } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: COPY.meta.title },
      { name: "description", content: COPY.meta.description },
      { property: "og:title", content: COPY.meta.title },
      { property: "og:description", content: COPY.meta.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const STEP_ICONS = [ConnectIcon, MonitorIcon, AlertIcon] as const;
const FEATURE_MOCKS = { alerts: AlertsMockup, fees: FeesMockup, tax: TaxMockup } as const;

function Wordmark() {
  return (
    <a href="#top" aria-label={COPY.nav.homeLabel} className="flex items-center gap-2">
      <LogoMark className="h-5 w-5" />
      <span className="display text-2xl leading-none">{COPY.brand.name}</span>
    </a>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-30 border-b border-foreground bg-background">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Wordmark />
        <nav aria-label={COPY.nav.menuLabel} className="hidden md:block">
          <ul className="flex gap-8">
            {COPY.nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="label-mono underline-offset-4 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#start"
          onClick={(e) => {
            e.preventDefault();
            track("cta_click", { location: "nav" });
            goToSignup(HERO_EMAIL_ID);
          }}
          className={cn(btnPrimary, "h-10 px-4")}
        >
          {COPY.nav.cta}
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const t = COPY.hero;
  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-16 md:pt-16 md:pb-24">
      <div className="shell">
        <p className="label-mono">{t.eyebrow}</p>
        <h1 id="hero-title" className="display mt-5 max-w-[14ch] text-[clamp(3rem,10.4vw,9rem)]">
          {t.headline}
        </h1>

        <div className="mt-10 grid gap-10 border-t border-foreground pt-8 md:mt-14 lg:grid-cols-12 lg:gap-12">
          <div id="start" data-signup-zone className="scroll-mt-24 lg:col-span-5">
            <p className="max-w-[34ch] text-xl leading-snug tracking-tight md:text-2xl">{t.subhead}</p>
            <div className="mt-8">
              <SignupForm location="hero" inputId={HERO_EMAIL_ID} />
            </div>
            <ul className="mt-8 grid grid-cols-3 border-t border-foreground">
              {t.notes.map((note, i) => (
                <li key={note} className={cn("label-mono py-3 pr-2", i > 0 && "border-l border-foreground pl-3")}>
                  {note}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <DashboardMockup />
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const t = COPY.how;
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="scroll-mt-16 py-16 md:py-28">
      <div className="shell">
        <SectionHeader id="how-title" index={t.index} label={t.label} title={t.title} />
        <ol className="mt-10 grid border-y border-foreground md:mt-16 md:grid-cols-3">
          {t.steps.map((step, i) => {
            const Icon = STEP_ICONS[i] ?? ConnectIcon;
            const last = i === t.steps.length - 1;
            return (
              <li
                key={step.title}
                className={cn(
                  "py-8 md:px-8 md:py-10 md:first:pl-0 md:last:pr-0",
                  i > 0 && "border-t border-foreground md:border-t-0 md:border-l",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="label-mono">{step.number}</span>
                  {!last ? <ArrowRight className="hidden h-5 w-5 md:block" /> : null}
                </div>
                <Icon className="mt-10 h-12 w-12" />
                <h3 className="display mt-8 text-4xl md:text-5xl">{step.title}</h3>
                <p className="mt-4 max-w-[36ch] text-lg leading-snug text-muted-foreground">{step.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Features() {
  const t = COPY.features;
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 py-16 md:py-28">
      <div className="shell">
        <SectionHeader id="features-title" index={t.index} label={t.label} title={t.title} />
        <div className="mt-10 border-b border-foreground md:mt-16">
          {t.rows.map((row, i) => {
            const Mock = FEATURE_MOCKS[row.id];
            const flipped = i % 2 === 1;
            return (
              <article key={row.id} className="grid border-t border-foreground md:grid-cols-12">
                <div
                  className={cn(
                    "py-8 md:col-span-5 md:py-14",
                    flipped ? "md:order-2 md:border-l md:border-foreground md:pl-10" : "md:pr-10",
                  )}
                >
                  <p className="label-mono">{row.tag}</p>
                  <h3 className="display mt-5 text-[clamp(1.9rem,3.4vw,3rem)]">{row.title}</h3>
                  <p className="mt-5 max-w-[42ch] text-lg leading-snug text-muted-foreground">{row.body}</p>
                  <ul className="mt-8 border-b border-foreground/20">
                    {row.points.map((point) => (
                      <li key={point} className="flex gap-3 border-t border-foreground/20 py-3 text-base">
                        <span aria-hidden="true" className="font-mono text-sm leading-6">
                          +
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={cn(
                    "flex items-center bg-secondary p-5 max-md:mb-8 md:col-span-7 md:p-12",
                    flipped ? "md:order-1" : "md:border-l md:border-foreground",
                  )}
                >
                  <Mock />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  const t = COPY.faq;
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 py-16 md:py-28">
      <div className="shell">
        <SectionHeader id="faq-title" index={t.index} label={t.label} title={t.title} />
        <div className="mt-10 md:mt-16 md:grid md:grid-cols-12 md:gap-8">
          <Accordion type="single" collapsible className="border-t border-foreground md:col-span-9 md:col-start-4">
            {t.items.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`}>
                <AccordionTrigger>
                  <span className="flex items-baseline gap-5">
                    <span className="label-mono text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-xl font-semibold tracking-tight md:text-2xl">{item.q}</span>
                  </span>
                </AccordionTrigger>
                <AccordionContent>
                  <p className="max-w-[62ch] pl-10 text-lg leading-snug text-muted-foreground">{item.a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}

function FinalCta({ plan, period }: { plan: PlanId | null; period: BillingPeriod }) {
  const t = COPY.finalCta;
  return (
    <section
      id="signup"
      data-signup-zone
      aria-labelledby="cta-title"
      className="scroll-mt-16 bg-foreground py-16 text-background md:py-28"
    >
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <p className="label-mono">{t.label}</p>
          <h2 id="cta-title" className="display mt-5 text-[clamp(2.75rem,7.6vw,6.5rem)]">
            {t.title}
          </h2>
        </div>
        <div className="lg:col-span-5 lg:self-end">
          <p className="max-w-[36ch] text-xl leading-snug tracking-tight text-background/80">{t.body}</p>
          <div className="mt-8">
            <SignupForm location="final_cta" inputId={FINAL_EMAIL_ID} inverted plan={plan} period={period} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const t = COPY.footer;
  return (
    <footer className="pt-12 pb-28 md:pb-12">
      <div className="shell grid gap-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <Wordmark />
          <p className="label-mono mt-4 text-muted-foreground">{COPY.brand.tagline}</p>
        </div>
        <nav aria-label={t.navLabel} className="md:col-span-3">
          <ul className="grid gap-3">
            {COPY.nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="label-mono underline-offset-4 hover:underline">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-6">
          <p className="label-mono">{t.disclaimerTitle}</p>
          <p className="mt-3 max-w-[64ch] text-sm leading-relaxed text-muted-foreground">{t.disclaimer}</p>
        </div>
      </div>
      <div className="shell mt-12">
        <p className="label-mono border-t border-foreground pt-5 text-muted-foreground">
          &copy; 2026 {t.copyright}
        </p>
      </div>
    </footer>
  );
}

function Index() {
  const [period, setPeriod] = useState<BillingPeriod>("monthly");
  const [plan, setPlan] = useState<PlanId | null>(null);

  return (
    <div id="top">
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Pricing period={period} onPeriodChange={setPeriod} onSelectPlan={setPlan} />
        <Faq />
        <FinalCta plan={plan} period={period} />
      </main>
      <Footer />
      <StickyCta />
    </div>
  );
}
