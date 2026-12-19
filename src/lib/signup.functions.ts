import { createServerFn } from "@tanstack/react-start";
import { signupSchema, type SignupResult } from "./signup";

/** Forwards a trial signup to the webhook named by the WEBHOOK_URL env var. */
export const submitTrialSignup = createServerFn({ method: "POST" })
  .inputValidator((data) => signupSchema.parse(data))
  .handler(async ({ data }): Promise<SignupResult> => {
    // Bots fill the hidden field; accept silently and forward nothing.
    if (data.website) return { ok: true };

    const webhookUrl = process.env["WEBHOOK_URL"];
    let target: URL;
    try {
      target = new URL(webhookUrl ?? "");
      if (target.protocol !== "https:" && target.protocol !== "http:") throw new Error("protocol");
    } catch {
      console.error("[signup] WEBHOOK_URL is missing or not a valid URL");
      return { ok: false, reason: "not_configured" };
    }

    try {
      const response = await fetch(target, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          event: "trial_signup",
          email: data.email,
          location: data.location,
          plan: data.plan ?? null,
          period: data.period ?? null,
          source: "keel-landing",
          submitted_at: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) {
        console.error(`[signup] webhook responded with ${response.status}`);
        return { ok: false, reason: "delivery_failed" };
      }
      return { ok: true };
    } catch (error) {
      console.error("[signup] webhook request failed", error);
      return { ok: false, reason: "delivery_failed" };
    }
  });
