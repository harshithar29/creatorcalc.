import { formatCurrency, formatNumber, formatPercent } from "@/lib/currencies";
import type {
  CalculationResult,
  CalculatorField,
  CalculatorValues,
  CurrencyCode,
} from "@/lib/types";
import { roundTo, validateFields } from "@/lib/validation";
import { invalidCalculation } from "./helpers";

export function calculateProfitMargin(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit Margin", false);

  const { revenue, cogs, operatingExpenses, targetNetMarginPercent } = parsed.numbers;

  const grossProfit = revenue - cogs;
  const grossMarginPercent = revenue > 0 ? (grossProfit / revenue) * 100 : 0;
  const netProfit = grossProfit - operatingExpenses;
  const netMarginPercent = revenue > 0 ? (netProfit / revenue) * 100 : 0;
  const markupPercent = cogs > 0 ? (grossProfit / cogs) * 100 : 0;

  const targetPossible = targetNetMarginPercent < 100;
  const revenueForTargetMargin = targetPossible
    ? (cogs + operatingExpenses) / (1 - targetNetMarginPercent / 100)
    : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Profit Margin",
    primaryValue: formatPercent(netMarginPercent),
    primarySubtext: `Net profit: ${formatCurrency(roundTo(netProfit), currency)}`,
    isEstimate: false,
    secondaryMetrics: [
      { label: "Gross Profit", value: formatCurrency(roundTo(grossProfit), currency) },
      { label: "Gross Margin %", value: formatPercent(grossMarginPercent) },
      { label: "Markup % on COGS", value: formatPercent(markupPercent) },
    ],
    breakdown: [
      { label: "Total Revenue", value: formatCurrency(revenue, currency), type: "credit" },
      { label: "Cost of Goods Sold (COGS)", value: `-${formatCurrency(cogs, currency)}`, type: "debit" },
      { label: "Gross Profit", value: formatCurrency(grossProfit, currency), type: "neutral" },
      { label: "Operating Expenses", value: `-${formatCurrency(operatingExpenses, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Revenue Needed for ${targetNetMarginPercent}% Net Margin`,
      value: targetPossible
        ? formatCurrency(roundTo(revenueForTargetMargin), currency)
        : "Target must be < 100%",
      description: "Total revenue required at current total costs to achieve your target net profit margin.",
    },
    notes: [
      "Gross Margin = (Revenue - COGS) / Revenue. Net Margin subtracts all operating expenses before dividing by revenue.",
    ],
  };
}

export function calculateMarkup(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Selling Price", false);

  const { unitCost, markupPercent, desiredSellingPrice } = parsed.numbers;

  const profit = unitCost * (markupPercent / 100);
  const sellingPrice = unitCost + profit;
  const equivalentMargin = sellingPrice > 0 ? (profit / sellingPrice) * 100 : 0;

  const reverseMarkup =
    unitCost > 0 ? ((desiredSellingPrice - unitCost) / unitCost) * 100 : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Calculated Selling Price",
    primaryValue: formatCurrency(roundTo(sellingPrice), currency),
    primarySubtext: `Unit profit: ${formatCurrency(roundTo(profit), currency)} (${formatPercent(equivalentMargin)} gross margin)`,
    isEstimate: false,
    secondaryMetrics: [
      { label: "Markup Applied", value: formatPercent(markupPercent) },
      { label: "Equivalent Gross Margin", value: formatPercent(equivalentMargin) },
      { label: "Gross Profit Per Unit", value: formatCurrency(roundTo(profit), currency) },
    ],
    breakdown: [
      { label: "Unit Cost", value: formatCurrency(unitCost, currency), type: "neutral" },
      { label: `Markup Added (${markupPercent}%)`, value: formatCurrency(profit, currency), type: "credit" },
      { label: "Final Selling Price", value: formatCurrency(roundTo(sellingPrice), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Markup % for ${formatCurrency(desiredSellingPrice, currency)} Selling Price`,
      value: unitCost > 0 ? formatPercent(reverseMarkup) : "Enter Unit Cost > 0",
      description: "Exact markup percentage over unit cost needed to arrive at your target sticker price.",
    },
    notes: [
      "A 100% markup doubles your cost and produces a 50% gross margin—not a 100% margin.",
    ],
  };
}

export function calculateBreakEven(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Break-Even Units", false);

  const { fixedCosts, sellingPricePerUnit, variableCostPerUnit, targetProfit } =
    parsed.numbers;

  const contributionMargin = sellingPricePerUnit - variableCostPerUnit;
  if (contributionMargin <= 0) {
    return invalidCalculation(
      {
        sellingPricePerUnit:
          "Selling price per unit must exceed variable cost per unit to break even.",
      },
      "Break-Even Units",
      false
    );
  }

  const breakEvenUnitsExact = fixedCosts / contributionMargin;
  const breakEvenUnitsRounded = Math.ceil(breakEvenUnitsExact);
  const breakEvenRevenue = breakEvenUnitsExact * sellingPricePerUnit;
  const contributionRatio =
    sellingPricePerUnit > 0 ? (contributionMargin / sellingPricePerUnit) * 100 : 0;

  const targetUnits = Math.ceil((fixedCosts + targetProfit) / contributionMargin);

  return {
    valid: true,
    errors: {},
    primaryLabel: "Break-Even Sales Volume",
    primaryValue: `${formatNumber(breakEvenUnitsRounded)} units`,
    primarySubtext: `Exact: ${breakEvenUnitsExact.toFixed(2)} units (${formatCurrency(roundTo(breakEvenRevenue), currency)} revenue)`,
    isEstimate: false,
    secondaryMetrics: [
      { label: "Break-Even Revenue", value: formatCurrency(roundTo(breakEvenRevenue), currency) },
      { label: "Unit Contribution Margin", value: formatCurrency(roundTo(contributionMargin), currency) },
      { label: "Contribution Margin Ratio", value: formatPercent(contributionRatio) },
    ],
    breakdown: [
      { label: "Fixed Period Costs", value: formatCurrency(fixedCosts, currency), type: "debit" },
      { label: "Unit Selling Price", value: formatCurrency(sellingPricePerUnit, currency), type: "credit" },
      { label: "Unit Variable Cost", value: `-${formatCurrency(variableCostPerUnit, currency)}`, type: "debit" },
      { label: "Unit Contribution Margin", value: formatCurrency(contributionMargin, currency), type: "neutral" },
      { label: "Break-Even Units (Rounded Up)", value: `${formatNumber(breakEvenUnitsRounded)} units`, type: "total" },
    ],
    reverseCalculation: {
      label: `Units for ${formatCurrency(targetProfit, currency)} Profit`,
      value: `${formatNumber(targetUnits)} units (${formatCurrency(roundTo(targetUnits * sellingPricePerUnit), currency)} revenue)`,
      description: "Units required to cover all fixed costs plus your target operating profit.",
    },
    notes: [
      "Break-Even Units = Fixed Costs / (Selling Price - Variable Cost Per Unit).",
    ],
  };
}

function computeIndirectTax(
  fields: CalculatorField[],
  values: CalculatorValues,
  taxLabel: string,
  currency: CurrencyCode,
  disclaimerNote: string
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, `Total with ${taxLabel}`, true);

  const { amount, taxRatePercent } = parsed.numbers;
  const mode = parsed.strings.mode || "add";

  let netAmount = 0;
  let taxAmount = 0;
  let grossAmount = 0;

  if (mode === "remove") {
    grossAmount = amount;
    netAmount = amount / (1 + taxRatePercent / 100);
    taxAmount = grossAmount - netAmount;
  } else {
    netAmount = amount;
    taxAmount = amount * (taxRatePercent / 100);
    grossAmount = netAmount + taxAmount;
  }

  return {
    valid: true,
    errors: {},
    primaryLabel: mode === "remove" ? `Pre-${taxLabel} Net Amount` : `Total Including ${taxLabel}`,
    primaryValue: formatCurrency(roundTo(mode === "remove" ? netAmount : grossAmount), currency),
    primarySubtext: `${taxLabel} (${taxRatePercent}%): ${formatCurrency(roundTo(taxAmount), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: `Net (Excl. ${taxLabel})`, value: formatCurrency(roundTo(netAmount), currency) },
      { label: `${taxLabel} Component`, value: formatCurrency(roundTo(taxAmount), currency) },
      { label: `Gross (Incl. ${taxLabel})`, value: formatCurrency(roundTo(grossAmount), currency) },
    ],
    breakdown: [
      { label: `Base / Net Amount (Excl. ${taxLabel})`, value: formatCurrency(roundTo(netAmount), currency), type: "neutral" },
      { label: `${taxLabel} @ ${taxRatePercent}%`, value: formatCurrency(roundTo(taxAmount), currency), type: "credit" },
      { label: `Total / Gross Amount (Incl. ${taxLabel})`, value: formatCurrency(roundTo(grossAmount), currency), type: "total" },
    ],
    reverseCalculation: {
      label: mode === "remove" ? "Reverse Check (Net + Tax)" : "Reverse Extraction Factor",
      value:
        mode === "remove"
          ? formatCurrency(roundTo(netAmount * (1 + taxRatePercent / 100)), currency)
          : `Divide gross by ${(1 + taxRatePercent / 100).toFixed(4)}`,
      description:
        mode === "remove"
          ? "Adding the rate back to the extracted net amount reproduces the original tax-inclusive price."
          : "To extract tax from a tax-inclusive price, divide by (1 + tax rate).",
    },
    notes: [disclaimerNote],
  };
}

export function calculateSalesTax(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  return computeIndirectTax(
    fields,
    values,
    "Sales Tax",
    currency,
    "Sales tax varies by state, county, city, and product taxability. Verify nexus and local rates with your tax advisor or state revenue authority."
  );
}

export function calculateVat(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  return computeIndirectTax(
    fields,
    values,
    "VAT",
    currency,
    "Standard, reduced, and zero-rated VAT categories differ by country and buyer B2B/B2C status. Informational estimate only—not formal tax advice."
  );
}

export function calculateGst(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const result = computeIndirectTax(
    fields,
    values,
    "GST",
    currency,
    "GST rate slabs vary by HSN/SAC goods & service classification and jurisdiction (India 5%/12%/18%/28%, Australia 10%, Canada 5%). Informational estimate only—not tax advice."
  );
  if (result.valid && currency === "INR") {
    const rate = Number(values.taxRatePercent ?? 18);
    const netText = result.secondaryMetrics[1]?.value ?? "";
    result.notes.unshift(
      `For Indian intra-state GST invoices at ${rate}%, total GST (${netText}) splits equally into ${rate / 2}% CGST + ${rate / 2}% SGST.`
    );
  }
  return result;
}

export function calculateDiscount(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Final Discounted Price", false);

  const {
    originalPrice,
    firstDiscountPercent,
    secondDiscountPercent,
    unitCost,
    taxRatePercent,
  } = parsed.numbers;

  const afterFirst = originalPrice * (1 - firstDiscountPercent / 100);
  const discountedSubtotal = afterFirst * (1 - secondDiscountPercent / 100);
  const totalSaved = originalPrice - discountedSubtotal;
  const effectiveDiscountPercent =
    originalPrice > 0 ? (totalSaved / originalPrice) * 100 : 0;
  const taxAmount = discountedSubtotal * (taxRatePercent / 100);
  const finalTotalWithTax = discountedSubtotal + taxAmount;
  const postDiscountMargin =
    discountedSubtotal > 0 ? ((discountedSubtotal - unitCost) / discountedSubtotal) * 100 : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: taxRatePercent > 0 ? "Final Total (After Discount + Tax)" : "Final Sale Price",
    primaryValue: formatCurrency(roundTo(finalTotalWithTax), currency),
    primarySubtext: `You save ${formatCurrency(roundTo(totalSaved), currency)} (${formatPercent(effectiveDiscountPercent)} off)`,
    isEstimate: false,
    secondaryMetrics: [
      { label: "Total Savings", value: formatCurrency(roundTo(totalSaved), currency) },
      { label: "Combined Effective Discount", value: formatPercent(effectiveDiscountPercent) },
      { label: "Post-Discount Gross Margin", value: formatPercent(postDiscountMargin) },
    ],
    breakdown: [
      { label: "Original List Price", value: formatCurrency(originalPrice, currency), type: "neutral" },
      { label: `First Discount (-${firstDiscountPercent}%)`, value: `-${formatCurrency(originalPrice - afterFirst, currency)}`, type: "debit" },
      { label: `Extra Stacked Discount (-${secondDiscountPercent}%)`, value: `-${formatCurrency(afterFirst - discountedSubtotal, currency)}`, type: "debit" },
      { label: "Discounted Pre-Tax Subtotal", value: formatCurrency(roundTo(discountedSubtotal), currency), type: "neutral" },
      { label: `Sales Tax / VAT (+${taxRatePercent}%)`, value: formatCurrency(taxAmount, currency), type: "credit" },
      { label: "Final Payable Price", value: formatCurrency(roundTo(finalTotalWithTax), currency), type: "total" },
    ],
    notes: [
      "Stacked discounts compound sequentially (e.g., 20% off followed by 10% off equals a 28% combined discount, not 30%).",
    ],
  };
}

export function calculateRevenueForecast(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Projected Ending Monthly Revenue", true);

  const {
    startingMonthlyRevenue,
    monthlyGrowthRatePercent,
    monthlyChurnPercent,
    monthsToProject,
    grossMarginPercent,
  } = parsed.numbers;

  const months = Math.round(monthsToProject);
  const netMonthlyFactor =
    (1 + monthlyGrowthRatePercent / 100) * (1 - monthlyChurnPercent / 100);

  let currentRevenue = startingMonthlyRevenue;
  let cumulativeRevenue = 0;

  for (let m = 1; m <= months; m++) {
    if (m > 1) {
      currentRevenue = currentRevenue * netMonthlyFactor;
    }
    cumulativeRevenue += currentRevenue;
  }

  const cumulativeGrossProfit = cumulativeRevenue * (grossMarginPercent / 100);
  const endingArr = currentRevenue * 12;
  const netMonthlyRatePct = (netMonthlyFactor - 1) * 100;

  return {
    valid: true,
    errors: {},
    primaryLabel: `Projected Month ${months} Revenue`,
    primaryValue: formatCurrency(roundTo(currentRevenue), currency),
    primarySubtext: `Cumulative ${months}-month revenue: ${formatCurrency(roundTo(cumulativeRevenue), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Ending Annual Run Rate", value: formatCurrency(roundTo(endingArr), currency) },
      { label: "Cumulative Gross Profit", value: formatCurrency(roundTo(cumulativeGrossProfit), currency) },
      { label: "Net Monthly Compound Rate", value: formatPercent(netMonthlyRatePct) },
    ],
    breakdown: [
      { label: "Month 1 Starting Revenue", value: formatCurrency(startingMonthlyRevenue, currency), type: "neutral" },
      { label: `Gross Growth / Churn Factor`, value: `${monthlyGrowthRatePercent}% growth, ${monthlyChurnPercent}% churn`, type: "neutral" },
      { label: `Projected Month ${months} Revenue`, value: formatCurrency(roundTo(currentRevenue), currency), type: "credit" },
      { label: `Cumulative Revenue (${months} mo)`, value: formatCurrency(roundTo(cumulativeRevenue), currency), type: "credit" },
      { label: `Cumulative Gross Profit (${grossMarginPercent}% margin)`, value: formatCurrency(roundTo(cumulativeGrossProfit), currency), type: "total" },
    ],
    notes: [
      "Compounds monthly using Net Retention Growth Factor = (1 + growth) × (1 - churn). Real revenue growth often slows as market saturation rises.",
    ],
  };
}

export function calculateCustomerAcquisitionCost(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Customer Acquisition Cost (CAC)", true);

  const {
    marketingAndSalesSpend,
    newCustomersAcquired,
    averageMonthlyRevenuePerCustomer,
    grossMarginPercent,
    monthlyChurnPercent,
  } = parsed.numbers;

  const cac = marketingAndSalesSpend / newCustomersAcquired;
  const monthlyGrossProfitPerCustomer =
    averageMonthlyRevenuePerCustomer * (grossMarginPercent / 100);
  const ltv =
    monthlyChurnPercent > 0
      ? monthlyGrossProfitPerCustomer / (monthlyChurnPercent / 100)
      : Infinity;
  const ltvToCac = Number.isFinite(ltv) && cac > 0 ? ltv / cac : Infinity;
  const paybackMonths =
    monthlyGrossProfitPerCustomer > 0 ? cac / monthlyGrossProfitPerCustomer : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Customer Acquisition Cost (CAC)",
    primaryValue: formatCurrency(roundTo(cac), currency),
    primarySubtext: Number.isFinite(ltvToCac)
      ? `LTV:CAC Ratio = ${ltvToCac.toFixed(2)} : 1`
      : "Enter churn > 0% and CAC > 0 for LTV:CAC ratio",
    isEstimate: true,
    secondaryMetrics: [
      { label: "Estimated Customer LTV", value: Number.isFinite(ltv) ? formatCurrency(roundTo(ltv), currency) : "∞ (0% churn)" },
      { label: "LTV : CAC Ratio", value: Number.isFinite(ltvToCac) ? `${ltvToCac.toFixed(2)}×` : "N/A" },
      { label: "CAC Payback Period", value: Number.isFinite(paybackMonths) ? `${paybackMonths.toFixed(1)} mos` : "N/A" },
    ],
    breakdown: [
      { label: "Total Sales & Marketing Spend", value: formatCurrency(marketingAndSalesSpend, currency), type: "debit" },
      { label: "New Customers Acquired", value: formatNumber(newCustomersAcquired), type: "neutral" },
      { label: "Monthly Gross Profit / Customer", value: formatCurrency(roundTo(monthlyGrossProfitPerCustomer), currency), type: "credit" },
      { label: "Estimated Gross-Margin LTV", value: Number.isFinite(ltv) ? formatCurrency(roundTo(ltv), currency) : "Enter churn > 0%", type: "credit" },
      { label: "Customer Acquisition Cost (CAC)", value: formatCurrency(roundTo(cac), currency), type: "total" },
    ],
    notes: [
      "A common SaaS/e-commerce benchmark targets LTV:CAC >= 3:1 and CAC payback under 12 months, using gross-margin LTV rather than top-line revenue LTV.",
    ],
  };
}

export function calculateRecurringRevenue(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Ending Monthly Recurring Revenue (MRR)", false);

  const {
    startingMrr,
    newMrr,
    expansionMrr,
    contractionMrr,
    churnedMrr,
  } = parsed.numbers;

  const endingMrr = Math.max(
    0,
    startingMrr + newMrr + expansionMrr - contractionMrr - churnedMrr
  );
  const netNewMrr = endingMrr - startingMrr;
  const endingArr = endingMrr * 12;

  const retainedCohortMrr = startingMrr + expansionMrr - contractionMrr - churnedMrr;
  const nrrPercent = startingMrr > 0 ? (retainedCohortMrr / startingMrr) * 100 : 0;
  const grrPercent =
    startingMrr > 0
      ? (Math.max(0, startingMrr - contractionMrr - churnedMrr) / startingMrr) * 100
      : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Ending MRR",
    primaryValue: formatCurrency(roundTo(endingMrr), currency),
    primarySubtext: `ARR: ${formatCurrency(roundTo(endingArr), currency)} | Net New MRR: ${netNewMrr >= 0 ? "+" : ""}${formatCurrency(roundTo(netNewMrr), currency)}`,
    isEstimate: false,
    secondaryMetrics: [
      { label: "Annual Recurring Revenue (ARR)", value: formatCurrency(roundTo(endingArr), currency) },
      { label: "Net Revenue Retention (NRR)", value: formatPercent(nrrPercent) },
      { label: "Gross Revenue Retention (GRR)", value: formatPercent(grrPercent) },
    ],
    breakdown: [
      { label: "Starting MRR", value: formatCurrency(startingMrr, currency), type: "neutral" },
      { label: "+ New Business MRR", value: `+${formatCurrency(newMrr, currency)}`, type: "credit" },
      { label: "+ Expansion / Upgrade MRR", value: `+${formatCurrency(expansionMrr, currency)}`, type: "credit" },
      { label: "- Contraction / Downgrade MRR", value: `-${formatCurrency(contractionMrr, currency)}`, type: "debit" },
      { label: "- Churned / Canceled MRR", value: `-${formatCurrency(churnedMrr, currency)}`, type: "debit" },
      { label: "Ending MRR", value: formatCurrency(roundTo(endingMrr), currency), type: "total" },
    ],
    notes: [
      "NRR above 100% indicates expansion revenue from existing customers outpaces downgrades and churn.",
    ],
  };
}
