import { beforeEach, describe, expect, it } from "vitest";
import { track } from "@/lib/analytics";

describe("track", () => {
  beforeEach(() => {
    delete window.dataLayer;
  });

  it("creates dataLayer and pushes the event with its parameters", () => {
    track("cta_click", { location: "nav" });
    track("pricing_toggle", { period: "yearly" });
    expect(window.dataLayer).toEqual([
      { event: "cta_click", location: "nav" },
      { event: "pricing_toggle", period: "yearly" },
    ]);
  });
});
