import { formatCurrency, formatPercent } from "@/lib/currencies";
import type { CalculationResult, CurrencyCode } from "@/lib/types";

export function invalidCalculation(
  errors: Record<string, string>,
  primaryLabel = "Result",
  isEstimate = true
): CalculationResult {
  return {
    valid: false,
    errors,
    primaryLabel,
    primaryValue: "—",
    isEstimate,
    secondaryMetrics: [],
    breakdown: [],
    notes: ["Resolve the highlighted input error(s) to view updated calculations."],
  };
}

/**
 * Computes the gross amount to charge so that after subtracting `fixedFee`
 * and `percentRate`% of the gross amount, `targetNet` remains.
 */
export function solveGrossUpAmount(
  targetNet: number,
  percentRate: number,
  fixedFee: number
): { possible: boolean; grossAmount: number } {
  const rate = percentRate / 100;
  if (rate >= 1 || rate < 0) {
    return { possible: false, grossAmount: 0 };
  }
  if (targetNet <= 0 && fixedFee === 0) {
    return { possible: true, grossAmount: 0 };
  }
  const gross = (targetNet + fixedFee) / (1 - rate);
  return { possible: Number.isFinite(gross), grossAmount: gross };
}

export function buildProfitSummaryMetrics(
  netProfit: number,
  grossRevenue: number,
  totalCosts: number,
  currency: CurrencyCode
) {
  const marginPct = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;
  const roiPct = totalCosts > 0 ? (netProfit / totalCosts) * 100 : 0;
  return [
    {
      label: "Gross Revenue",
      value: formatCurrency(grossRevenue, currency),
    },
    {
      label: "Net Profit Margin",
      value: formatPercent(marginPct),
      sublabel: "Net profit / gross revenue",
    },
    {
      label: "Return on Cost",
      value: formatPercent(roiPct),
      sublabel: "Net profit / total costs",
    },
  ];
}
