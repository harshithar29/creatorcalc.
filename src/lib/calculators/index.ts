import { AI_CALCULATORS } from "@/data/calculators/ai";
import { BUSINESS_CALCULATORS } from "@/data/calculators/business";
import { CREATOR_CALCULATORS } from "@/data/calculators/creator";
import { ECOMMERCE_CALCULATORS } from "@/data/calculators/ecommerce";
import { FREELANCE_CALCULATORS } from "@/data/calculators/freelance";
import type {
  CalculationResult,
  CalculatorComputeFn,
  CalculatorDefinition,
  CalculatorValues,
  CategorySlug,
  CurrencyCode,
} from "@/lib/types";
import {
  calculateClaudeApiCost,
  calculateGeminiApiCost,
  calculateImageGenerationCost,
  calculateOpenAiApiCost,
  calculateTokenCost,
} from "./ai";
import {
  calculateBreakEven,
  calculateCustomerAcquisitionCost,
  calculateDiscount,
  calculateGst,
  calculateMarkup,
  calculateProfitMargin,
  calculateRecurringRevenue,
  calculateRevenueForecast,
  calculateSalesTax,
  calculateVat,
} from "./business";
import {
  calculateAffiliateCommission,
  calculateInstagramEngagement,
  calculateNewsletterRevenue,
  calculatePodcastSponsorship,
  calculateSponsorshipRate,
  calculateTikTokEarnings,
  calculateTwitchPayout,
  calculateUgcPricing,
  calculateYouTubeRpm,
  calculateYouTubeShorts,
} from "./creator";
import {
  calculateAmazonFba,
  calculateDepop,
  calculateDigitalProductProfit,
  calculateEbay,
  calculateEtsy,
  calculateGumroad,
  calculateMercari,
  calculatePoshmark,
  calculatePrintful,
  calculatePrintify,
  calculateRedbubble,
  calculateShopify,
  calculateTikTokShop,
  calculateWalmart,
  calculateWooCommerce,
} from "./ecommerce";
import {
  calculateFiverr,
  calculateFreelanceHourlyRate,
  calculateFreelanceTaxBuffer,
  calculateInternationalTransfer,
  calculatePayoneer,
  calculatePayPal,
  calculateReversePaymentFee,
  calculateStripe,
  calculateUpwork,
  calculateWise,
} from "./freelance";

export const ALL_CALCULATORS: CalculatorDefinition[] = [
  ...ECOMMERCE_CALCULATORS,
  ...FREELANCE_CALCULATORS,
  ...CREATOR_CALCULATORS,
  ...AI_CALCULATORS,
  ...BUSINESS_CALCULATORS,
];

const COMPUTE_BY_SLUG: Record<string, (def: CalculatorDefinition) => CalculatorComputeFn> = {
  // E-commerce (15)
  "etsy-fee-calculator": (def) => (v, c) => calculateEtsy(def.fields, v, c),
  "ebay-fee-calculator": (def) => (v, c) => calculateEbay(def.fields, v, c),
  "amazon-fba-calculator": (def) => (v, c) => calculateAmazonFba(def.fields, v, c),
  "shopify-fee-calculator": (def) => (v, c) => calculateShopify(def.fields, v, c),
  "tiktok-shop-fee-calculator": (def) => (v, c) => calculateTikTokShop(def.fields, v, c),
  "walmart-marketplace-calculator": (def) => (v, c) => calculateWalmart(def.fields, v, c),
  "depop-fee-calculator": (def) => (v, c) => calculateDepop(def.fields, v, c),
  "poshmark-fee-calculator": (def) => (v, c) => calculatePoshmark(def.fields, v, c),
  "mercari-fee-calculator": (def) => (v, c) => calculateMercari(def.fields, v, c),
  "woocommerce-profit-calculator": (def) => (v, c) => calculateWooCommerce(def.fields, v, c),
  "printify-profit-calculator": (def) => (v, c) => calculatePrintify(def.fields, v, c),
  "printful-profit-calculator": (def) => (v, c) => calculatePrintful(def.fields, v, c),
  "redbubble-margin-calculator": (def) => (v, c) => calculateRedbubble(def.fields, v, c),
  "gumroad-fee-calculator": (def) => (v, c) => calculateGumroad(def.fields, v, c),
  "digital-product-profit-calculator": (def) => (v, c) => calculateDigitalProductProfit(def.fields, v, c),

  // Freelancing & Payments (10)
  "stripe-fee-calculator": (def) => (v, c) => calculateStripe(def.fields, v, c),
  "paypal-fee-calculator": (def) => (v, c) => calculatePayPal(def.fields, v, c),
  "wise-transfer-calculator": (def) => (v, c) => calculateWise(def.fields, v, c),
  "payoneer-fee-calculator": (def) => (v, c) => calculatePayoneer(def.fields, v, c),
  "upwork-fee-calculator": (def) => (v, c) => calculateUpwork(def.fields, v, c),
  "fiverr-fee-calculator": (def) => (v, c) => calculateFiverr(def.fields, v, c),
  "freelance-hourly-rate-calculator": (def) => (v, c) => calculateFreelanceHourlyRate(def.fields, v, c),
  "reverse-payment-fee-calculator": (def) => (v, c) => calculateReversePaymentFee(def.fields, v, c),
  "international-transfer-calculator": (def) => (v, c) => calculateInternationalTransfer(def.fields, v, c),
  "freelance-tax-buffer-calculator": (def) => (v, c) => calculateFreelanceTaxBuffer(def.fields, v, c),

  // Creator Economy (10)
  "youtube-rpm-calculator": (def) => (v, c) => calculateYouTubeRpm(def.fields, v, c),
  "youtube-shorts-revenue-calculator": (def) => (v, c) => calculateYouTubeShorts(def.fields, v, c),
  "sponsorship-rate-calculator": (def) => (v, c) => calculateSponsorshipRate(def.fields, v, c),
  "ugc-pricing-calculator": (def) => (v, c) => calculateUgcPricing(def.fields, v, c),
  "instagram-engagement-calculator": (def) => (v) => calculateInstagramEngagement(def.fields, v),
  "tiktok-earnings-calculator": (def) => (v, c) => calculateTikTokEarnings(def.fields, v, c),
  "twitch-payout-calculator": (def) => (v, c) => calculateTwitchPayout(def.fields, v, c),
  "affiliate-commission-calculator": (def) => (v, c) => calculateAffiliateCommission(def.fields, v, c),
  "podcast-sponsorship-calculator": (def) => (v, c) => calculatePodcastSponsorship(def.fields, v, c),
  "newsletter-revenue-calculator": (def) => (v, c) => calculateNewsletterRevenue(def.fields, v, c),

  // AI & Technology (5)
  "openai-api-cost-calculator": (def) => (v) => calculateOpenAiApiCost(def.fields, v),
  "gemini-api-cost-calculator": (def) => (v) => calculateGeminiApiCost(def.fields, v),
  "claude-api-cost-calculator": (def) => (v) => calculateClaudeApiCost(def.fields, v),
  "token-cost-calculator": (def) => (v, c) => calculateTokenCost(def.fields, v, c),
  "image-generation-cost-calculator": (def) => (v) => calculateImageGenerationCost(def.fields, v),

  // Business & Profit (10)
  "profit-margin-calculator": (def) => (v, c) => calculateProfitMargin(def.fields, v, c),
  "markup-calculator": (def) => (v, c) => calculateMarkup(def.fields, v, c),
  "break-even-calculator": (def) => (v, c) => calculateBreakEven(def.fields, v, c),
  "sales-tax-calculator": (def) => (v, c) => calculateSalesTax(def.fields, v, c),
  "vat-calculator": (def) => (v, c) => calculateVat(def.fields, v, c),
  "gst-calculator": (def) => (v, c) => calculateGst(def.fields, v, c),
  "discount-calculator": (def) => (v, c) => calculateDiscount(def.fields, v, c),
  "revenue-forecast-calculator": (def) => (v, c) => calculateRevenueForecast(def.fields, v, c),
  "customer-acquisition-cost-calculator": (def) => (v, c) => calculateCustomerAcquisitionCost(def.fields, v, c),
  "recurring-revenue-calculator": (def) => (v, c) => calculateRecurringRevenue(def.fields, v, c),
};

export const CALCULATOR_MAP: Record<string, CalculatorDefinition> = Object.fromEntries(
  ALL_CALCULATORS.map((calc) => [calc.slug, calc])
);

export function getCalculatorBySlug(slug: string): CalculatorDefinition | undefined {
  return CALCULATOR_MAP[slug];
}

export function getCalculatorsByCategory(category: CategorySlug): CalculatorDefinition[] {
  return ALL_CALCULATORS.filter((c) => c.category === category);
}

export function getDefaultValues(def: CalculatorDefinition): CalculatorValues {
  return Object.fromEntries(def.fields.map((f) => [f.id, f.defaultValue]));
}

export function runCalculation(
  slug: string,
  values?: CalculatorValues,
  currency?: CurrencyCode
): CalculationResult {
  const def = getCalculatorBySlug(slug);
  if (!def) {
    throw new Error(`Unknown calculator slug: ${slug}`);
  }
  const builder = COMPUTE_BY_SLUG[slug];
  if (!builder) {
    throw new Error(`Missing calculation engine for slug: ${slug}`);
  }
  const mergedValues = { ...getDefaultValues(def), ...(values ?? {}) };
  const targetCurrency = currency ?? def.defaultCurrency;
  return builder(def)(mergedValues, targetCurrency);
}
