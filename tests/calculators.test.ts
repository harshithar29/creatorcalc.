import { describe, expect, it } from "vitest";
import { ASSUMPTIONS } from "@/data/assumptions";
import { CATEGORIES } from "@/data/categories";
import { getCalculatorGuide } from "@/data/guides";
import {
  ALL_CALCULATORS,
  getCalculatorBySlug,
  getCalculatorsByCategory,
  getDefaultValues,
  runCalculation,
} from "@/lib/calculators";
import { MAX_SAFE_CALC_VALUE } from "@/lib/validation";

describe("CreatorCalc 50-calculator registry integrity", () => {
  it("contains exactly 50 unique calculators across the 5 categories", () => {
    expect(ALL_CALCULATORS).toHaveLength(50);
    const slugs = new Set(ALL_CALCULATORS.map((c) => c.slug));
    expect(slugs.size).toBe(50);

    expect(getCalculatorsByCategory("ecommerce")).toHaveLength(15);
    expect(getCalculatorsByCategory("freelancing-payments")).toHaveLength(10);
    expect(getCalculatorsByCategory("creator-economy")).toHaveLength(10);
    expect(getCalculatorsByCategory("ai-technology")).toHaveLength(5);
    expect(getCalculatorsByCategory("business-profit")).toHaveLength(10);
    expect(CATEGORIES).toHaveLength(5);
  });

  it("has valid relatedSlugs, assumptionIds, SEO metadata, and worked examples for all 50 calculators", () => {
    const seoTitles = new Set<string>();
    const metaDescriptions = new Set<string>();

    for (const calc of ALL_CALCULATORS) {
      expect(calc.seoTitle.length).toBeGreaterThan(10);
      expect(calc.metaDescription.length).toBeGreaterThan(30);
      expect(seoTitles.has(calc.seoTitle)).toBe(false);
      expect(metaDescriptions.has(calc.metaDescription)).toBe(false);
      seoTitles.add(calc.seoTitle);
      metaDescriptions.add(calc.metaDescription);

      expect(calc.overview.length).toBeGreaterThan(40);
      expect(calc.formulaExplanation.length).toBeGreaterThan(20);
      expect(calc.faqs.length).toBeGreaterThanOrEqual(2);
      expect(calc.workedExample.outcomeSummary.length).toBeGreaterThan(5);

      for (const rel of calc.relatedSlugs) {
        expect(getCalculatorBySlug(rel), `${calc.slug} has invalid relatedSlug ${rel}`).toBeDefined();
      }
      for (const aid of calc.assumptionIds) {
        expect(ASSUMPTIONS[aid], `${calc.slug} references missing assumption ${aid}`).toBeDefined();
      }

      const guide = getCalculatorGuide(calc.slug);
      expect(guide, `${calc.slug} is missing extended guide content`).toBeDefined();
      if (guide) {
        expect(guide.deepDive.length).toBeGreaterThanOrEqual(2);
        expect(guide.howToUseSteps.length).toBeGreaterThanOrEqual(4);
        expect(guide.pitfallsAndTips.length).toBeGreaterThanOrEqual(4);
        expect(guide.extraFaqs.length).toBeGreaterThanOrEqual(2);

        const combinedProse = [
          calc.overview,
          calc.formulaExplanation,
          calc.workedExample.scenario,
          calc.workedExample.explanation,
          ...guide.deepDive,
          ...guide.howToUseSteps,
          ...guide.pitfallsAndTips,
          ...[...calc.faqs, ...guide.extraFaqs].flatMap((f) => [f.question, f.answer]),
        ]
          .join(" ")
          .trim();
        const wordCount = combinedProse.split(/\s+/).length;
        expect(
          wordCount,
          `${calc.slug} written guide prose has only ${wordCount} words (expected >= 400)`
        ).toBeGreaterThanOrEqual(400);
      }
    }
  });
});

describe("All 50 calculators — default, zero, negative, empty, and extreme inputs", () => {
  it("computes valid non-NaN defaults for every single calculator", () => {
    for (const calc of ALL_CALCULATORS) {
      const result = runCalculation(calc.slug);
      expect(result.valid, `${calc.slug} default calculation failed`).toBe(true);
      expect(result.primaryValue).not.toBe("—");
      expect(result.primaryValue).not.toContain("NaN");
      expect(result.primaryValue).not.toContain("Infinity");
      expect(result.breakdown.length).toBeGreaterThanOrEqual(3);
    }
  });

  it("handles zero inputs cleanly across all 50 calculators without NaN or Infinity", () => {
    for (const calc of ALL_CALCULATORS) {
      const zeroValues = getDefaultValues(calc);
      for (const field of calc.fields) {
        if (field.type === "currency" || field.type === "percent" || field.type === "number") {
          const minVal = field.min ?? 0;
          zeroValues[field.id] =
            minVal > 0 ? minVal : field.allowZero === false ? 1 : 0;
        }
      }
      const res = runCalculation(calc.slug, zeroValues);
      expect(res.valid, `${calc.slug} zero/min input failed`).toBe(true);
      expect(res.primaryValue).not.toContain("NaN");
      expect(res.primaryValue).not.toContain("Infinity");
    }
  });

  it("rejects negative, empty, non-numeric, and over-limit inputs on every numeric calculator", () => {
    for (const calc of ALL_CALCULATORS) {
      const numericField = calc.fields.find(
        (f) => f.type === "currency" || f.type === "percent" || f.type === "number"
      );
      expect(numericField).toBeDefined();
      if (!numericField) continue;

      const negRes = runCalculation(calc.slug, { [numericField.id]: -5 });
      expect(negRes.valid, `${calc.slug} should reject negative ${numericField.id}`).toBe(false);
      expect(negRes.errors[numericField.id]).toBeTruthy();

      const emptyRes = runCalculation(calc.slug, { [numericField.id]: "" });
      expect(emptyRes.valid, `${calc.slug} should reject empty ${numericField.id}`).toBe(false);

      const textRes = runCalculation(calc.slug, { [numericField.id]: "abc" });
      expect(textRes.valid, `${calc.slug} should reject non-numeric ${numericField.id}`).toBe(false);

      const hugeRes = runCalculation(calc.slug, { [numericField.id]: MAX_SAFE_CALC_VALUE + 1 });
      expect(hugeRes.valid, `${calc.slug} should reject extreme ${numericField.id}`).toBe(false);
    }
  });

  it("computes huge valid inputs up to 100,000,000 cleanly without overflow", () => {
    for (const calc of ALL_CALCULATORS) {
      const firstCurrency = calc.fields.find((f) => f.type === "currency");
      if (!firstCurrency) continue;
      const huge = runCalculation(calc.slug, { [firstCurrency.id]: 100_000_000 });
      expect(huge.valid, `${calc.slug} failed on 100M input`).toBe(true);
      expect(huge.primaryValue).not.toContain("NaN");
      expect(huge.primaryValue).not.toContain("Infinity");
    }
  });
});

describe("Exact mathematical verification across all 5 categories", () => {
  it("E-commerce formulas match known expected results", () => {
    // 1. Etsy: $45 + $6 shipping = $51 gross; 0.20 + 6.5%*51 (3.315) + 3%*51+0.25 (1.78) = 5.295 fees; - 14 - 5.50 = 26.205 -> $26.21
    expect(runCalculation("etsy-fee-calculator").primaryValue).toBe("$26.21");

    // 2. eBay: $65 + $8 = $73 revenue; base $78.10 * 13.6% + 0.40 = $11.0216; - 25 - 7.2 = 29.7784 -> $29.78
    expect(runCalculation("ebay-fee-calculator").primaryValue).toBe("$29.78");

    // 3. Amazon FBA: 34.99 - (5.2485 + 3.48 + 0.18 + 0.65 + 3.50 + 8.50) = 13.4315 -> $13.43
    expect(runCalculation("amazon-fba-calculator").primaryValue).toBe("$13.43");
    // Minimum referral floor check ($0.30 floor on $1.00 item)
    const lowAmz = runCalculation("amazon-fba-calculator", {
      salePrice: 1,
      fbaFulfillmentFee: 0,
      monthlyStoragePerUnit: 0,
      inboundShippingPerUnit: 0,
      ppcAdCostPerUnit: 0,
      itemCost: 0,
    });
    expect(lowAmz.primaryValue).toBe("$0.70");

    // 4. Shopify default Basic 180 orders: $5,432.04
    expect(runCalculation("shopify-fee-calculator").primaryValue).toBe("$5,432.04");

    // 5. TikTok Shop: 29.99 - (1.7994 + 4.4985 + 4.50 + 4.95 + 6.20) = 8.0421 -> $8.04
    expect(runCalculation("tiktok-shop-fee-calculator").primaryValue).toBe("$8.04");

    // 6. Walmart Marketplace: 39.99 - (5.9985 + 3.45 + 12 + 0.90) = 17.6415 -> $17.64
    expect(runCalculation("walmart-marketplace-calculator").primaryValue).toBe("$17.64");

    // 7. Depop US: 40+6=46; processing on 49.20*3.3%+0.45 = 2.0736; 46 - 2.0736 - 12 - 6 = 25.9264 -> $25.93
    expect(runCalculation("depop-fee-calculator").primaryValue).toBe("$25.93");

    // 8. Poshmark: $35 >= $15 -> 20% ($7) -> $28 payout - $10.50 = $17.50; <$15 ($14) -> $2.95 fee -> $11.05 payout
    expect(runCalculation("poshmark-fee-calculator").primaryValue).toBe("$17.50");
    expect(
      runCalculation("poshmark-fee-calculator", {
        salePrice: 14,
        shippingDiscountOffered: 0,
        itemCost: 0,
        packagingCost: 0,
      }).primaryValue
    ).toBe("$11.05");

    // 9. Mercari: $50 - 10% ($5) - 6.50 - 18 = $20.50
    expect(runCalculation("mercari-fee-calculator").primaryValue).toBe("$20.50");

    // 10. WooCommerce: 10500 - 346.50 - 55 - 4480 - 1200 = $4,418.50
    expect(runCalculation("woocommerce-profit-calculator").primaryValue).toBe("$4,418.50");

    // 11. Printify Free: (36.99 - 11.50 - 4.75 - (36.99*0.095 + 0.45)) * 60 = $1,006.56
    expect(runCalculation("printify-profit-calculator").primaryValue).toBe("$1,006.56");

    // 12. Printful: (43.50 - 19.45 - 4.69 - (43.50*0.029+0.30)) * 45 = $800.93
    expect(runCalculation("printful-profit-calculator").primaryValue).toBe("$800.93");

    // 13. Redbubble Standard 20%: $2 net/unit * 50 = $100.00
    expect(runCalculation("redbubble-margin-calculator").primaryValue).toBe("$100.00");

    // 14. Gumroad Direct: (29 - (2.90+0.50+0.841+0.30)) * 40 = 24.459 * 40 = $978.36
    expect(runCalculation("gumroad-fee-calculator").primaryValue).toBe("$978.36");
    // Gumroad Discover: 30% flat -> $20.30 * 40 = $812.00
    expect(
      runCalculation("gumroad-fee-calculator", { salesChannel: "discover" }).primaryValue
    ).toBe("$812.00");

    // 15. Digital Product Profit: $2,514.51
    expect(runCalculation("digital-product-profit-calculator").primaryValue).toBe("$2,514.51");
  });

  it("Freelancing & Payment formulas match known expected results", () => {
    // 16. Stripe US $1000: $970.70, reverse $1,030.18
    const stripeRes = runCalculation("stripe-fee-calculator");
    expect(stripeRes.primaryValue).toBe("$970.70");
    expect(stripeRes.reverseCalculation?.value).toBe("$1,030.18");

    // 17. PayPal $500: 500 - (500*0.0349 + 0.49) = $482.06
    expect(runCalculation("paypal-fee-calculator").primaryValue).toBe("$482.06");

    // 18. Wise $2000 -> INR @ 84.5: (2000 - 12.50)*84.5 = ₹1,67,943.75
    expect(runCalculation("wise-transfer-calculator").primaryValue).toBe("₹1,67,943.75");

    // 19. Payoneer $1500 -> INR @ 84.5: (1500 - 1.50)*0.98*84.5 = ₹1,24,090.79
    expect(runCalculation("payoneer-fee-calculator").primaryValue).toBe("₹1,24,090.79");

    // 20. Upwork $1200 @ 10% - 2.40 - 0.99 = $1,076.61
    expect(runCalculation("upwork-fee-calculator").primaryValue).toBe("$1,076.61");

    // 21. Fiverr $250 + $25 tip @ 20% = $220.00
    expect(runCalculation("fiverr-fee-calculator").primaryValue).toBe("$220.00");

    // 22. Freelance Hourly Rate: (80000/0.75 + 6000) / 1200 = $93.89 / hr
    expect(runCalculation("freelance-hourly-rate-calculator").primaryValue).toBe("$93.89 / hr");

    // 23. Reverse Payment Fee ($1000 @ 2.9% + $0.30) -> $1,030.18
    expect(runCalculation("reverse-payment-fee-calculator").primaryValue).toBe("$1,030.18");

    // 24. International Transfer comparison -> +₹15,302.10
    expect(runCalculation("international-transfer-calculator").primaryValue).toBe("+₹15,302.10");

    // 25. Freelance Tax Buffer: (6500 - 900) * 30% = $1,680.00
    expect(runCalculation("freelance-tax-buffer-calculator").primaryValue).toBe("$1,680.00");
  });

  it("Creator Economy formulas match known expected results", () => {
    // 26. YouTube RPM: 15*4.5*30 (2025) + 500 + 150*0.7 (105) = $2,630.00
    expect(runCalculation("youtube-rpm-calculator").primaryValue).toBe("$2,630.00");

    // 27. YouTube Shorts: 5000 * 0.06 = $300.00
    expect(runCalculation("youtube-shorts-revenue-calculator").primaryValue).toBe("$300.00");

    // 28. Sponsorship Rate: 40*25*1.0*1.1 = 1100 * 1.55 = $1,705.00
    expect(runCalculation("sponsorship-rate-calculator").primaryValue).toBe("$1,705.00");

    // 29. UGC Pricing: (600+150) * (1 + 0.30 + 0.75 + 0.20) = 750 * 2.25 = $1,687.50
    expect(runCalculation("ugc-pricing-calculator").primaryValue).toBe("$1,687.50");

    // 30. Instagram Engagement: 900 / 25000 = 3.60%
    expect(runCalculation("instagram-engagement-calculator").primaryValue).toBe("3.60%");

    // 31. TikTok Earnings: 2M*0.45/1000*0.65 (585) + 120 + 800 = $1,505.00
    expect(runCalculation("tiktok-earnings-calculator").primaryValue).toBe("$1,505.00");

    // 32. Twitch Payout: $941.67
    expect(runCalculation("twitch-payout-calculator").primaryValue).toBe("$941.67");

    // 33. Affiliate Commission: 8000*0.03*85*0.12*0.95 = $2,325.60
    expect(runCalculation("affiliate-commission-calculator").primaryValue).toBe("$2,325.60");

    // 34. Podcast Sponsorship: 12*(18 + 50)*4 * 0.8 = $2,611.20
    expect(runCalculation("podcast-sponsorship-calculator").primaryValue).toBe("$2,611.20");

    // 35. Newsletter Revenue: 4000 - 400 - (500*(0.232+0.30)=266) = 3334 + 1470 = $4,804.00
    expect(runCalculation("newsletter-revenue-calculator").primaryValue).toBe("$4,804.00");
  });

  it("AI & Tech API formulas match known expected results", () => {
    // 36. OpenAI: (5.4*2 + 3.6*0.1 + 2.25*10) * 30 = 33.66 * 30 = $1,009.80
    expect(runCalculation("openai-api-cost-calculator").primaryValue).toBe("$1,009.80");
    expect(runCalculation("openai-api-cost-calculator", { useBatchApi: true }).primaryValue).toBe("$504.90");

    // 37. Gemini: (12.5*0.75 + 12.5*0.075 + 5*3.75) * 30 = 29.0625 * 30 = $871.88
    expect(runCalculation("gemini-api-cost-calculator").primaryValue).toBe("$871.88");

    // 38. Claude: (3*2 + 9*0.1 + 1.8*10) * 30 = 24.90 * 30 = $747.00
    expect(runCalculation("claude-api-cost-calculator").primaryValue).toBe("$747.00");

    // 39. Token Cost (words mode): (1500*1.33*25k/1M * 1.5) + (400*1.33*25k/1M * 6) = $154.61
    expect(runCalculation("token-cost-calculator").primaryValue).toBe("$154.61");

    // 40. Image Gen Cost: 500 * 2 * 30 * 0.04 = $1,200.00
    expect(runCalculation("image-generation-cost-calculator").primaryValue).toBe("$1,200.00");
  });

  it("Business & Profit formulas match known expected results", () => {
    // 41. Profit Margin: (25000 - 9500 - 6500) / 25000 = 36.00%
    expect(runCalculation("profit-margin-calculator").primaryValue).toBe("36.00%");

    // 42. Markup: 20 * (1 + 1.5) = $50.00
    expect(runCalculation("markup-calculator").primaryValue).toBe("$50.00");

    // 43. Break-even: 8000 / (50 - 18) = 250 units
    expect(runCalculation("break-even-calculator").primaryValue).toBe("250 units");
    expect(
      runCalculation("break-even-calculator", { sellingPricePerUnit: 15, variableCostPerUnit: 20 }).valid
    ).toBe(false);

    // 44. Sales Tax: Add 8.25% to 100 -> $108.25; Remove 8.25% from 108.25 -> $100.00
    expect(runCalculation("sales-tax-calculator").primaryValue).toBe("$108.25");
    expect(runCalculation("sales-tax-calculator", { mode: "remove", amount: 108.25 }).primaryValue).toBe("$100.00");

    // 45. VAT: Remove 20% from £120 -> £100.00
    expect(runCalculation("vat-calculator", { mode: "remove", amount: 120 }, "GBP").primaryValue).toBe("£100.00");

    // 46. GST: Add 18% to ₹10,000 -> ₹11,800.00
    expect(runCalculation("gst-calculator", undefined, "INR").primaryValue).toBe("₹11,800.00");

    // 47. Discount: 120 * 0.8 * 0.9 = $86.40
    expect(runCalculation("discount-calculator").primaryValue).toBe("$86.40");

    // 48. Revenue Forecast: 5000 * (1.12 * 0.97)^11 = $12,441.06
    const forecastRes = runCalculation("revenue-forecast-calculator");
    expect(forecastRes.primaryValue).toBe("$12,441.06");
    expect(forecastRes.secondaryMetrics[1]?.value).toBe("$73,923.32");

    // 49. CAC: 6000 / 50 = $120.00
    expect(runCalculation("customer-acquisition-cost-calculator").primaryValue).toBe("$120.00");

    // 50. Recurring Revenue: 20000 + 3500 + 1800 - 400 - 900 = $24,000.00
    expect(
      runCalculation("recurring-revenue-calculator").primaryValue
    ).toBe("$24,000.00");
  });

  it("validates every preset and all 6 supported currencies cleanly", () => {
    for (const calc of ALL_CALCULATORS) {
      if (calc.presets) {
        for (const preset of calc.presets) {
          const presetCurrency = preset.currency ?? calc.defaultCurrency;
          const res = runCalculation(calc.slug, preset.values, presetCurrency);
          expect(res.valid, `${calc.slug} preset ${preset.id} failed`).toBe(true);
          expect(res.primaryValue).not.toContain("NaN");
        }
      }
      if (calc.supportsCurrencySelector && !calc.allowedCurrencies) {
        for (const cur of ["USD", "GBP", "CAD", "AUD", "EUR", "INR"] as const) {
          const res = runCalculation(calc.slug, undefined, cur);
          expect(res.valid, `${calc.slug} failed in ${cur}`).toBe(true);
        }
      }
    }
  });
});
