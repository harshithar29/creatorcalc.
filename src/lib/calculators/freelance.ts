import { formatCurrency, formatNumber, formatPercent } from "@/lib/currencies";
import type {
  CalculationResult,
  CalculatorField,
  CalculatorValues,
  CurrencyCode,
} from "@/lib/types";
import { roundTo, validateFields } from "@/lib/validation";
import { invalidCalculation, solveGrossUpAmount } from "./helpers";

export function calculateStripe(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Payout Received");

  const {
    chargeAmount,
    feePercent,
    fixedFee,
    internationalSurchargePercent,
    fxConversionPercent,
  } = parsed.numbers;
  const isInternational = parsed.booleans.isInternational;
  const needsFxConversion = parsed.booleans.needsFxConversion;

  const effectivePercent =
    feePercent +
    (isInternational ? internationalSurchargePercent : 0) +
    (needsFxConversion ? fxConversionPercent : 0);

  const percentageFee = chargeAmount * (effectivePercent / 100);
  const appliedFixedFee = chargeAmount > 0 ? fixedFee : 0;
  const totalFee = percentageFee + appliedFixedFee;
  const netReceived = chargeAmount - totalFee;
  const effectiveRate = chargeAmount > 0 ? (totalFee / chargeAmount) * 100 : 0;

  const reverse = solveGrossUpAmount(chargeAmount, effectivePercent, fixedFee);

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Amount You Receive",
    primaryValue: formatCurrency(roundTo(netReceived), currency),
    primarySubtext: `Total Stripe fee: ${formatCurrency(roundTo(totalFee), currency)} (${formatPercent(effectiveRate)})`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Effective Fee Rate", value: formatPercent(effectiveRate) },
      { label: "Total Percentage Rate", value: formatPercent(effectivePercent) },
      { label: "Fixed Per-Transaction Fee", value: formatCurrency(appliedFixedFee, currency) },
    ],
    breakdown: [
      { label: "Gross Charge Amount", value: formatCurrency(chargeAmount, currency), type: "credit" },
      { label: `Base Card Processing (${feePercent}%)`, value: `-${formatCurrency(chargeAmount * (feePercent / 100), currency)}`, type: "debit" },
      { label: `International Card Surcharge (${isInternational ? `${internationalSurchargePercent}%` : "0%"})`, value: `-${formatCurrency(isInternational ? chargeAmount * (internationalSurchargePercent / 100) : 0, currency)}`, type: "debit" },
      { label: `Currency Conversion Fee (${needsFxConversion ? `${fxConversionPercent}%` : "0%"})`, value: `-${formatCurrency(needsFxConversion ? chargeAmount * (fxConversionPercent / 100) : 0, currency)}`, type: "debit" },
      { label: "Fixed Transaction Fee", value: `-${formatCurrency(appliedFixedFee, currency)}`, type: "debit" },
      { label: "Net Settlement", value: formatCurrency(roundTo(netReceived), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Charge This to Net ${formatCurrency(chargeAmount, currency)}`,
      value: reverse.possible ? formatCurrency(roundTo(reverse.grossAmount), currency) : "Not achievable",
      description: "Invoice or checkout gross-up required so your net payout equals the full target amount.",
    },
    notes: [
      `Rates default to Stripe's standard published domestic card pricing for ${currency} and remain fully editable for custom or corporate cards.`,
    ],
  };
}

export function calculatePayPal(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net PayPal Payout");

  const {
    amount,
    ratePercent,
    fixedFee,
    internationalPercent,
    fxSpreadPercent,
  } = parsed.numbers;
  const isInternational = parsed.booleans.isInternational;
  const includesConversion = parsed.booleans.includesConversion;

  const effectivePercent =
    ratePercent +
    (isInternational ? internationalPercent : 0) +
    (includesConversion ? fxSpreadPercent : 0);

  const appliedFixed = amount > 0 ? fixedFee : 0;
  const totalFee = amount * (effectivePercent / 100) + appliedFixed;
  const netReceived = amount - totalFee;
  const reverse = solveGrossUpAmount(amount, effectivePercent, fixedFee);

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Amount Received",
    primaryValue: formatCurrency(roundTo(netReceived), currency),
    primarySubtext: `Total PayPal cost: ${formatCurrency(roundTo(totalFee), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Effective Fee Rate", value: formatPercent(amount > 0 ? (totalFee / amount) * 100 : 0) },
      { label: "Combined Variable Rate", value: formatPercent(effectivePercent) },
      { label: "Fixed Fee", value: formatCurrency(appliedFixed, currency) },
    ],
    breakdown: [
      { label: "Gross Payment Amount", value: formatCurrency(amount, currency), type: "credit" },
      { label: `Merchant Processing (${ratePercent}%)`, value: `-${formatCurrency(amount * (ratePercent / 100), currency)}`, type: "debit" },
      { label: `Cross-Border Fee (${isInternational ? `${internationalPercent}%` : "0%"})`, value: `-${formatCurrency(isInternational ? amount * (internationalPercent / 100) : 0, currency)}`, type: "debit" },
      { label: `Currency Conversion Spread (${includesConversion ? `${fxSpreadPercent}%` : "0%"})`, value: `-${formatCurrency(includesConversion ? amount * (fxSpreadPercent / 100) : 0, currency)}`, type: "debit" },
      { label: "Fixed Transaction Fee", value: `-${formatCurrency(appliedFixed, currency)}`, type: "debit" },
      { label: "Net PayPal Payout", value: formatCurrency(roundTo(netReceived), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Request This to Receive ${formatCurrency(amount, currency)}`,
      value: reverse.possible ? formatCurrency(roundTo(reverse.grossAmount), currency) : "Not achievable",
      description: "Invoice amount to send if your client covers PayPal processing and FX spread fees.",
    },
    notes: [
      "PayPal commercial rates vary by checkout type (PayPal Checkout, standard card, QR, invoicing) and merchant region.",
    ],
  };
}

export function calculateWise(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Recipient Receives (Converted)");

  const {
    sendAmount,
    midMarketRate,
    wiseFeePercent,
    wiseFixedFee,
    bankFxMarkupPercent,
  } = parsed.numbers;
  const recipientCurrency = (parsed.strings.recipientCurrency || "INR") as CurrencyCode;

  const rawFee = sendAmount > 0 ? sendAmount * (wiseFeePercent / 100) + wiseFixedFee : 0;
  const totalFee = Math.min(sendAmount, rawFee);
  const amountConverted = Math.max(0, sendAmount - totalFee);
  const recipientReceives = amountConverted * midMarketRate;

  const bankEffectiveRate = midMarketRate * (1 - bankFxMarkupPercent / 100);
  const bankRecipientReceives = sendAmount * bankEffectiveRate;
  const savingsVsBank = recipientReceives - bankRecipientReceives;

  return {
    valid: true,
    errors: {},
    primaryLabel: `Recipient Receives (${recipientCurrency})`,
    primaryValue: formatCurrency(roundTo(recipientReceives), recipientCurrency),
    primarySubtext: `Wise total fee: ${formatCurrency(roundTo(totalFee), currency)} (${formatPercent(sendAmount > 0 ? (totalFee / sendAmount) * 100 : 0)})`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Amount Converted After Fee", value: formatCurrency(roundTo(amountConverted), currency) },
      { label: "Mid-Market FX Rate (Editable)", value: `1 ${currency} = ${midMarketRate} ${recipientCurrency}` },
      { label: `Savings vs ${bankFxMarkupPercent}% Bank Markup`, value: formatCurrency(roundTo(savingsVsBank), recipientCurrency) },
    ],
    breakdown: [
      { label: `Amount You Send (${currency})`, value: formatCurrency(sendAmount, currency), type: "credit" },
      { label: `Wise Variable Fee (${wiseFeePercent}%)`, value: `-${formatCurrency(sendAmount * (wiseFeePercent / 100), currency)}`, type: "debit" },
      { label: "Wise Fixed Corridor Fee", value: `-${formatCurrency(sendAmount > 0 ? Math.min(wiseFixedFee, sendAmount) : 0, currency)}`, type: "debit" },
      { label: `Net Amount Converted (${currency})`, value: formatCurrency(amountConverted, currency), type: "neutral" },
      { label: `Recipient Receives at Mid-Market (${recipientCurrency})`, value: formatCurrency(roundTo(recipientReceives), recipientCurrency), type: "total" },
    ],
    notes: [
      "Exchange rate is user-entered (not fetched from a live FX feed) so Wise fees and FX spread stay cleanly separated.",
    ],
  };
}

export function calculatePayoneer(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Bank Deposit");

  const {
    payoutAmount,
    receivingFeePercent,
    withdrawalConversionFeePercent,
    fixedWithdrawalFee,
    midMarketRate,
  } = parsed.numbers;
  const destinationCurrency = (parsed.strings.destinationCurrency || "INR") as CurrencyCode;

  const receivingFee = payoutAmount * (receivingFeePercent / 100);
  const payoneerBalance = Math.max(0, payoutAmount - receivingFee);
  const appliedFixed = payoneerBalance > 0 ? Math.min(payoneerBalance, fixedWithdrawalFee) : 0;
  const afterFixed = Math.max(0, payoneerBalance - appliedFixed);
  const conversionFee = afterFixed * (withdrawalConversionFeePercent / 100);
  const netSourceEquivalent = afterFixed - conversionFee;
  const finalBankDeposit = netSourceEquivalent * midMarketRate;
  const totalFeeEquivalent = payoutAmount - netSourceEquivalent;

  return {
    valid: true,
    errors: {},
    primaryLabel: `Estimated Bank Deposit (${destinationCurrency})`,
    primaryValue: formatCurrency(roundTo(finalBankDeposit), destinationCurrency),
    primarySubtext: `Total Payoneer fees: ${formatCurrency(roundTo(totalFeeEquivalent), currency)} (${formatPercent(payoutAmount > 0 ? (totalFeeEquivalent / payoutAmount) * 100 : 0)})`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Net Source Equivalent", value: formatCurrency(roundTo(netSourceEquivalent), currency) },
      { label: "Receiving Fee", value: formatCurrency(roundTo(receivingFee), currency) },
      { label: "FX + Withdrawal Deduction", value: formatCurrency(roundTo(conversionFee + appliedFixed), currency) },
    ],
    breakdown: [
      { label: `Gross Client / Marketplace Payout (${currency})`, value: formatCurrency(payoutAmount, currency), type: "credit" },
      { label: `Receiving Fee (${receivingFeePercent}%)`, value: `-${formatCurrency(receivingFee, currency)}`, type: "debit" },
      { label: "Payoneer Available Balance", value: formatCurrency(payoneerBalance, currency), type: "neutral" },
      { label: "Fixed Withdrawal Fee", value: `-${formatCurrency(appliedFixed, currency)}`, type: "debit" },
      { label: `Withdrawal FX Markup (${withdrawalConversionFeePercent}%)`, value: `-${formatCurrency(conversionFee, currency)}`, type: "debit" },
      { label: `Final Local Bank Deposit (${destinationCurrency})`, value: formatCurrency(roundTo(finalBankDeposit), destinationCurrency), type: "total" },
    ],
    notes: [
      "Mass payouts from marketplaces are often $0 receiving fee, while direct credit card/ACH requests may incur 1%–3% plus up to 2% FX withdrawal markup.",
    ],
  };
}

export function calculateUpwork(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Freelancer Earnings");

  const {
    contractAmount,
    serviceFeePercent,
    connectsUsed,
    connectCost,
    withdrawalFee,
  } = parsed.numbers;

  const serviceFee = contractAmount * (serviceFeePercent / 100);
  const connectsTotal = connectsUsed * connectCost;
  const totalDeductions = serviceFee + connectsTotal + (contractAmount > 0 ? withdrawalFee : 0);
  const netEarnings = contractAmount - totalDeductions;

  const grossUp = solveGrossUpAmount(
    contractAmount + connectsTotal + withdrawalFee,
    serviceFeePercent,
    0
  );

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Freelancer Payout",
    primaryValue: formatCurrency(roundTo(netEarnings), currency),
    primarySubtext: `Total Upwork deductions: ${formatCurrency(roundTo(totalDeductions), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Keep Rate", value: formatPercent(contractAmount > 0 ? (netEarnings / contractAmount) * 100 : 0) },
      { label: "Service Fee Deducted", value: formatCurrency(roundTo(serviceFee), currency) },
      { label: "Connects Cost", value: formatCurrency(roundTo(connectsTotal), currency) },
    ],
    breakdown: [
      { label: "Gross Contract Amount", value: formatCurrency(contractAmount, currency), type: "credit" },
      { label: `Upwork Freelancer Service Fee (${serviceFeePercent}%)`, value: `-${formatCurrency(serviceFee, currency)}`, type: "debit" },
      { label: `Connects Cost (${formatNumber(connectsUsed)} × ${formatCurrency(connectCost, currency)})`, value: `-${formatCurrency(connectsTotal, currency)}`, type: "debit" },
      { label: "Withdrawal / Transfer Fee", value: `-${formatCurrency(contractAmount > 0 ? withdrawalFee : 0, currency)}`, type: "debit" },
      { label: "Net Take-Home Payout", value: formatCurrency(roundTo(netEarnings), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Bid This Amount to Net ${formatCurrency(contractAmount, currency)}`,
      value: grossUp.possible ? formatCurrency(roundTo(grossUp.grossAmount), currency) : "Not achievable",
      description: "Proposal amount needed to absorb the Upwork service fee, Connects, and withdrawal cost.",
    },
    notes: [
      "Upwork uses a variable 0%–15% Freelancer Service Fee shown before you submit a proposal; adjust Service Fee % to match your contract.",
    ],
  };
}

export function calculateFiverr(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Fiverr Payout", false);

  const {
    orderPrice,
    tipAmount,
    commissionPercent,
    promotedGigAdCost,
    withdrawalFee,
  } = parsed.numbers;

  const grossAmount = orderPrice + tipAmount;
  const fiverrCommission = grossAmount * (commissionPercent / 100);
  const netPayout =
    grossAmount - fiverrCommission - promotedGigAdCost - (grossAmount > 0 ? withdrawalFee : 0);

  const reverse = solveGrossUpAmount(
    orderPrice + promotedGigAdCost + withdrawalFee,
    commissionPercent,
    0
  );

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Seller Earnings",
    primaryValue: formatCurrency(roundTo(netPayout), currency),
    primarySubtext: `Fiverr ${commissionPercent}% commission: ${formatCurrency(roundTo(fiverrCommission), currency)}`,
    isEstimate: false,
    secondaryMetrics: [
      { label: "Gross Order + Tip", value: formatCurrency(roundTo(grossAmount), currency) },
      { label: "Take-Home Share", value: formatPercent(grossAmount > 0 ? (netPayout / grossAmount) * 100 : 0) },
      { label: "Fiverr Fee", value: formatCurrency(roundTo(fiverrCommission), currency) },
    ],
    breakdown: [
      { label: "Order Price", value: formatCurrency(orderPrice, currency), type: "credit" },
      { label: "Buyer Tip (also subject to 20% fee)", value: formatCurrency(tipAmount, currency), type: "credit" },
      { label: `Fiverr Seller Commission (${commissionPercent}%)`, value: `-${formatCurrency(fiverrCommission, currency)}`, type: "debit" },
      { label: "Promoted Gigs Ad Spend", value: `-${formatCurrency(promotedGigAdCost, currency)}`, type: "debit" },
      { label: "Payout Withdrawal Fee", value: `-${formatCurrency(grossAmount > 0 ? withdrawalFee : 0, currency)}`, type: "debit" },
      { label: "Net Fiverr Payout", value: formatCurrency(roundTo(netPayout), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Set Gig Price to Net ${formatCurrency(orderPrice, currency)}`,
      value: reverse.possible ? formatCurrency(roundTo(reverse.grossAmount), currency) : "Not achievable",
      description: "Gig price required (assuming zero tips) to keep your target net payout after the 20% commission.",
    },
    notes: [
      "Fiverr deducts 20% from orders, gig extras, custom offers, and tips; cleared funds typically release after a 14-day (or 7-day Top Rated) window.",
    ],
  };
}

export function calculateFreelanceHourlyRate(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Recommended Hourly Rate", true);

  const {
    targetAnnualNetIncome,
    annualBusinessExpenses,
    estimatedTaxPercent,
    billableHoursPerWeek,
    workingWeeksPerYear,
  } = parsed.numbers;

  if (estimatedTaxPercent >= 100) {
    return invalidCalculation(
      { estimatedTaxPercent: "Estimated tax rate must be below 100%." },
      "Recommended Hourly Rate"
    );
  }

  const totalBillableHours = billableHoursPerWeek * workingWeeksPerYear;
  const requiredPreTaxNet = targetAnnualNetIncome / (1 - estimatedTaxPercent / 100);
  const requiredGrossRevenue = requiredPreTaxNet + annualBusinessExpenses;
  const hourlyRate = requiredGrossRevenue / totalBillableHours;
  const dailyRate8h = hourlyRate * 8;
  const monthlyRevenueTarget = requiredGrossRevenue / 12;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Minimum Billable Hourly Rate",
    primaryValue: `${formatCurrency(roundTo(hourlyRate), currency)} / hr`,
    primarySubtext: `Required annual gross billing: ${formatCurrency(roundTo(requiredGrossRevenue), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Day Rate (8h equiv.)", value: formatCurrency(roundTo(dailyRate8h), currency) },
      { label: "Monthly Billing Target", value: formatCurrency(roundTo(monthlyRevenueTarget), currency) },
      { label: "Annual Billable Hours", value: `${formatNumber(totalBillableHours)} hrs` },
    ],
    breakdown: [
      { label: "Target Annual Take-Home Income", value: formatCurrency(targetAnnualNetIncome, currency), type: "credit" },
      { label: `Estimated Tax Reserve (${estimatedTaxPercent}%)`, value: formatCurrency(requiredPreTaxNet - targetAnnualNetIncome, currency), type: "neutral" },
      { label: "Annual Business Overhead & Tools", value: formatCurrency(annualBusinessExpenses, currency), type: "neutral" },
      { label: "Total Annual Gross Revenue Required", value: formatCurrency(roundTo(requiredGrossRevenue), currency), type: "neutral" },
      { label: `Billable Hours (${billableHoursPerWeek} hrs × ${workingWeeksPerYear} wks)`, value: `${formatNumber(totalBillableHours)} hrs`, type: "neutral" },
      { label: "Recommended Minimum Hourly Rate", value: `${formatCurrency(roundTo(hourlyRate), currency)} / hr`, type: "total" },
    ],
    notes: [
      "Most full-time solo freelancers average 20–28 billable hours per week because sales, admin, and invoicing are non-billable. Tax rate is a planning assumption, not tax advice.",
    ],
  };
}

export function calculateReversePaymentFee(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Amount to Charge", false);

  const { desiredNetAmount, feePercent, fixedFee, additionalSurchargePercent } =
    parsed.numbers;
  const totalPct = feePercent + additionalSurchargePercent;

  const grossSolve = solveGrossUpAmount(desiredNetAmount, totalPct, fixedFee);
  if (!grossSolve.possible) {
    return invalidCalculation(
      { feePercent: "Combined percentage fees must be less than 100%." },
      "Amount to Charge",
      false
    );
  }

  const amountToCharge = grossSolve.grossAmount;
  const totalFeeDeducted = amountToCharge - desiredNetAmount;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Gross Amount to Charge / Invoice",
    primaryValue: formatCurrency(roundTo(amountToCharge), currency),
    primarySubtext: `Covers ${formatCurrency(roundTo(totalFeeDeducted), currency)} in fees so you keep ${formatCurrency(desiredNetAmount, currency)}`,
    isEstimate: false,
    secondaryMetrics: [
      { label: "Desired Net Payout", value: formatCurrency(roundTo(desiredNetAmount), currency) },
      { label: "Processor Fee Covered", value: formatCurrency(roundTo(totalFeeDeducted), currency) },
      { label: "Markup Over Net", value: formatPercent(desiredNetAmount > 0 ? (totalFeeDeducted / desiredNetAmount) * 100 : 0) },
    ],
    breakdown: [
      { label: "Target Net Amount", value: formatCurrency(desiredNetAmount, currency), type: "credit" },
      { label: `Percentage Fee (${totalPct}% of gross)`, value: formatCurrency(amountToCharge * (totalPct / 100), currency), type: "neutral" },
      { label: "Fixed Per-Transaction Fee", value: formatCurrency(desiredNetAmount > 0 ? fixedFee : 0, currency), type: "neutral" },
      { label: "Exact Invoice / Gross Charge", value: formatCurrency(roundTo(amountToCharge), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Forward Check (Charge - Fees)",
      value: formatCurrency(roundTo(amountToCharge - (amountToCharge > 0 ? amountToCharge * (totalPct / 100) + fixedFee : 0)), currency),
      description: "Confirms the exact net payout after standard processing fees are deducted.",
    },
    notes: [
      "Formula: Gross = (Desired Net + Fixed Fee) / (1 - Percentage Rate). Always confirm whether passing surcharges to cardholders is permitted in your jurisdiction.",
    ],
  };
}

export function calculateInternationalTransfer(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Savings with Provider A");

  const {
    sendAmount,
    midMarketRate,
    providerAFixedFee,
    providerAFxMarkupPercent,
    providerBFixedFee,
    providerBFxMarkupPercent,
  } = parsed.numbers;
  const targetCurrency = (parsed.strings.targetCurrency || "INR") as CurrencyCode;

  const netSendA = Math.max(0, sendAmount - (sendAmount > 0 ? providerAFixedFee : 0));
  const rateA = midMarketRate * (1 - providerAFxMarkupPercent / 100);
  const receivedA = netSendA * rateA;

  const netSendB = Math.max(0, sendAmount - (sendAmount > 0 ? providerBFixedFee : 0));
  const rateB = midMarketRate * (1 - providerBFxMarkupPercent / 100);
  const receivedB = netSendB * rateB;

  const differenceTarget = receivedA - receivedB;
  const hiddenFxCostB = sendAmount * midMarketRate - netSendB * rateB;
  const hiddenFxCostA = sendAmount * midMarketRate - netSendA * rateA;

  return {
    valid: true,
    errors: {},
    primaryLabel: `Difference in Payout (${targetCurrency})`,
    primaryValue: `${differenceTarget >= 0 ? "+" : ""}${formatCurrency(roundTo(differenceTarget), targetCurrency)}`,
    primarySubtext:
      differenceTarget >= 0
        ? "Provider A delivers more to recipient"
        : "Provider B delivers more to recipient",
    isEstimate: true,
    secondaryMetrics: [
      { label: "Provider A Payout", value: formatCurrency(roundTo(receivedA), targetCurrency) },
      { label: "Provider B Payout", value: formatCurrency(roundTo(receivedB), targetCurrency) },
      { label: "Mid-Market Zero-Fee Value", value: formatCurrency(roundTo(sendAmount * midMarketRate), targetCurrency) },
    ],
    breakdown: [
      { label: `Amount Sent (${currency})`, value: formatCurrency(sendAmount, currency), type: "credit" },
      { label: `Provider A Effective Rate`, value: `${rateA.toFixed(4)} ${targetCurrency}/${currency}`, type: "neutral" },
      { label: "Provider A Total Cost (Fee + FX Spread)", value: `-${formatCurrency(roundTo(hiddenFxCostA), targetCurrency)}`, type: "debit" },
      { label: `Provider B Effective Rate`, value: `${rateB.toFixed(4)} ${targetCurrency}/${currency}`, type: "neutral" },
      { label: "Provider B Total Cost (Fee + FX Spread)", value: `-${formatCurrency(roundTo(hiddenFxCostB), targetCurrency)}`, type: "debit" },
      { label: "Net Advantage (Provider A vs B)", value: formatCurrency(roundTo(differenceTarget), targetCurrency), type: "total" },
    ],
    notes: [
      "Hidden FX exchange-rate markups (3%–5% at traditional banks) often dwarf visible wire fees. Enter quotes from both providers using the same mid-market rate.",
    ],
  };
}

export function calculateFreelanceTaxBuffer(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Tax Reserve", true);

  const {
    monthlyGrossIncome,
    monthlyDeductibleExpenses,
    incomeTaxRatePercent,
    selfEmploymentTaxPercent,
    safetyBufferPercent,
  } = parsed.numbers;

  const netProfit = Math.max(0, monthlyGrossIncome - monthlyDeductibleExpenses);
  const combinedTaxRate = incomeTaxRatePercent + selfEmploymentTaxPercent;
  const baseTaxReserve = netProfit * (combinedTaxRate / 100);
  const safetyBuffer = netProfit * (safetyBufferPercent / 100);
  const totalMonthlySetAside = Math.min(netProfit, baseTaxReserve + safetyBuffer);
  const safeSpendableIncome = netProfit - totalMonthlySetAside;
  const quarterlyEstimate = totalMonthlySetAside * 3;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Recommended Monthly Set-Aside",
    primaryValue: formatCurrency(roundTo(totalMonthlySetAside), currency),
    primarySubtext: `Quarterly reserve (3 months): ${formatCurrency(roundTo(quarterlyEstimate), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Monthly Taxable Profit", value: formatCurrency(roundTo(netProfit), currency) },
      { label: "Safe Monthly Take-Home", value: formatCurrency(roundTo(safeSpendableIncome), currency) },
      { label: "Effective Reserve % of Profit", value: formatPercent(netProfit > 0 ? (totalMonthlySetAside / netProfit) * 100 : 0) },
    ],
    breakdown: [
      { label: "Monthly Gross Freelance Revenue", value: formatCurrency(monthlyGrossIncome, currency), type: "credit" },
      { label: "Deductible Business Expenses", value: `-${formatCurrency(monthlyDeductibleExpenses, currency)}`, type: "debit" },
      { label: "Estimated Taxable Net Profit", value: formatCurrency(netProfit, currency), type: "neutral" },
      { label: `Income Tax Reserve (${incomeTaxRatePercent}%)`, value: `-${formatCurrency(netProfit * (incomeTaxRatePercent / 100), currency)}`, type: "debit" },
      { label: `Self-Employment / Social Tax (${selfEmploymentTaxPercent}%)`, value: `-${formatCurrency(netProfit * (selfEmploymentTaxPercent / 100), currency)}`, type: "debit" },
      { label: `Extra Safety Buffer (${safetyBufferPercent}%)`, value: `-${formatCurrency(safetyBuffer, currency)}`, type: "debit" },
      { label: "Safe Spendable Net Income", value: formatCurrency(roundTo(safeSpendableIncome), currency), type: "total" },
    ],
    notes: [
      "Informational budgeting estimate only—not tax, legal, or accounting advice. Progressive brackets, deductions, and local filings vary by jurisdiction.",
    ],
  };
}
