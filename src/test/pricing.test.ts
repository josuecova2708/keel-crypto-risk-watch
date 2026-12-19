import { describe, expect, it } from "vitest";
import { formatPrice, monthlyPriceFor, yearlyTotal } from "@/lib/pricing";

describe("pricing", () => {
  it("keeps the monthly price on monthly billing", () => {
    expect(monthlyPriceFor(12, "monthly")).toBe(12);
    expect(monthlyPriceFor(39, "monthly")).toBe(39);
  });

  it("takes 20% off on yearly billing", () => {
    expect(formatPrice(monthlyPriceFor(12, "yearly"))).toBe("$9.60");
    expect(formatPrice(monthlyPriceFor(39, "yearly"))).toBe("$31.20");
    expect(formatPrice(yearlyTotal(12))).toBe("$115.20");
    expect(formatPrice(yearlyTotal(39))).toBe("$374.40");
  });

  it("keeps Free at zero", () => {
    expect(formatPrice(monthlyPriceFor(0, "yearly"))).toBe("$0");
  });
});
