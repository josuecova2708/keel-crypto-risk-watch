export type BillingPeriod = "monthly" | "yearly";

/** Share taken off the monthly price when billed yearly. */
export const YEARLY_DISCOUNT = 0.2;

const toCents = (value: number) => Math.round(value * 100) / 100;

/** Price shown per month for the given billing period. */
export function monthlyPriceFor(monthly: number, period: BillingPeriod): number {
  return period === "yearly" ? toCents(monthly * (1 - YEARLY_DISCOUNT)) : monthly;
}

/** Total charged once a year on yearly billing. */
export function yearlyTotal(monthly: number): number {
  return toCents(monthly * 12 * (1 - YEARLY_DISCOUNT));
}

/** "$12" for whole amounts, "$9.60" otherwise. */
export function formatPrice(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}
