import { describe, expect, it } from "vitest";
import { CURRENCY_LIST, formatCurrency, formatMicroCurrency, formatPercent } from "@/lib/currencies";

describe("Global currency formatting", () => {
  it("supports all 6 required currencies cleanly", () => {
    expect(CURRENCY_LIST.map((c) => c.code)).toEqual([
      "USD",
      "GBP",
      "CAD",
      "AUD",
      "EUR",
      "INR",
    ]);

    expect(formatCurrency(1234.56, "USD")).toBe("$1,234.56");
    expect(formatCurrency(1234.56, "GBP")).toBe("£1,234.56");
    expect(formatCurrency(1234.56, "CAD")).toContain("1,234.56");
    expect(formatCurrency(1234.56, "AUD")).toContain("1,234.56");
    expect(formatCurrency(1234.56, "EUR")).toBe("€1,234.56");
    expect(formatCurrency(123456.78, "INR")).toBe("₹1,23,456.78");
  });

  it("handles negative zero, micro amounts, and non-finite guards", () => {
    expect(formatCurrency(-0, "USD")).toBe("$0.00");
    expect(formatMicroCurrency(0.004, "USD")).toBe("$0.004");
    expect(formatCurrency(Number.NaN, "USD")).toBe("—");
    expect(formatPercent(-0)).toBe("0.00%");
  });
});
