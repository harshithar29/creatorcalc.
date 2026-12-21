import type { CurrencyCode } from "@/lib/types";

/**
 * Separated external fee, API pricing, and tax rate schedules.
 * Calculation engines import these constants or receive overridden user inputs
 * so pricing updates never require touching core math formulas.
 */

export const STRIPE_RATES_BY_CURRENCY: Record<
  CurrencyCode,
  { domesticPercent: number; domesticFixed: number; internationalSurcharge: number; fxPercent: number; label: string }
> = {
  USD: {
    domesticPercent: 2.9,
    domesticFixed: 0.3,
    internationalSurcharge: 1.5,
    fxPercent: 1.0,
    label: "US Domestic Standard (2.9% + $0.30)",
  },
  GBP: {
    domesticPercent: 1.5,
    domesticFixed: 0.2,
    internationalSurcharge: 1.75,
    fxPercent: 2.0,
    label: "UK Standard UK/EEA Cards (1.5% + £0.20)",
  },
  EUR: {
    domesticPercent: 1.5,
    domesticFixed: 0.25,
    internationalSurcharge: 1.75,
    fxPercent: 2.0,
    label: "EEA Standard Consumer Cards (1.5% + €0.25)",
  },
  CAD: {
    domesticPercent: 2.9,
    domesticFixed: 0.3,
    internationalSurcharge: 0.8,
    fxPercent: 2.0,
    label: "Canada Domestic Cards (2.9% + CA$0.30)",
  },
  AUD: {
    domesticPercent: 1.65,
    domesticFixed: 0.3,
    internationalSurcharge: 1.85,
    fxPercent: 2.0,
    label: "Australia Domestic Cards (1.65% + A$0.30)",
  },
  INR: {
    domesticPercent: 2.0,
    domesticFixed: 0.0,
    internationalSurcharge: 1.0,
    fxPercent: 2.0,
    label: "India Domestic Visa/Mastercard (2.0% + ₹0)",
  },
};

export const DEPOP_RATES_BY_REGION = {
  us: {
    commissionPercent: 0,
    processingPercent: 3.3,
    processingFixed: 0.45,
    currency: "USD" as CurrencyCode,
    label: "United States (0% selling fee, 3.3% + $0.45 processing)",
  },
  uk: {
    commissionPercent: 0,
    processingPercent: 2.9,
    processingFixed: 0.3,
    currency: "GBP" as CurrencyCode,
    label: "United Kingdom (0% selling fee, 2.9% + £0.30 processing)",
  },
  au: {
    commissionPercent: 0,
    processingPercent: 2.6,
    processingFixed: 0.3,
    currency: "AUD" as CurrencyCode,
    label: "Australia (0% selling fee, 2.6% + A$0.30 processing)",
  },
  intl: {
    commissionPercent: 10,
    processingPercent: 2.9,
    processingFixed: 0.3,
    currency: "USD" as CurrencyCode,
    label: "International / Legacy (10% selling fee + processing)",
  },
};

export const SHOPIFY_PLANS = {
  basic: { monthlyCost: 39, cardPercent: 2.9, cardFixed: 0.3, thirdPartyPenaltyPercent: 2.0 },
  grow: { monthlyCost: 105, cardPercent: 2.7, cardFixed: 0.3, thirdPartyPenaltyPercent: 1.0 },
  advanced: { monthlyCost: 399, cardPercent: 2.5, cardFixed: 0.3, thirdPartyPenaltyPercent: 0.6 },
};

export const REDBUBBLE_TIERS = {
  standard: { accountFeePercent: 50, excessMarkupThreshold: 20, excessMarkupFeePercent: 50 },
  premium: { accountFeePercent: 20, excessMarkupThreshold: 20, excessMarkupFeePercent: 50 },
  pro: { accountFeePercent: 0, excessMarkupThreshold: 20, excessMarkupFeePercent: 50 },
};

export const POSHMARK_US_SCHEDULE = {
  threshold: 15,
  flatFeeUnderThreshold: 2.95,
  commissionPercentAtOrAbove: 20,
};

export const AI_MODEL_PRESETS = {
  openai: {
    budget: { inputPerMillion: 0.1, cachedInputPerMillion: 0.01, outputPerMillion: 0.5 },
    balanced: { inputPerMillion: 2.0, cachedInputPerMillion: 0.1, outputPerMillion: 10.0 },
    flagship: { inputPerMillion: 10.0, cachedInputPerMillion: 1.0, outputPerMillion: 50.0 },
  },
  gemini: {
    flashLite: { inputPerMillion: 0.3, cachedInputPerMillion: 0.03, outputPerMillion: 2.5 },
    flash: { inputPerMillion: 0.75, cachedInputPerMillion: 0.075, outputPerMillion: 3.75 },
    helium: { inputPerMillion: 1.5, cachedInputPerMillion: 0.15, outputPerMillion: 7.5 },
    pro: { inputPerMillion: 3.0, cachedInputPerMillion: 0.3, outputPerMillion: 15.0 },
    carbon: { inputPerMillion: 4.0, cachedInputPerMillion: 0.4, outputPerMillion: 20.0 },
  },
  claude: {
    haiku: { inputPerMillion: 0.1, cachedInputPerMillion: 0.01, outputPerMillion: 0.5 },
    sonnet: { inputPerMillion: 2.0, cachedInputPerMillion: 0.1, outputPerMillion: 10.0 },
    opus: { inputPerMillion: 4.0, cachedInputPerMillion: 0.2, outputPerMillion: 20.0 },
    flagship: { inputPerMillion: 8.0, cachedInputPerMillion: 0.4, outputPerMillion: 40.0 },
  },
  image: {
    fluxEconomy: { costPerImage: 0.004 },
    imagenFast: { costPerImage: 0.02 },
    imagenStandard: { costPerImage: 0.04 },
    gptImageStandard: { costPerImage: 0.08 },
    fluxProHighRes: { costPerImage: 0.15 },
  },
};
