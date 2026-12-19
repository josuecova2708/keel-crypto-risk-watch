import { z } from "zod";

export const emailSchema = z.string().trim().toLowerCase().pipe(z.email().max(254));

export const signupSchema = z.object({
  email: emailSchema,
  location: z.enum(["hero", "final_cta"]),
  plan: z.enum(["free", "pro", "team"]).optional(),
  period: z.enum(["monthly", "yearly"]).optional(),
  /** Honeypot: real visitors leave it empty. */
  website: z.string().max(200).optional(),
});

export type SignupInput = z.input<typeof signupSchema>;

export type SignupResult = { ok: true } | { ok: false; reason: "not_configured" | "delivery_failed" };
