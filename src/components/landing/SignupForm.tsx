import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useRef, useState, type FormEvent } from "react";

import { COPY, type PlanId } from "@/content/copy";
import { track } from "@/lib/analytics";
import type { BillingPeriod } from "@/lib/pricing";
import { emailSchema, type SignupInput } from "@/lib/signup";
import { submitTrialSignup } from "@/lib/signup.functions";
import { cn } from "@/lib/utils";

import { ArrowRight } from "./Icons";
import { btnPrimary, btnPrimaryInverted } from "./ui";

type Props = {
  location: SignupInput["location"];
  inputId: string;
  /** Set on the near-black band. */
  inverted?: boolean;
  plan?: PlanId | null;
  period?: BillingPeriod;
};

const t = COPY.form;

export function SignupForm({ location, inputId, inverted = false, plan, period }: Props) {
  const submit = useServerFn(submitTrialSignup);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const started = useRef(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const mutation = useMutation({
    mutationFn: (input: SignupInput) => submit({ data: input }),
    onSuccess: (result, input) => {
      if (!result.ok) return;
      track("trial_signup", {
        location,
        ...(input.plan ? { plan: input.plan } : {}),
        ...(input.period ? { period: input.period } : {}),
      });
    },
  });

  const markStarted = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", { location });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mutation.isPending) return;
    markStarted();
    const parsed = emailSchema.safeParse(email);
    if (!parsed.success) {
      setFieldError(t.errors.invalidEmail);
      inputRef.current?.focus();
      return;
    }
    setFieldError(null);
    const input: SignupInput = { email: parsed.data, location, website };
    if (plan) {
      input.plan = plan;
      if (period && plan !== "free") input.period = period;
    }
    mutation.mutate(input);
  };

  const result = mutation.data;
  const serverError = mutation.isError
    ? t.errors.deliveryFailed
    : result && !result.ok
      ? result.reason === "not_configured"
        ? t.errors.notConfigured
        : t.errors.deliveryFailed
      : null;
  const error = fieldError ?? serverError;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const planName = plan ? COPY.pricing.plans.find((p) => p.id === plan)?.name : undefined;

  if (result?.ok) {
    return (
      <div
        role="status"
        data-signup-form
        className={cn("border p-5 md:p-6", inverted ? "border-background" : "border-foreground")}
      >
        <p className="display text-2xl md:text-3xl">{t.success.title}</p>
        <p className={cn("mt-3 text-base", inverted ? "text-background/75" : "text-muted-foreground")}>
          {t.success.body} <span className="font-mono text-sm break-all">{mutation.variables?.email}</span>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate data-signup-form aria-busy={mutation.isPending}>
      <label htmlFor={inputId} className="label-mono block">
        {t.emailLabel}
      </label>
      <div className="mt-2 flex flex-col sm:flex-row">
        <input
          ref={inputRef}
          id={inputId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          required
          placeholder={t.emailPlaceholder}
          value={email}
          onFocus={markStarted}
          onChange={(e) => {
            setEmail(e.target.value);
            if (fieldError) setFieldError(null);
          }}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${errorId} ${hintId}` : hintId}
          className={cn(
            "h-14 w-full min-w-0 shrink-0 border bg-transparent sm:w-auto sm:flex-1 sm:shrink px-4 font-mono text-base outline-offset-0 focus-visible:outline-2",
            inverted
              ? "border-background text-background placeholder:text-background/50"
              : "border-foreground text-foreground placeholder:text-muted-foreground",
          )}
        />
        {/* Honeypot: hidden from people and assistive tech. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            {t.honeypotLabel}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </label>
        </div>
        <button
          type="submit"
          disabled={mutation.isPending}
          className={cn(
            inverted ? btnPrimaryInverted : btnPrimary,
            "h-14 shrink-0 px-6 max-sm:border-t-0 sm:border-l-0",
          )}
        >
          {mutation.isPending ? t.submitting : t.submit}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {error ? (
        <p id={errorId} role="alert" className="mt-3 border-l-2 border-current pl-3 text-sm font-medium">
          {error}
        </p>
      ) : null}
      <p id={hintId} className={cn("label-mono mt-3", inverted ? "text-background/70" : "text-muted-foreground")}>
        {planName ? `${t.selectedPlanPrefix}: ${planName}. ` : ""}
        {t.hint}
      </p>
    </form>
  );
}
