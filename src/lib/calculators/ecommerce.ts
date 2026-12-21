import {
  POSHMARK_US_SCHEDULE,
  REDBUBBLE_TIERS,
} from "@/data/pricing-config";
import { formatCurrency, formatNumber, formatPercent } from "@/lib/currencies";
import type {
  CalculationResult,
  CalculatorField,
  CalculatorValues,
  CurrencyCode,
} from "@/lib/types";
import { roundTo, validateFields } from "@/lib/validation";
import {
  buildProfitSummaryMetrics,
  invalidCalculation,
  solveGrossUpAmount,
} from "./helpers";

export function calculateEtsy(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit");

  const {
    salePrice,
    shippingCharged,
    itemCost,
    shippingCost,
    listingFee,
    transactionFeePercent,
    paymentPercent,
    paymentFixed,
  } = parsed.numbers;
  const offsiteAdsPercent = Number(parsed.strings.offsiteAdsTier ?? "0");

  const grossBuyerPayment = salePrice + shippingCharged;
  const transactionFee = grossBuyerPayment * (transactionFeePercent / 100);
  const paymentProcessingFee =
    grossBuyerPayment > 0
      ? grossBuyerPayment * (paymentPercent / 100) + paymentFixed
      : 0;
  const offsiteAdsFee = grossBuyerPayment * (offsiteAdsPercent / 100);
  const totalEtsyFees =
    (grossBuyerPayment > 0 ? listingFee : 0) +
    transactionFee +
    paymentProcessingFee +
    offsiteAdsFee;

  const totalCosts = totalEtsyFees + itemCost + shippingCost;
  const netProfit = grossBuyerPayment - totalCosts;

  const pctSum = transactionFeePercent + paymentPercent + offsiteAdsPercent;
  const fixedSum = listingFee + paymentFixed + itemCost + shippingCost - shippingCharged;
  const breakEvenSolve = solveGrossUpAmount(Math.max(0, fixedSum), pctSum, 0);
  const breakEvenItemPrice =
    breakEvenSolve.possible && grossBuyerPayment >= 0
      ? Math.max(
          0,
          (listingFee + paymentFixed + itemCost + shippingCost) / (1 - pctSum / 100) -
            shippingCharged
        )
      : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Profit",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Total Etsy fees: ${formatCurrency(roundTo(totalEtsyFees), currency)}`,
    isEstimate: true,
    secondaryMetrics: buildProfitSummaryMetrics(
      roundTo(netProfit),
      roundTo(grossBuyerPayment),
      roundTo(totalCosts),
      currency
    ),
    breakdown: [
      { label: "Item Sale Price", value: formatCurrency(salePrice, currency), type: "credit" },
      { label: "Shipping Charged to Buyer", value: formatCurrency(shippingCharged, currency), type: "credit" },
      { label: "Etsy Listing Fee", value: `-${formatCurrency(grossBuyerPayment > 0 ? listingFee : 0, currency)}`, type: "debit" },
      { label: `Transaction Fee (${transactionFeePercent}%)`, value: `-${formatCurrency(transactionFee, currency)}`, type: "debit" },
      { label: `Payment Processing (${paymentPercent}% + ${formatCurrency(paymentFixed, currency)})`, value: `-${formatCurrency(paymentProcessingFee, currency)}`, type: "debit" },
      { label: `Offsite Ads Fee (${offsiteAdsPercent}%)`, value: `-${formatCurrency(offsiteAdsFee, currency)}`, type: "debit" },
      { label: "Product Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Actual Shipping & Packaging", value: `-${formatCurrency(shippingCost, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Item Sale Price",
      value: pctSum < 100 ? formatCurrency(roundTo(breakEvenItemPrice), currency) : "Not achievable (fees >= 100%)",
      description: "Minimum item price needed (keeping shipping charged constant) so net profit equals zero.",
    },
    notes: [
      "Etsy applies transaction and payment processing percentages to the combined item price + buyer-paid shipping (and sales tax where applicable for payment processing).",
    ],
  };
}

export function calculateEbay(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit");

  const {
    salePrice,
    shippingCharged,
    buyerSalesTax,
    finalValueFeePercent,
    perOrderFee,
    promotedAdPercent,
    itemCost,
    shippingCost,
  } = parsed.numbers;

  const sellerRevenue = salePrice + shippingCharged;
  const feeCalculationBase = sellerRevenue + buyerSalesTax;
  const finalValueFee =
    sellerRevenue > 0
      ? feeCalculationBase * (finalValueFeePercent / 100) + perOrderFee
      : 0;
  const promotedListingFee = feeCalculationBase * (promotedAdPercent / 100);
  const totalEbayFees = finalValueFee + promotedListingFee;
  const totalCosts = totalEbayFees + itemCost + shippingCost;
  const netProfit = sellerRevenue - totalCosts;

  const pctTotal = finalValueFeePercent + promotedAdPercent;
  const fixedCosts = perOrderFee + itemCost + shippingCost + buyerSalesTax * (pctTotal / 100);
  const breakEvenItem =
    pctTotal < 100
      ? Math.max(0, fixedCosts / (1 - pctTotal / 100) - shippingCharged)
      : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Profit",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Total eBay fees: ${formatCurrency(roundTo(totalEbayFees), currency)}`,
    isEstimate: true,
    secondaryMetrics: buildProfitSummaryMetrics(
      roundTo(netProfit),
      roundTo(sellerRevenue),
      roundTo(totalCosts),
      currency
    ),
    breakdown: [
      { label: "Seller Revenue (Item + Shipping)", value: formatCurrency(sellerRevenue, currency), type: "credit" },
      { label: "Fee Base (incl. Buyer Sales Tax)", value: formatCurrency(feeCalculationBase, currency), type: "neutral" },
      { label: `Final Value Fee (${finalValueFeePercent}% + ${formatCurrency(perOrderFee, currency)})`, value: `-${formatCurrency(finalValueFee, currency)}`, type: "debit" },
      { label: `Promoted Listings Ad Fee (${promotedAdPercent}%)`, value: `-${formatCurrency(promotedListingFee, currency)}`, type: "debit" },
      { label: "Product Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Actual Shipping Cost", value: `-${formatCurrency(shippingCost, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Item Sale Price",
      value: pctTotal < 100 ? formatCurrency(roundTo(breakEvenItem), currency) : "Not achievable",
      description: "Minimum item listing price to cover eBay fees, COGS, and shipping.",
    },
    notes: [
      "eBay calculates Final Value Fees on the total buyer checkout amount including item price, shipping, and collected sales tax.",
    ],
  };
}

export function calculateAmazonFba(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit Per Unit");

  const {
    salePrice,
    referralPercent,
    minReferralFee,
    fbaFulfillmentFee,
    monthlyStoragePerUnit,
    inboundShippingPerUnit,
    ppcAdCostPerUnit,
    itemCost,
  } = parsed.numbers;

  const calculatedReferral = salePrice * (referralPercent / 100);
  const referralFee = salePrice > 0 ? Math.max(calculatedReferral, minReferralFee) : 0;
  const totalAmazonFees = referralFee + fbaFulfillmentFee + monthlyStoragePerUnit;
  const totalCosts = totalAmazonFees + inboundShippingPerUnit + ppcAdCostPerUnit + itemCost;
  const netProfit = salePrice - totalCosts;

  const nonReferralCosts =
    fbaFulfillmentFee + monthlyStoragePerUnit + inboundShippingPerUnit + ppcAdCostPerUnit + itemCost;
  const breakEvenPercentBased =
    referralPercent < 100 ? nonReferralCosts / (1 - referralPercent / 100) : 0;
  const breakEvenMinFloor = nonReferralCosts + minReferralFee;
  const breakEvenPrice =
    referralPercent < 100 ? Math.max(breakEvenPercentBased, breakEvenMinFloor) : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Profit Per Unit",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Total Amazon fees: ${formatCurrency(roundTo(totalAmazonFees), currency)}`,
    isEstimate: true,
    secondaryMetrics: buildProfitSummaryMetrics(
      roundTo(netProfit),
      roundTo(salePrice),
      roundTo(totalCosts),
      currency
    ),
    breakdown: [
      { label: "Selling Price", value: formatCurrency(salePrice, currency), type: "credit" },
      { label: `Amazon Referral Fee (${referralPercent}%, min ${formatCurrency(minReferralFee, currency)})`, value: `-${formatCurrency(referralFee, currency)}`, type: "debit" },
      { label: "FBA Pick & Pack Fulfillment Fee", value: `-${formatCurrency(fbaFulfillmentFee, currency)}`, type: "debit" },
      { label: "Monthly Inventory Storage (per unit)", value: `-${formatCurrency(monthlyStoragePerUnit, currency)}`, type: "debit" },
      { label: "Inbound Freight to FBA", value: `-${formatCurrency(inboundShippingPerUnit, currency)}`, type: "debit" },
      { label: "PPC Ad Cost Per Unit", value: `-${formatCurrency(ppcAdCostPerUnit, currency)}`, type: "debit" },
      { label: "Landed Product Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Net Profit Per Unit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Selling Price",
      value: referralPercent < 100 ? formatCurrency(roundTo(breakEvenPrice), currency) : "Not achievable",
      description: "Minimum unit listing price required to recover all FBA fees, ad spend, and COGS.",
    },
    notes: [
      "Does not automatically amortize the $39.99/mo Professional Selling Plan fee unless included in overhead; verify size-tier FBA rates in Seller Central.",
    ],
  };
}

export function calculateShopify(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Net Profit");

  const {
    averageOrderValue,
    monthlyOrders,
    cardPercent,
    cardFixed,
    thirdPartyFeePercent,
    monthlyPlanCost,
    cogsPerOrder,
    shippingSubsidyPerOrder,
    adSpendMonthly,
  } = parsed.numbers;
  const useShopifyPayments = parsed.booleans.useShopifyPayments;

  const monthlyRevenue = averageOrderValue * monthlyOrders;
  const singleOrderProcessing =
    averageOrderValue > 0 ? averageOrderValue * (cardPercent / 100) + cardFixed : 0;
  const singleOrderThirdPartyFee =
    !useShopifyPayments && averageOrderValue > 0
      ? averageOrderValue * (thirdPartyFeePercent / 100)
      : 0;

  const monthlyProcessingFees = (singleOrderProcessing + singleOrderThirdPartyFee) * monthlyOrders;
  const monthlyCogs = cogsPerOrder * monthlyOrders;
  const monthlyShipping = shippingSubsidyPerOrder * monthlyOrders;
  const totalMonthlyCosts =
    monthlyProcessingFees + monthlyPlanCost + monthlyCogs + monthlyShipping + adSpendMonthly;
  const monthlyNetProfit = monthlyRevenue - totalMonthlyCosts;
  const profitPerOrder = monthlyOrders > 0 ? monthlyNetProfit / monthlyOrders : 0;

  const contributionPerOrder =
    averageOrderValue -
    singleOrderProcessing -
    singleOrderThirdPartyFee -
    cogsPerOrder -
    shippingSubsidyPerOrder;
  const breakEvenOrders =
    contributionPerOrder > 0
      ? Math.ceil((monthlyPlanCost + adSpendMonthly) / contributionPerOrder)
      : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Net Profit",
    primaryValue: formatCurrency(roundTo(monthlyNetProfit), currency),
    primarySubtext: `${formatCurrency(roundTo(profitPerOrder), currency)} net profit per order`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Monthly Gross Sales", value: formatCurrency(roundTo(monthlyRevenue), currency) },
      { label: "Net Margin", value: formatPercent(monthlyRevenue > 0 ? (monthlyNetProfit / monthlyRevenue) * 100 : 0) },
      { label: "Break-Even Volume", value: Number.isFinite(breakEvenOrders) ? `${formatNumber(breakEvenOrders)} orders/mo` : "Negative unit margin" },
    ],
    breakdown: [
      { label: "Monthly Gross Revenue", value: formatCurrency(monthlyRevenue, currency), type: "credit" },
      { label: `Card Processing Fees (${cardPercent}% + ${formatCurrency(cardFixed, currency)})`, value: `-${formatCurrency(singleOrderProcessing * monthlyOrders, currency)}`, type: "debit" },
      { label: `3rd-Party Gateway Penalty (${useShopifyPayments ? "0% waived" : `${thirdPartyFeePercent}%`})`, value: `-${formatCurrency(singleOrderThirdPartyFee * monthlyOrders, currency)}`, type: "debit" },
      { label: "Shopify Monthly Subscription", value: `-${formatCurrency(monthlyPlanCost, currency)}`, type: "debit" },
      { label: "Product COGS (Monthly)", value: `-${formatCurrency(monthlyCogs, currency)}`, type: "debit" },
      { label: "Net Shipping Subsidy (Monthly)", value: `-${formatCurrency(monthlyShipping, currency)}`, type: "debit" },
      { label: "Monthly Ad Spend", value: `-${formatCurrency(adSpendMonthly, currency)}`, type: "debit" },
      { label: "Monthly Net Profit", value: formatCurrency(roundTo(monthlyNetProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Monthly Orders",
      value: Number.isFinite(breakEvenOrders) ? `${formatNumber(breakEvenOrders)} orders` : "Not achievable",
      description: "Orders needed each month to cover your Shopify plan cost and marketing budget.",
    },
    notes: [
      "Using Shopify Payments waives Shopify's extra third-party transaction fee (2.0% Basic, 1.0% Grow, 0.6% Advanced).",
    ],
  };
}

export function calculateTikTokShop(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit");

  const {
    salePrice,
    shippingCharged,
    referralPercent,
    affiliateCommissionPercent,
    adCostPerOrder,
    fulfillmentShippingCost,
    itemCost,
  } = parsed.numbers;

  const grossOrder = salePrice + shippingCharged;
  const referralFee = grossOrder * (referralPercent / 100);
  const affiliateFee = salePrice * (affiliateCommissionPercent / 100);
  const totalFeesAndAds = referralFee + affiliateFee + adCostPerOrder;
  const totalCosts = totalFeesAndAds + fulfillmentShippingCost + itemCost;
  const netProfit = grossOrder - totalCosts;

  const combinedPct = referralPercent + affiliateCommissionPercent;
  const fixedCosts = adCostPerOrder + fulfillmentShippingCost + itemCost;
  const breakEvenPrice =
    combinedPct < 100
      ? Math.max(
          0,
          (fixedCosts - shippingCharged * (1 - referralPercent / 100)) /
            (1 - combinedPct / 100)
        )
      : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Profit",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Platform + Affiliate fees: ${formatCurrency(roundTo(referralFee + affiliateFee), currency)}`,
    isEstimate: true,
    secondaryMetrics: buildProfitSummaryMetrics(roundTo(netProfit), roundTo(grossOrder), roundTo(totalCosts), currency),
    breakdown: [
      { label: "Item Sale Price", value: formatCurrency(salePrice, currency), type: "credit" },
      { label: "Buyer Shipping Paid", value: formatCurrency(shippingCharged, currency), type: "credit" },
      { label: `TikTok Referral Commission (${referralPercent}%)`, value: `-${formatCurrency(referralFee, currency)}`, type: "debit" },
      { label: `Creator Affiliate Commission (${affiliateCommissionPercent}%)`, value: `-${formatCurrency(affiliateFee, currency)}`, type: "debit" },
      { label: "TikTok Paid Ads CPA", value: `-${formatCurrency(adCostPerOrder, currency)}`, type: "debit" },
      { label: "Fulfillment & Carrier Shipping", value: `-${formatCurrency(fulfillmentShippingCost, currency)}`, type: "debit" },
      { label: "Product Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Item Sale Price",
      value: combinedPct < 100 ? formatCurrency(roundTo(breakEvenPrice), currency) : "Not achievable",
      description: "Minimum item price to cover referral fees, creator commission, shipping, and COGS.",
    },
    notes: [
      "Standard TikTok Shop US referral rate is modeled at 6% (varies by category/new-seller promos).",
    ],
  };
}

export function calculateWalmart(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit");

  const {
    salePrice,
    shippingCharged,
    referralPercent,
    wfsFulfillmentFee,
    itemCost,
    shippingCost,
  } = parsed.numbers;

  const grossOrder = salePrice + shippingCharged;
  const referralFee = grossOrder * (referralPercent / 100);
  const totalCosts = referralFee + wfsFulfillmentFee + itemCost + shippingCost;
  const netProfit = grossOrder - totalCosts;

  const breakEvenItem =
    referralPercent < 100
      ? Math.max(
          0,
          (wfsFulfillmentFee + itemCost + shippingCost) / (1 - referralPercent / 100) -
            shippingCharged
        )
      : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Profit",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Referral + WFS fees: ${formatCurrency(roundTo(referralFee + wfsFulfillmentFee), currency)}`,
    isEstimate: true,
    secondaryMetrics: buildProfitSummaryMetrics(roundTo(netProfit), roundTo(grossOrder), roundTo(totalCosts), currency),
    breakdown: [
      { label: "Item Sale Price", value: formatCurrency(salePrice, currency), type: "credit" },
      { label: "Buyer Shipping Paid", value: formatCurrency(shippingCharged, currency), type: "credit" },
      { label: `Walmart Referral Fee (${referralPercent}%)`, value: `-${formatCurrency(referralFee, currency)}`, type: "debit" },
      { label: "WFS / Fulfillment Fee", value: `-${formatCurrency(wfsFulfillmentFee, currency)}`, type: "debit" },
      { label: "Product Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Seller Inbound/Carrier Shipping", value: `-${formatCurrency(shippingCost, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Item Sale Price",
      value: referralPercent < 100 ? formatCurrency(roundTo(breakEvenItem), currency) : "Not achievable",
      description: "Minimum item price needed to recover Walmart referral fee, fulfillment, and COGS.",
    },
    notes: [
      "Walmart Marketplace charges $0 monthly subscription fee; referral fees vary from 6% to 15% by product category.",
    ],
  };
}

export function calculateDepop(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit");

  const {
    salePrice,
    shippingCharged,
    buyerTax,
    commissionPercent,
    processingPercent,
    processingFixed,
    boostFeePercent,
    itemCost,
    shippingCost,
  } = parsed.numbers;
  const boostedListing = parsed.booleans.boostedListing;

  const sellerRevenue = salePrice + shippingCharged;
  const processingBase = sellerRevenue + buyerTax;
  const sellingCommission = sellerRevenue * (commissionPercent / 100);
  const processingFee =
    processingBase > 0 ? processingBase * (processingPercent / 100) + processingFixed : 0;
  const boostedFee = boostedListing ? sellerRevenue * (boostFeePercent / 100) : 0;
  const totalDepopFees = sellingCommission + processingFee + boostedFee;
  const netPayout = sellerRevenue - totalDepopFees;
  const netProfit = netPayout - itemCost - shippingCost;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Profit",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Depop payout before COGS/postage: ${formatCurrency(roundTo(netPayout), currency)}`,
    isEstimate: true,
    secondaryMetrics: buildProfitSummaryMetrics(
      roundTo(netProfit),
      roundTo(sellerRevenue),
      roundTo(totalDepopFees + itemCost + shippingCost),
      currency
    ),
    breakdown: [
      { label: "Item Price + Shipping Charged", value: formatCurrency(sellerRevenue, currency), type: "credit" },
      { label: `Depop Selling Fee (${commissionPercent}%)`, value: `-${formatCurrency(sellingCommission, currency)}`, type: "debit" },
      { label: `Depop Payments (${processingPercent}% + ${formatCurrency(processingFixed, currency)} on gross + tax)`, value: `-${formatCurrency(processingFee, currency)}`, type: "debit" },
      { label: `Boosted Listing Fee (${boostedListing ? `${boostFeePercent}%` : "Off"})`, value: `-${formatCurrency(boostedFee, currency)}`, type: "debit" },
      { label: "Item Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Actual Shipping Cost", value: `-${formatCurrency(shippingCost, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    notes: [
      "US, UK, and Australia domestic listings have 0% Depop selling commission while still incurring Depop Payments card processing on item + shipping + buyer tax.",
    ],
  };
}

export function calculatePoshmark(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit", false);

  const { salePrice, shippingDiscountOffered, itemCost, packagingCost } = parsed.numbers;
  const { threshold, flatFeeUnderThreshold, commissionPercentAtOrAbove } = POSHMARK_US_SCHEDULE;

  const poshmarkFee =
    salePrice <= 0
      ? 0
      : salePrice < threshold
        ? Math.min(salePrice, flatFeeUnderThreshold)
        : salePrice * (commissionPercentAtOrAbove / 100);

  const netPayout = salePrice - poshmarkFee - shippingDiscountOffered;
  const netProfit = netPayout - itemCost - packagingCost;

  // Solve listing price for a target payout that covers all seller costs
  const requiredPayout = shippingDiscountOffered + itemCost + packagingCost;
  let breakEvenPrice = 0;
  if (requiredPayout > 0) {
    const candidateLow = requiredPayout + flatFeeUnderThreshold;
    if (candidateLow < threshold) {
      breakEvenPrice = candidateLow;
    } else {
      breakEvenPrice = Math.max(
        threshold,
        requiredPayout / (1 - commissionPercentAtOrAbove / 100)
      );
    }
  }

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Earnings After Costs",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Poshmark payout: ${formatCurrency(roundTo(netPayout), currency)}`,
    isEstimate: false,
    secondaryMetrics: buildProfitSummaryMetrics(
      roundTo(netProfit),
      roundTo(salePrice),
      roundTo(poshmarkFee + shippingDiscountOffered + itemCost + packagingCost),
      currency
    ),
    breakdown: [
      { label: "Accepted Listing Price", value: formatCurrency(salePrice, currency), type: "credit" },
      {
        label:
          salePrice < threshold
            ? `Poshmark Flat Fee (under ${formatCurrency(threshold, currency)})`
            : `Poshmark Commission (${commissionPercentAtOrAbove}%)`,
        value: `-${formatCurrency(poshmarkFee, currency)}`,
        type: "debit",
      },
      { label: "Seller Shipping Discount", value: `-${formatCurrency(shippingDiscountOffered, currency)}`, type: "debit" },
      { label: "Item Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Packaging / Supplies", value: `-${formatCurrency(packagingCost, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Listing Price",
      value: formatCurrency(roundTo(breakEvenPrice), currency),
      description: `Accounts for the ${formatCurrency(threshold, currency)} flat-fee vs ${commissionPercentAtOrAbove}% commission threshold.`,
    },
    notes: [
      "Assumes standard US Poshmark commission tiers ($2.95 under $15; 20% at or above $15). Buyer-paid standard shipping label is excluded from seller payout.",
    ],
  };
}

export function calculateMercari(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Profit");

  const {
    salePrice,
    buyerPaidShipping,
    sellerFeePercent,
    instantPayFee,
    itemCost,
    sellerShippingCost,
  } = parsed.numbers;

  const feeBase = salePrice + buyerPaidShipping;
  const sellingFee = feeBase * (sellerFeePercent / 100);
  const netPayout = feeBase - sellingFee - sellerShippingCost - instantPayFee;
  const netProfit = netPayout - itemCost;

  const breakEvenPrice =
    sellerFeePercent < 100
      ? Math.max(
          0,
          (itemCost + sellerShippingCost + instantPayFee) / (1 - sellerFeePercent / 100) -
            buyerPaidShipping
        )
      : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Profit",
    primaryValue: formatCurrency(roundTo(netProfit), currency),
    primarySubtext: `Mercari net payout: ${formatCurrency(roundTo(netPayout), currency)}`,
    isEstimate: true,
    secondaryMetrics: buildProfitSummaryMetrics(
      roundTo(netProfit),
      roundTo(feeBase),
      roundTo(sellingFee + sellerShippingCost + instantPayFee + itemCost),
      currency
    ),
    breakdown: [
      { label: "Item Sale Price", value: formatCurrency(salePrice, currency), type: "credit" },
      { label: "Buyer-Paid Shipping Collected", value: formatCurrency(buyerPaidShipping, currency), type: "credit" },
      { label: `Mercari Seller Fee (${sellerFeePercent}%)`, value: `-${formatCurrency(sellingFee, currency)}`, type: "debit" },
      { label: "Carrier Shipping Label Paid by Seller", value: `-${formatCurrency(sellerShippingCost, currency)}`, type: "debit" },
      { label: "Instant Transfer / Payout Fee", value: `-${formatCurrency(instantPayFee, currency)}`, type: "debit" },
      { label: "Item Cost (COGS)", value: `-${formatCurrency(itemCost, currency)}`, type: "debit" },
      { label: "Net Profit", value: formatCurrency(roundTo(netProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Item Sale Price",
      value: sellerFeePercent < 100 ? formatCurrency(roundTo(breakEvenPrice), currency) : "Not achievable",
      description: "Minimum item listing price to cover Mercari fee, shipping label, and COGS.",
    },
    notes: [
      "Mercari US current terms charge a 10% flat seller fee on item price + buyer-paid shipping and $0 separate seller card processing fee.",
    ],
  };
}

export function calculateWooCommerce(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Net Profit");

  const {
    averageOrderValue,
    monthlyOrders,
    gatewayPercent,
    gatewayFixed,
    monthlyHostingAndPlugins,
    cogsPerOrder,
    shippingCostPerOrder,
    monthlyMarketingSpend,
  } = parsed.numbers;

  const monthlyRevenue = averageOrderValue * monthlyOrders;
  const gatewayFeePerOrder =
    averageOrderValue > 0 ? averageOrderValue * (gatewayPercent / 100) + gatewayFixed : 0;
  const totalGatewayFees = gatewayFeePerOrder * monthlyOrders;
  const totalVariableFulfillment = (cogsPerOrder + shippingCostPerOrder) * monthlyOrders;
  const totalMonthlyCosts =
    totalGatewayFees + monthlyHostingAndPlugins + totalVariableFulfillment + monthlyMarketingSpend;
  const monthlyNetProfit = monthlyRevenue - totalMonthlyCosts;

  const unitContribution = averageOrderValue - gatewayFeePerOrder - cogsPerOrder - shippingCostPerOrder;
  const breakEvenOrders =
    unitContribution > 0
      ? Math.ceil((monthlyHostingAndPlugins + monthlyMarketingSpend) / unitContribution)
      : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Net Profit",
    primaryValue: formatCurrency(roundTo(monthlyNetProfit), currency),
    primarySubtext: `${formatCurrency(roundTo(monthlyOrders > 0 ? monthlyNetProfit / monthlyOrders : 0), currency)} per order`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Monthly Gross Sales", value: formatCurrency(roundTo(monthlyRevenue), currency) },
      { label: "Net Profit Margin", value: formatPercent(monthlyRevenue > 0 ? (monthlyNetProfit / monthlyRevenue) * 100 : 0) },
      { label: "Break-Even Orders", value: Number.isFinite(breakEvenOrders) ? `${formatNumber(breakEvenOrders)}/mo` : "Negative margin" },
    ],
    breakdown: [
      { label: "Monthly Gross Revenue", value: formatCurrency(monthlyRevenue, currency), type: "credit" },
      { label: `Gateway Fees (${gatewayPercent}% + ${formatCurrency(gatewayFixed, currency)})`, value: `-${formatCurrency(totalGatewayFees, currency)}`, type: "debit" },
      { label: "Hosting, SSL & Paid Extensions", value: `-${formatCurrency(monthlyHostingAndPlugins, currency)}`, type: "debit" },
      { label: "Product COGS & Shipping", value: `-${formatCurrency(totalVariableFulfillment, currency)}`, type: "debit" },
      { label: "Monthly Marketing Spend", value: `-${formatCurrency(monthlyMarketingSpend, currency)}`, type: "debit" },
      { label: "Monthly Net Profit", value: formatCurrency(roundTo(monthlyNetProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Break-Even Monthly Orders",
      value: Number.isFinite(breakEvenOrders) ? `${formatNumber(breakEvenOrders)} orders` : "Not achievable",
      description: "Minimum monthly order volume needed to cover fixed hosting, plugins, and ads.",
    },
    notes: [
      "WooCommerce charges 0% core platform commission; total variable fees depend on your payment gateway (Stripe/WooPayments/PayPal).",
    ],
  };
}

export function calculatePrintify(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Net Profit");

  const {
    retailPrice,
    shippingCharged,
    baseProductCost,
    printifyShippingCost,
    premiumDiscountPercent,
    channelFeePercent,
    channelFixedFee,
    monthlySalesVolume,
    monthlyPrintifySubCost,
  } = parsed.numbers;
  const isPremiumPlan = parsed.booleans.isPremiumPlan;

  const effectiveBaseCost = isPremiumPlan
    ? baseProductCost * (1 - premiumDiscountPercent / 100)
    : baseProductCost;
  const grossOrder = retailPrice + shippingCharged;
  const channelFee =
    grossOrder > 0 ? grossOrder * (channelFeePercent / 100) + channelFixedFee : 0;
  const unitProfit = grossOrder - effectiveBaseCost - printifyShippingCost - channelFee;
  const subCostApplied = isPremiumPlan ? monthlyPrintifySubCost : 0;
  const monthlyNetProfit = unitProfit * monthlySalesVolume - subCostApplied;

  const discountSavingsPerUnit = baseProductCost * (premiumDiscountPercent / 100);
  const breakEvenSubOrders =
    discountSavingsPerUnit > 0
      ? Math.ceil(monthlyPrintifySubCost / discountSavingsPerUnit)
      : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Net Profit",
    primaryValue: formatCurrency(roundTo(monthlyNetProfit), currency),
    primarySubtext: `Unit profit before plan fee: ${formatCurrency(roundTo(unitProfit), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Unit Margin %", value: formatPercent(grossOrder > 0 ? (unitProfit / grossOrder) * 100 : 0) },
      { label: "Effective Printify Base", value: formatCurrency(roundTo(effectiveBaseCost), currency) },
      { label: "Monthly Gross Revenue", value: formatCurrency(roundTo(grossOrder * monthlySalesVolume), currency) },
    ],
    breakdown: [
      { label: "Per-Order Gross (Retail + Shipping)", value: formatCurrency(grossOrder, currency), type: "credit" },
      { label: `Printify Base Cost (${isPremiumPlan ? `-${premiumDiscountPercent}% Premium` : "Free Plan"})`, value: `-${formatCurrency(effectiveBaseCost, currency)}`, type: "debit" },
      { label: "Printify Fulfillment Shipping", value: `-${formatCurrency(printifyShippingCost, currency)}`, type: "debit" },
      { label: `Sales Channel / Payment Fee (${channelFeePercent}% + ${formatCurrency(channelFixedFee, currency)})`, value: `-${formatCurrency(channelFee, currency)}`, type: "debit" },
      { label: "Unit Net Profit (Before Subscription)", value: formatCurrency(roundTo(unitProfit), currency), type: "neutral" },
      { label: `Printify Subscription (${monthlySalesVolume} units/mo)`, value: `-${formatCurrency(subCostApplied, currency)}`, type: "debit" },
      { label: "Total Monthly Net Profit", value: formatCurrency(roundTo(monthlyNetProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Orders to Justify Printify Premium",
      value: Number.isFinite(breakEvenSubOrders) ? `${formatNumber(breakEvenSubOrders)} orders/mo` : "N/A",
      description: `Monthly units where your ${premiumDiscountPercent}% base cost savings exceed the ${formatCurrency(monthlyPrintifySubCost, currency)} subscription.`,
    },
    notes: [
      "Sales channel fees vary depending on whether you connect Printify to Etsy (~9.5%+), Shopify (~2.9%+), or TikTok Shop (~6%).",
    ],
  };
}

export function calculatePrintful(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Net Profit");

  const {
    retailPrice,
    shippingCharged,
    printfulBasePrice,
    extraPlacementFee,
    printfulShipping,
    growthDiscountPercent,
    monthlySubscription,
    storefrontFeePercent,
    storefrontFixedFee,
    monthlyUnits,
  } = parsed.numbers;

  const grossOrder = retailPrice + shippingCharged;
  const discountedFulfillment =
    (printfulBasePrice + extraPlacementFee) * (1 - growthDiscountPercent / 100);
  const storefrontFee =
    grossOrder > 0 ? grossOrder * (storefrontFeePercent / 100) + storefrontFixedFee : 0;
  const unitProfit =
    grossOrder - discountedFulfillment - printfulShipping - storefrontFee;
  const monthlyNetProfit = unitProfit * monthlyUnits - monthlySubscription;

  const targetMarginPrice =
    storefrontFeePercent < 100
      ? Math.max(
          0,
          (discountedFulfillment + printfulShipping + storefrontFixedFee) /
            (1 - storefrontFeePercent / 100) -
            shippingCharged
        )
      : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Net Profit",
    primaryValue: formatCurrency(roundTo(monthlyNetProfit), currency),
    primarySubtext: `Unit profit: ${formatCurrency(roundTo(unitProfit), currency)} per order`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Unit Margin", value: formatPercent(grossOrder > 0 ? (unitProfit / grossOrder) * 100 : 0) },
      { label: "Printful Cost/Unit", value: formatCurrency(roundTo(discountedFulfillment + printfulShipping), currency) },
      { label: "Monthly Revenue", value: formatCurrency(roundTo(grossOrder * monthlyUnits), currency) },
    ],
    breakdown: [
      { label: "Per-Order Gross (Retail + Shipping)", value: formatCurrency(grossOrder, currency), type: "credit" },
      { label: "Printful Base + Extra Print Placements", value: `-${formatCurrency(discountedFulfillment, currency)}`, type: "debit" },
      { label: "Printful Shipping Fee", value: `-${formatCurrency(printfulShipping, currency)}`, type: "debit" },
      { label: `Storefront Fee (${storefrontFeePercent}% + ${formatCurrency(storefrontFixedFee, currency)})`, value: `-${formatCurrency(storefrontFee, currency)}`, type: "debit" },
      { label: "Unit Net Profit", value: formatCurrency(roundTo(unitProfit), currency), type: "neutral" },
      { label: "Monthly Plan / Growth Subscription", value: `-${formatCurrency(monthlySubscription, currency)}`, type: "debit" },
      { label: "Monthly Net Profit", value: formatCurrency(roundTo(monthlyNetProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Minimum Break-Even Retail Price",
      value: storefrontFeePercent < 100 ? formatCurrency(roundTo(targetMarginPrice), currency) : "Not achievable",
      description: "Minimum item retail price needed per unit before monthly subscription costs.",
    },
    notes: [
      "Remember to include sales tax/VAT obligations and back/sleeve placement upcharges in Extra Placement Fee when applicable.",
    ],
  };
}

export function calculateRedbubble(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Artist Earnings (Monthly)");

  const { basePrice, artistMarkupPercent, unitsSoldMonthly } = parsed.numbers;
  const tierKey = (parsed.strings.accountTier || "standard") as keyof typeof REDBUBBLE_TIERS;
  const applyExcessMarkupRule = parsed.booleans.applyExcessMarkupRule;
  const tierConfig = REDBUBBLE_TIERS[tierKey] ?? REDBUBBLE_TIERS.standard;

  const retailPrice = basePrice * (1 + artistMarkupPercent / 100);
  const grossArtistMargin = basePrice * (artistMarkupPercent / 100);

  const normalCapMargin =
    basePrice * (Math.min(artistMarkupPercent, tierConfig.excessMarkupThreshold) / 100);
  const excessPortion = Math.max(0, grossArtistMargin - normalCapMargin);
  const excessMarkupFee = applyExcessMarkupRule
    ? excessPortion * (tierConfig.excessMarkupFeePercent / 100)
    : 0;

  const earningsAfterExcess = grossArtistMargin - excessMarkupFee;
  const accountTierFee = earningsAfterExcess * (tierConfig.accountFeePercent / 100);
  const netPerUnit = earningsAfterExcess - accountTierFee;
  const monthlyNet = netPerUnit * unitsSoldMonthly;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Artist Earnings",
    primaryValue: formatCurrency(roundTo(monthlyNet), currency),
    primarySubtext: `${formatCurrency(roundTo(netPerUnit), currency)} net per unit sold`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Customer Retail Price", value: formatCurrency(roundTo(retailPrice), currency) },
      { label: "Gross Artist Margin", value: formatCurrency(roundTo(grossArtistMargin), currency) },
      { label: "Effective Take-Home % of Retail", value: formatPercent(retailPrice > 0 ? (netPerUnit / retailPrice) * 100 : 0) },
    ],
    breakdown: [
      { label: "Redbubble Base Product Price", value: formatCurrency(basePrice, currency), type: "neutral" },
      { label: `Retail Price (+${artistMarkupPercent}% markup)`, value: formatCurrency(retailPrice, currency), type: "credit" },
      { label: "Gross Artist Margin (Before Fees)", value: formatCurrency(grossArtistMargin, currency), type: "neutral" },
      { label: `Excess Markup Fee (50% above ${tierConfig.excessMarkupThreshold}%)`, value: `-${formatCurrency(excessMarkupFee, currency)}`, type: "debit" },
      { label: `Account Tier Fee (${tierConfig.accountFeePercent}% ${tierKey})`, value: `-${formatCurrency(accountTierFee, currency)}`, type: "debit" },
      { label: "Net Earnings Per Unit", value: formatCurrency(roundTo(netPerUnit), currency), type: "neutral" },
      { label: `Monthly Net Earnings (${formatNumber(unitsSoldMonthly)} sales)`, value: formatCurrency(roundTo(monthlyNet), currency), type: "total" },
    ],
    notes: [
      "Redbubble applies a 50% Standard / 20% Premium / 0% Pro account fee and an additional 50% fee on margin earned above a 20% markup.",
    ],
  };
}

export function calculateGumroad(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Net Payout");

  const {
    productPrice,
    gumroadDirectPercent,
    gumroadDirectFixed,
    processingPercent,
    processingFixed,
    discoverPercent,
    monthlySales,
  } = parsed.numbers;
  const salesChannel = parsed.strings.salesChannel || "direct";

  let feePerSale = 0;
  let totalPct = 0;
  let totalFixed = 0;

  if (productPrice > 0) {
    if (salesChannel === "discover") {
      totalPct = discoverPercent;
      totalFixed = 0;
      feePerSale = productPrice * (discoverPercent / 100);
    } else {
      totalPct = gumroadDirectPercent + processingPercent;
      totalFixed = gumroadDirectFixed + processingFixed;
      feePerSale = productPrice * (totalPct / 100) + totalFixed;
    }
  }

  const netPerSale = productPrice - feePerSale;
  const monthlyGross = productPrice * monthlySales;
  const monthlyNet = netPerSale * monthlySales;

  const grossUp = solveGrossUpAmount(productPrice, totalPct, totalFixed);

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Net Payout",
    primaryValue: formatCurrency(roundTo(monthlyNet), currency),
    primarySubtext: `${formatCurrency(roundTo(netPerSale), currency)} net per sale`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Per-Sale Gumroad + Processing Fee", value: formatCurrency(roundTo(feePerSale), currency) },
      { label: "Keep Rate", value: formatPercent(productPrice > 0 ? (netPerSale / productPrice) * 100 : 0) },
      { label: "Monthly Gross Sales", value: formatCurrency(roundTo(monthlyGross), currency) },
    ],
    breakdown: [
      { label: "Product Price", value: formatCurrency(productPrice, currency), type: "credit" },
      ...(salesChannel === "discover"
        ? [
            {
              label: `Gumroad Discover Flat Fee (${discoverPercent}%)`,
              value: `-${formatCurrency(feePerSale, currency)}`,
              type: "debit" as const,
            },
          ]
        : [
            {
              label: `Gumroad Direct Fee (${gumroadDirectPercent}% + ${formatCurrency(gumroadDirectFixed, currency)})`,
              value: `-${formatCurrency(productPrice > 0 ? productPrice * (gumroadDirectPercent / 100) + gumroadDirectFixed : 0, currency)}`,
              type: "debit" as const,
            },
            {
              label: `Payment Processing (${processingPercent}% + ${formatCurrency(processingFixed, currency)})`,
              value: `-${formatCurrency(productPrice > 0 ? productPrice * (processingPercent / 100) + processingFixed : 0, currency)}`,
              type: "debit" as const,
            },
          ]),
      { label: "Net Earnings Per Sale", value: formatCurrency(roundTo(netPerSale), currency), type: "neutral" },
      { label: `Monthly Net Payout (${formatNumber(monthlySales)} sales)`, value: formatCurrency(roundTo(monthlyNet), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Price to Net Full ${formatCurrency(productPrice, currency)}`,
      value: grossUp.possible ? formatCurrency(roundTo(grossUp.grossAmount), currency) : "Not achievable",
      description: "Charge this sticker price so you keep your full target amount after Gumroad fees.",
    },
    notes: [
      "Gumroad acts as Merchant of Record and collects/remits regional VAT/sales tax automatically at checkout.",
    ],
  };
}

export function calculateDigitalProductProfit(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Net Profit", true);

  const {
    pricePerUnit,
    monthlyUnitsSold,
    paymentFeePercent,
    paymentFixedFee,
    refundRatePercent,
    monthlyHostingToolsCost,
    monthlyAdSpend,
    creationUpfrontCost,
  } = parsed.numbers;

  const grossSales = pricePerUnit * monthlyUnitsSold;
  const refundsAmount = grossSales * (refundRatePercent / 100);
  const netSalesBeforeFees = grossSales - refundsAmount;
  const paymentFees =
    pricePerUnit > 0
      ? monthlyUnitsSold * (pricePerUnit * (paymentFeePercent / 100) + paymentFixedFee)
      : 0;
  const totalMonthlyExpenses = paymentFees + monthlyHostingToolsCost + monthlyAdSpend;
  const monthlyNetProfit = netSalesBeforeFees - totalMonthlyExpenses;
  const paybackMonths =
    monthlyNetProfit > 0 ? creationUpfrontCost / monthlyNetProfit : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Monthly Net Operating Profit",
    primaryValue: formatCurrency(roundTo(monthlyNetProfit), currency),
    primarySubtext: Number.isFinite(paybackMonths)
      ? `Creation cost payback: ${paybackMonths.toFixed(1)} months`
      : "Monthly operating profit is <= 0",
    isEstimate: true,
    secondaryMetrics: [
      { label: "Net Sales After Refunds", value: formatCurrency(roundTo(netSalesBeforeFees), currency) },
      { label: "Operating Margin", value: formatPercent(netSalesBeforeFees > 0 ? (monthlyNetProfit / netSalesBeforeFees) * 100 : 0) },
      { label: "Annualized Profit", value: formatCurrency(roundTo(monthlyNetProfit * 12), currency) },
    ],
    breakdown: [
      { label: "Monthly Gross Sales", value: formatCurrency(grossSales, currency), type: "credit" },
      { label: `Refund Allowance (${refundRatePercent}%)`, value: `-${formatCurrency(refundsAmount, currency)}`, type: "debit" },
      { label: `Payment Processing (${paymentFeePercent}% + ${formatCurrency(paymentFixedFee, currency)}/unit)`, value: `-${formatCurrency(paymentFees, currency)}`, type: "debit" },
      { label: "Hosting, Email & Delivery Stack", value: `-${formatCurrency(monthlyHostingToolsCost, currency)}`, type: "debit" },
      { label: "Monthly Paid Traffic / Ads", value: `-${formatCurrency(monthlyAdSpend, currency)}`, type: "debit" },
      { label: "Monthly Net Operating Profit", value: formatCurrency(roundTo(monthlyNetProfit), currency), type: "total" },
    ],
    reverseCalculation: {
      label: "Upfront Investment Payback",
      value: Number.isFinite(paybackMonths) ? `${paybackMonths.toFixed(1)} months` : "Not recouped yet",
      description: `Time to recover ${formatCurrency(creationUpfrontCost, currency)} upfront creation cost at current monthly net profit.`,
    },
    notes: [
      "Digital products enjoy near-zero unit COGS; primary variable deductions are payment processing, refunds, and customer acquisition cost.",
    ],
  };
}
