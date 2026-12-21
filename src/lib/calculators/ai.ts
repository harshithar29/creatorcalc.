import { formatCurrency, formatMicroCurrency, formatNumber, formatPercent } from "@/lib/currencies";
import type {
  CalculationResult,
  CalculatorField,
  CalculatorValues,
  CurrencyCode,
} from "@/lib/types";
import { roundTo, validateFields } from "@/lib/validation";
import { invalidCalculation } from "./helpers";

function computeLlmCost(
  fields: CalculatorField[],
  values: CalculatorValues,
  providerName: string,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Estimated Monthly API Cost", true);

  const {
    requestsPerDay,
    avgInputTokens,
    cachedSharePercent,
    avgOutputTokens,
    inputCostPerMillion,
    cachedInputCostPerMillion,
    outputCostPerMillion,
  } = parsed.numbers;
  const useBatchApi = parsed.booleans.useBatchApi;
  const batchMultiplier = useBatchApi ? 0.5 : 1.0;

  const dailyInputTokens = requestsPerDay * avgInputTokens;
  const dailyCachedTokens = dailyInputTokens * (cachedSharePercent / 100);
  const dailyUncachedTokens = dailyInputTokens - dailyCachedTokens;
  const dailyOutputTokens = requestsPerDay * avgOutputTokens;

  const dailyUncachedCost =
    (dailyUncachedTokens / 1_000_000) * inputCostPerMillion * batchMultiplier;
  const dailyCachedCost =
    (dailyCachedTokens / 1_000_000) * cachedInputCostPerMillion * batchMultiplier;
  const dailyOutputCost =
    (dailyOutputTokens / 1_000_000) * outputCostPerMillion * batchMultiplier;

  const dailyTotal = dailyUncachedCost + dailyCachedCost + dailyOutputCost;
  const monthlyTotal = dailyTotal * 30;
  const annualTotal = dailyTotal * 365;
  const costPerRequest = requestsPerDay > 0 ? dailyTotal / requestsPerDay : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly API Spend (30 days)",
    primaryValue: formatMicroCurrency(monthlyTotal, currency),
    primarySubtext: `${formatMicroCurrency(dailyTotal, currency)} / day · ${formatMicroCurrency(costPerRequest * 1000, currency)} per 1k requests`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Cost Per Single Request", value: formatMicroCurrency(costPerRequest, currency) },
      { label: "Annual API Spend (365d)", value: formatCurrency(roundTo(annualTotal), currency) },
      { label: "Monthly Total Tokens", value: formatNumber((dailyInputTokens + dailyOutputTokens) * 30) },
    ],
    breakdown: [
      {
        label: `Uncached Input (${formatNumber(dailyUncachedTokens * 30)} tokens/mo)`,
        value: formatMicroCurrency(dailyUncachedCost * 30, currency),
        type: "debit",
      },
      {
        label: `Cached Input (${cachedSharePercent}%, ${formatNumber(dailyCachedTokens * 30)} tokens/mo)`,
        value: formatMicroCurrency(dailyCachedCost * 30, currency),
        type: "debit",
      },
      {
        label: `Output Tokens (${formatNumber(dailyOutputTokens * 30)} tokens/mo)`,
        value: formatMicroCurrency(dailyOutputCost * 30, currency),
        type: "debit",
      },
      {
        label: "Batch API Discount",
        value: useBatchApi ? "Applied (50% off)" : "Not applied",
        type: "neutral",
      },
      {
        label: `Total Monthly ${providerName} API Cost`,
        value: formatMicroCurrency(monthlyTotal, currency),
        type: "total",
      },
    ],
    notes: [
      `${providerName} APIs bill strictly in USD; presets are editable reference tiers (verified ${"2026-12-16"})—always verify your exact model rate card and reasoning/thinking output tokens.`,
    ],
  };
}

export function calculateOpenAiApiCost(
  fields: CalculatorField[],
  values: CalculatorValues
): CalculationResult {
  return computeLlmCost(fields, values, "OpenAI", "USD");
}

export function calculateGeminiApiCost(
  fields: CalculatorField[],
  values: CalculatorValues
): CalculationResult {
  return computeLlmCost(fields, values, "Google Gemini", "USD");
}

export function calculateClaudeApiCost(
  fields: CalculatorField[],
  values: CalculatorValues
): CalculationResult {
  return computeLlmCost(fields, values, "Anthropic Claude", "USD");
}

export function calculateTokenCost(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Total Token Inference Cost", true);

  const {
    inputAmount,
    outputAmount,
    totalRequests,
    inputCostPer1M,
    outputCostPer1M,
    tokensPerWord,
    saasMarkupMultiplier,
  } = parsed.numbers;
  const unitMode = parsed.strings.unitMode || "tokens";

  const factor = unitMode === "words" ? tokensPerWord : 1;
  const inputTokensPerReq = inputAmount * factor;
  const outputTokensPerReq = outputAmount * factor;

  const totalInputTokens = inputTokensPerReq * totalRequests;
  const totalOutputTokens = outputTokensPerReq * totalRequests;
  const inputCost = (totalInputTokens / 1_000_000) * inputCostPer1M;
  const outputCost = (totalOutputTokens / 1_000_000) * outputCostPer1M;
  const totalRawCost = inputCost + outputCost;

  const customerCharge = totalRawCost * saasMarkupMultiplier;
  const saasGrossProfit = customerCharge - totalRawCost;
  const saasMargin = customerCharge > 0 ? (saasGrossProfit / customerCharge) * 100 : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Total Raw Token Cost",
    primaryValue: formatMicroCurrency(totalRawCost, currency),
    primarySubtext: `${formatMicroCurrency(totalRequests > 0 ? totalRawCost / totalRequests : 0, currency)} per request`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Total Input + Output Tokens", value: formatNumber(Math.round(totalInputTokens + totalOutputTokens)) },
      { label: `Customer Bill (${saasMarkupMultiplier}× markup)`, value: formatMicroCurrency(customerCharge, currency) },
      { label: "SaaS Gross Margin", value: formatPercent(saasMargin) },
    ],
    breakdown: [
      { label: `Input Tokens (${formatNumber(Math.round(totalInputTokens))})`, value: formatMicroCurrency(inputCost, currency), type: "debit" },
      { label: `Output Tokens (${formatNumber(Math.round(totalOutputTokens))})`, value: formatMicroCurrency(outputCost, currency), type: "debit" },
      { label: "Raw Inference Cost", value: formatMicroCurrency(totalRawCost, currency), type: "total" },
      { label: `Resale Price (${saasMarkupMultiplier}×)`, value: formatMicroCurrency(customerCharge, currency), type: "credit" },
    ],
    notes: [
      "English prose typically averages ~1.33 tokens per word (~4 characters per token); code and non-English scripts often consume more tokens per word.",
    ],
  };
}

export function calculateImageGenerationCost(
  fields: CalculatorField[],
  values: CalculatorValues
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Image Generation Cost", true);

  const {
    imagesPerDay,
    variationsPerPrompt,
    costPerImage,
    batchDiscountPercent,
    resalePricePerFinalImage,
  } = parsed.numbers;

  const totalGeneratedPerDay = imagesPerDay * variationsPerPrompt;
  const effectiveCostPerImage = costPerImage * (1 - batchDiscountPercent / 100);
  const dailyCost = totalGeneratedPerDay * effectiveCostPerImage;
  const monthlyCost = dailyCost * 30;
  const annualCost = dailyCost * 365;

  const monthlyResaleRevenue = imagesPerDay * 30 * resalePricePerFinalImage;
  const monthlyGrossProfit = monthlyResaleRevenue - monthlyCost;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Image API Cost",
    primaryValue: formatCurrency(roundTo(monthlyCost), "USD"),
    primarySubtext: `${formatNumber(totalGeneratedPerDay * 30)} images/mo @ ${formatMicroCurrency(effectiveCostPerImage, "USD")}/img`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Daily Cost", value: formatMicroCurrency(dailyCost, "USD") },
      { label: "Cost Per 1,000 Images", value: formatCurrency(roundTo(effectiveCostPerImage * 1000), "USD") },
      { label: "Monthly Resale Profit", value: formatCurrency(roundTo(monthlyGrossProfit), "USD") },
    ],
    breakdown: [
      { label: "Final Deliverables Per Month", value: `${formatNumber(imagesPerDay * 30)} images`, type: "neutral" },
      { label: `Total Generations (×${variationsPerPrompt} variations/retries)`, value: `${formatNumber(totalGeneratedPerDay * 30)} generations`, type: "neutral" },
      { label: `Effective Rate (${batchDiscountPercent}% batch discount)`, value: formatMicroCurrency(effectiveCostPerImage, "USD"), type: "neutral" },
      { label: "Annual API Spend (365d)", value: formatCurrency(roundTo(annualCost), "USD"), type: "neutral" },
      { label: "Monthly Image API Cost (USD)", value: formatCurrency(roundTo(monthlyCost), "USD"), type: "total" },
    ],
    notes: [
      "Presets reflect 2026 USD reference pricing across Flux, Google Imagen, and OpenAI token-billed image tiers. Token-billed image models vary by resolution and quality.",
    ],
  };
}
