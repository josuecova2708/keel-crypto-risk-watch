/** Shared class strings so every CTA and rule looks the same. */
export const btnBase =
  "inline-flex items-center justify-center gap-3 border font-mono text-xs font-medium uppercase tracking-[0.09em] transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-60";

export const btnPrimary = `${btnBase} border-foreground bg-primary text-primary-foreground hover:bg-foreground hover:text-background`;

/** Primary CTA on a near-black band. */
export const btnPrimaryInverted = `${btnBase} border-primary bg-primary text-primary-foreground hover:border-background hover:bg-background hover:text-foreground`;

export const btnOutline = `${btnBase} border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background`;

/** Scroll to a signup form and put the cursor in its email field. */
export function goToSignup(inputId: string) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  input.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  input.focus({ preventScroll: true });
}

export const HERO_EMAIL_ID = "hero-email";
export const FINAL_EMAIL_ID = "cta-email";
