import { formatCurrency, formatNumber, formatPercent } from "@/lib/currencies";
import type {
  CalculationResult,
  CalculatorField,
  CalculatorValues,
  CurrencyCode,
} from "@/lib/types";
import { roundTo, validateFields } from "@/lib/validation";
import { invalidCalculation } from "./helpers";

export function calculateYouTubeRpm(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Estimated Monthly Earnings", true);

  const {
    dailyViews,
    estimatedRpm,
    sponsorMonthlyIncome,
    membershipMonthlyIncome,
    membershipFeePercent,
    monthlyTargetEarnings,
  } = parsed.numbers;

  const dailyAdRevenue = (dailyViews / 1000) * estimatedRpm;
  const monthlyAdRevenue = dailyAdRevenue * 30;
  const annualAdRevenue = dailyAdRevenue * 365;
  const netMembershipRevenue = membershipMonthlyIncome * (1 - membershipFeePercent / 100);
  const totalMonthlyEarnings = monthlyAdRevenue + sponsorMonthlyIncome + netMembershipRevenue;

  const dailyViewsForTarget =
    estimatedRpm > 0 ? ((monthlyTargetEarnings / 30) / estimatedRpm) * 1000 : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Total Revenue",
    primaryValue: formatCurrency(roundTo(totalMonthlyEarnings), currency),
    primarySubtext: `AdSense alone: ${formatCurrency(roundTo(monthlyAdRevenue), currency)}/mo`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Daily Ad Revenue", value: formatCurrency(roundTo(dailyAdRevenue), currency) },
      { label: "Annual Ad Projection (365d)", value: formatCurrency(roundTo(annualAdRevenue), currency) },
      { label: "Monthly Views", value: formatNumber(dailyViews * 30) },
    ],
    breakdown: [
      { label: `Monthly Watch Page AdSense (${formatNumber(dailyViews * 30)} views @ ${formatCurrency(estimatedRpm, currency)} RPM)`, value: formatCurrency(monthlyAdRevenue, currency), type: "credit" },
      { label: "Monthly Sponsorships", value: formatCurrency(sponsorMonthlyIncome, currency), type: "credit" },
      { label: `Channel Memberships (Net after ${membershipFeePercent}% fee)`, value: formatCurrency(netMembershipRevenue, currency), type: "credit" },
      { label: "Estimated Total Monthly Creator Revenue", value: formatCurrency(roundTo(totalMonthlyEarnings), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Daily Views Needed for ${formatCurrency(monthlyTargetEarnings, currency)}/mo Ad Revenue`,
      value: Number.isFinite(dailyViewsForTarget) ? `${formatNumber(Math.ceil(dailyViewsForTarget))} views/day` : "Enter RPM > 0",
      description: "Daily monetized views needed to hit your monthly ad revenue target at the chosen RPM.",
    },
    notes: [
      "RPM reflects revenue per 1,000 views after YouTube's 55% creator share on Watch Page ads and varies significantly by audience country and niche.",
    ],
  };
}

export function calculateYouTubeShorts(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Estimated Monthly Shorts Payout", true);

  const { monthlyShortsViews, shortsRpm, targetMonthlyPayout } = parsed.numbers;
  const usesLicensedMusic = parsed.booleans.usesLicensedMusic;

  const monthlyRevenue = (monthlyShortsViews / 1000) * shortsRpm;
  const annualRevenue = monthlyRevenue * 12;
  const viewsForTarget =
    shortsRpm > 0 ? (targetMonthlyPayout / shortsRpm) * 1000 : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Shorts Revenue",
    primaryValue: formatCurrency(roundTo(monthlyRevenue), currency),
    primarySubtext: `At ${formatCurrency(shortsRpm, currency)} RPM across ${formatNumber(monthlyShortsViews)} views`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Annualized Shorts Payout", value: formatCurrency(roundTo(annualRevenue), currency) },
      { label: "Per 1M Views Payout", value: formatCurrency(roundTo(shortsRpm * 1000), currency) },
      { label: "Creator Shorts Pool Split", value: "45% (post-music pool)" },
    ],
    breakdown: [
      { label: "Monthly Engaged Shorts Views", value: formatNumber(monthlyShortsViews), type: "neutral" },
      { label: "Assumed Effective Shorts RPM", value: formatCurrency(shortsRpm, currency), type: "neutral" },
      { label: "Audio Licensing Status", value: usesLicensedMusic ? "Licensed track (music pool deducted prior to 45%)" : "Original audio", type: "neutral" },
      { label: "Estimated Monthly Shorts Earnings", value: formatCurrency(roundTo(monthlyRevenue), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Shorts Views Needed for ${formatCurrency(targetMonthlyPayout, currency)}/mo`,
      value: Number.isFinite(viewsForTarget) ? `${formatNumber(Math.ceil(viewsForTarget))} views/mo` : "Enter RPM > 0",
      description: "Monthly Shorts views needed to generate your target payout at your assumed Shorts RPM.",
    },
    notes: [
      "YouTube allocates 45% of Shorts Creator Pool revenue to creators after music licensing allocations; adjust Shorts RPM directly based on your YouTube Studio analytics.",
    ],
  };
}

export function calculateSponsorshipRate(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Suggested Sponsorship Quote", true);

  const {
    expectedViews,
    baseCpm,
    engagementMultiplier,
    usageRightsPercent,
    exclusivityPercent,
  } = parsed.numbers;
  const integrationType = parsed.strings.integrationType || "dedicated60s";

  const formatMultipliers: Record<string, number> = {
    mention: 0.7,
    dedicated60s: 1.0,
    fullVideo: 2.0,
  };
  const formatFactor = formatMultipliers[integrationType] ?? 1.0;

  const baseRate = (expectedViews / 1000) * baseCpm * formatFactor * engagementMultiplier;
  const usageAddOn = baseRate * (usageRightsPercent / 100);
  const exclusivityAddOn = baseRate * (exclusivityPercent / 100);
  const totalQuote = baseRate + usageAddOn + exclusivityAddOn;
  const effectiveCpm = expectedViews > 0 ? (totalQuote / expectedViews) * 1000 : 0;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Suggested Sponsorship Package",
    primaryValue: formatCurrency(roundTo(totalQuote), currency),
    primarySubtext: `Effective package CPM: ${formatCurrency(roundTo(effectiveCpm), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Walk-Away Floor (-20%)", value: formatCurrency(roundTo(totalQuote * 0.8), currency) },
      { label: "Anchor Opening Quote (+25%)", value: formatCurrency(roundTo(totalQuote * 1.25), currency) },
      { label: "Base Integration Value", value: formatCurrency(roundTo(baseRate), currency) },
    ],
    breakdown: [
      { label: `Expected Views × ${formatCurrency(baseCpm, currency)} CPM`, value: formatCurrency((expectedViews / 1000) * baseCpm, currency), type: "credit" },
      { label: `Format & Engagement Multiplier (${(formatFactor * engagementMultiplier).toFixed(2)}×)`, value: formatCurrency(baseRate, currency), type: "neutral" },
      { label: `Paid Usage Rights Add-On (+${usageRightsPercent}%)`, value: formatCurrency(usageAddOn, currency), type: "credit" },
      { label: `Category Exclusivity Add-On (+${exclusivityPercent}%)`, value: formatCurrency(exclusivityAddOn, currency), type: "credit" },
      { label: "Target Sponsorship Quote", value: formatCurrency(roundTo(totalQuote), currency), type: "total" },
    ],
    notes: [
      "Industry planning model. Always price paid ad usage rights and category exclusivity separately from organic post delivery.",
    ],
  };
}

export function calculateUgcPricing(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Total UGC Package Quote", true);

  const {
    baseRatePerVideo,
    videoCount,
    hookVariationsCount,
    hookVariationPrice,
    rawFootagePercent,
    paidUsageMonths,
    monthlyUsagePercent,
    whitelistingPercent,
  } = parsed.numbers;

  const baseProduction = baseRatePerVideo * videoCount;
  const hooksTotal = hookVariationsCount * hookVariationPrice;
  const productionSubtotal = baseProduction + hooksTotal;
  const rawFootageFee = productionSubtotal * (rawFootagePercent / 100);
  const usageRightsFee = productionSubtotal * ((paidUsageMonths * monthlyUsagePercent) / 100);
  const whitelistingFee = productionSubtotal * (whitelistingPercent / 100);
  const totalQuote = productionSubtotal + rawFootageFee + usageRightsFee + whitelistingFee;
  const totalDeliverables = videoCount + hookVariationsCount;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Total UGC Project Quote",
    primaryValue: formatCurrency(roundTo(totalQuote), currency),
    primarySubtext: `${formatCurrency(roundTo(totalDeliverables > 0 ? totalQuote / totalDeliverables : 0), currency)} avg per asset`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Production Base", value: formatCurrency(roundTo(productionSubtotal), currency) },
      { label: "Licensing & Rights Total", value: formatCurrency(roundTo(rawFootageFee + usageRightsFee + whitelistingFee), currency) },
      { label: "Total Video Deliverables", value: `${formatNumber(totalDeliverables)} assets` },
    ],
    breakdown: [
      { label: `Core UGC Videos (${formatNumber(videoCount)} × ${formatCurrency(baseRatePerVideo, currency)})`, value: formatCurrency(baseProduction, currency), type: "credit" },
      { label: `Hook / CTA Variations (${formatNumber(hookVariationsCount)} × ${formatCurrency(hookVariationPrice, currency)})`, value: formatCurrency(hooksTotal, currency), type: "credit" },
      { label: `Raw Footage Buyout (${rawFootagePercent}%)`, value: formatCurrency(rawFootageFee, currency), type: "credit" },
      { label: `Paid Ad Usage Rights (${paidUsageMonths} mo × ${monthlyUsagePercent}%/mo)`, value: formatCurrency(usageRightsFee, currency), type: "credit" },
      { label: `Creator Whitelisting / Spark Ads (${whitelistingPercent}%)`, value: formatCurrency(whitelistingFee, currency), type: "credit" },
      { label: "Total UGC Package Quote", value: formatCurrency(roundTo(totalQuote), currency), type: "total" },
    ],
    notes: [
      "Commercial UGC pricing separates creative production from time-bound paid ad usage licensing so brands pay fairly for ad scaling.",
    ],
  };
}

export function calculateInstagramEngagement(
  fields: CalculatorField[],
  values: CalculatorValues
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Engagement Rate by Followers", true);

  const { followers, avgLikes, avgComments, avgSaves, avgShares, avgReach } =
    parsed.numbers;

  const totalInteractions = avgLikes + avgComments + avgSaves + avgShares;
  const erByFollowers = followers > 0 ? (totalInteractions / followers) * 100 : 0;
  const standardLcEr = followers > 0 ? ((avgLikes + avgComments) / followers) * 100 : 0;
  const erByReach = avgReach > 0 ? (totalInteractions / avgReach) * 100 : 0;

  let tierLabel = "Low (<1%)";
  if (erByFollowers >= 6) tierLabel = "High / Viral (6%+)";
  else if (erByFollowers >= 3) tierLabel = "Strong (3%–6%)";
  else if (erByFollowers >= 1) tierLabel = "Healthy / Average (1%–3%)";

  return {
    valid: true,
    errors: {},
    primaryLabel: "Total Engagement Rate (By Followers)",
    primaryValue: formatPercent(erByFollowers),
    primarySubtext: `Benchmark tier: ${tierLabel}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Likes + Comments ER", value: formatPercent(standardLcEr) },
      { label: "Engagement Rate by Reach", value: avgReach > 0 ? formatPercent(erByReach) : "Enter reach" },
      { label: "Avg Interactions / Post", value: formatNumber(totalInteractions) },
    ],
    breakdown: [
      { label: "Average Likes", value: formatNumber(avgLikes), type: "credit" },
      { label: "Average Comments", value: formatNumber(avgComments), type: "credit" },
      { label: "Average Saves", value: formatNumber(avgSaves), type: "credit" },
      { label: "Average Shares", value: formatNumber(avgShares), type: "credit" },
      { label: "Total Interactions Per Post", value: formatNumber(totalInteractions), type: "neutral" },
      { label: "Follower Count", value: formatNumber(followers), type: "neutral" },
      { label: "Engagement Rate (Total Interactions / Followers)", value: formatPercent(erByFollowers), type: "total" },
    ],
    notes: [
      "Benchmark labels are general creator-marketing guides; nano accounts (<10k) naturally average higher engagement rates than mega accounts (>500k).",
    ],
  };
}

export function calculateTikTokEarnings(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Estimated Monthly TikTok Revenue", true);

  const {
    monthlyTotalViews,
    qualifiedViewRatioPercent,
    rpmRate,
    liveGiftsMonthly,
    brandDealsMonthly,
  } = parsed.numbers;

  const qualifiedViews = monthlyTotalViews * (qualifiedViewRatioPercent / 100);
  const creatorRewardsPayout = (qualifiedViews / 1000) * rpmRate;
  const totalMonthly = creatorRewardsPayout + liveGiftsMonthly + brandDealsMonthly;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly TikTok Revenue",
    primaryValue: formatCurrency(roundTo(totalMonthly), currency),
    primarySubtext: `Creator Rewards program payout: ${formatCurrency(roundTo(creatorRewardsPayout), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Qualified Views", value: formatNumber(Math.round(qualifiedViews)) },
      { label: "Annualized Projection", value: formatCurrency(roundTo(totalMonthly * 12), currency) },
      { label: "Effective Blend RPM", value: formatCurrency(monthlyTotalViews > 0 ? (creatorRewardsPayout / monthlyTotalViews) * 1000 : 0, currency) },
    ],
    breakdown: [
      { label: "Total Monthly Views", value: formatNumber(monthlyTotalViews), type: "neutral" },
      { label: `Qualified Views (${qualifiedViewRatioPercent}%)`, value: formatNumber(Math.round(qualifiedViews)), type: "neutral" },
      { label: `Creator Rewards Payout (@ ${formatCurrency(rpmRate, currency)} RPM)`, value: formatCurrency(creatorRewardsPayout, currency), type: "credit" },
      { label: "TikTok LIVE Gifts (Net)", value: formatCurrency(liveGiftsMonthly, currency), type: "credit" },
      { label: "Sponsorships / Brand Deals", value: formatCurrency(brandDealsMonthly, currency), type: "credit" },
      { label: "Total Monthly TikTok Earnings", value: formatCurrency(roundTo(totalMonthly), currency), type: "total" },
    ],
    notes: [
      "TikTok Creator Rewards applies only to eligible 1-minute+ videos meeting qualified view criteria (5+ seconds For You feed views) in supported regions.",
    ],
  };
}

export function calculateTwitchPayout(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Estimated Monthly Twitch Payout", true);

  const {
    tier1Subs,
    tier2Subs,
    tier3Subs,
    subPriceTier1,
    subPriceTier2,
    subPriceTier3,
    storeDeductionPercent,
    monthlyBits,
    adRevenueMonthly,
  } = parsed.numbers;
  const streamerSplitPercent = Number(parsed.strings.streamerSplit || "50");

  const grossSubRevenue =
    tier1Subs * subPriceTier1 + tier2Subs * subPriceTier2 + tier3Subs * subPriceTier3;
  const netSubRevenuePool = grossSubRevenue * (1 - storeDeductionPercent / 100);
  const creatorSubPayout = netSubRevenuePool * (streamerSplitPercent / 100);
  const bitsPayout = monthlyBits * 0.01;
  const totalMonthlyPayout = creatorSubPayout + bitsPayout + adRevenueMonthly;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Monthly Twitch Payout",
    primaryValue: formatCurrency(roundTo(totalMonthlyPayout), currency),
    primarySubtext: `${totalMonthlyPayout >= 50 ? "Meets $50 ACH/PayPal threshold" : "Below $50 minimum payout threshold"}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Creator Sub Share", value: formatCurrency(roundTo(creatorSubPayout), currency) },
      { label: "Bits Revenue ($0.01/Bit)", value: formatCurrency(roundTo(bitsPayout), currency) },
      { label: "Total Active Subscribers", value: formatNumber(tier1Subs + tier2Subs + tier3Subs) },
    ],
    breakdown: [
      { label: "Gross Subscription Revenue", value: formatCurrency(grossSubRevenue, currency), type: "credit" },
      { label: `Est. Payment/Tax/App Store Deductions (${storeDeductionPercent}%)`, value: `-${formatCurrency(grossSubRevenue - netSubRevenuePool, currency)}`, type: "debit" },
      { label: `Your Subscription Share (${streamerSplitPercent}% of net pool)`, value: formatCurrency(creatorSubPayout, currency), type: "credit" },
      { label: `Cheers / Bits (${formatNumber(monthlyBits)} Bits × $0.01)`, value: formatCurrency(bitsPayout, currency), type: "credit" },
      { label: "Monthly Twitch Ad Revenue", value: formatCurrency(adRevenueMonthly, currency), type: "credit" },
      { label: "Estimated Monthly Twitch Payout", value: formatCurrency(roundTo(totalMonthlyPayout), currency), type: "total" },
    ],
    notes: [
      "Bits pay $0.01 per Bit to Affiliates/Partners; standard subscription payout splits are 50/50 of net sub revenue (60/40 or 70/30 for qualifying Partner Plus tiers). Wire transfers require a $100 minimum.",
    ],
  };
}

export function calculateAffiliateCommission(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Monthly Affiliate Earnings", true);

  const {
    monthlyClicks,
    conversionRatePercent,
    averageOrderValue,
    commissionRatePercent,
    refundReturnRatePercent,
    targetMonthlyIncome,
  } = parsed.numbers;

  const totalOrders = monthlyClicks * (conversionRatePercent / 100);
  const grossSalesGenerated = totalOrders * averageOrderValue;
  const grossCommission = grossSalesGenerated * (commissionRatePercent / 100);
  const refundDeduction = grossCommission * (refundReturnRatePercent / 100);
  const netCommission = grossCommission - refundDeduction;
  const epc = monthlyClicks > 0 ? netCommission / monthlyClicks : 0;

  const clicksForTarget = epc > 0 ? Math.ceil(targetMonthlyIncome / epc) : Infinity;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Monthly Commissions",
    primaryValue: formatCurrency(roundTo(netCommission), currency),
    primarySubtext: `Earnings Per Click (EPC): ${formatCurrency(epc, currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Estimated Orders", value: formatNumber(totalOrders, 1) },
      { label: "Gross Partner Sales Driven", value: formatCurrency(roundTo(grossSalesGenerated), currency) },
      { label: "Annualized Commissions", value: formatCurrency(roundTo(netCommission * 12), currency) },
    ],
    breakdown: [
      { label: "Monthly Affiliate Link Clicks", value: formatNumber(monthlyClicks), type: "neutral" },
      { label: `Converted Sales (${conversionRatePercent}% CR)`, value: formatNumber(totalOrders, 1), type: "neutral" },
      { label: `Gross Commissions (${commissionRatePercent}% on ${formatCurrency(grossSalesGenerated, currency)})`, value: formatCurrency(grossCommission, currency), type: "credit" },
      { label: `Refund / Cancellation Clawback (${refundReturnRatePercent}%)`, value: `-${formatCurrency(refundDeduction, currency)}`, type: "debit" },
      { label: "Net Monthly Affiliate Earnings", value: formatCurrency(roundTo(netCommission), currency), type: "total" },
    ],
    reverseCalculation: {
      label: `Clicks Needed for ${formatCurrency(targetMonthlyIncome, currency)}/mo`,
      value: Number.isFinite(clicksForTarget) ? `${formatNumber(clicksForTarget)} clicks/mo` : "N/A",
      description: "Monthly outbound affiliate clicks needed at your current conversion rate, AOV, and commission %.",
    },
    notes: [
      "Affiliate programs deduct commissions on canceled or returned purchases within the cookie attribution and return window.",
    ],
  };
}

export function calculatePodcastSponsorship(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Monthly Podcast Ad Revenue", true);

  const {
    downloadsPerEpisode,
    episodesPerMonth,
    preRollCpm,
    midRollCpm,
    postRollCpm,
    preRollSlots,
    midRollSlots,
    postRollSlots,
    agencyCommissionPercent,
  } = parsed.numbers;

  const thousands = downloadsPerEpisode / 1000;
  const perEpPre = thousands * preRollCpm * preRollSlots;
  const perEpMid = thousands * midRollCpm * midRollSlots;
  const perEpPost = thousands * postRollCpm * postRollSlots;
  const grossPerEpisode = perEpPre + perEpMid + perEpPost;
  const grossMonthly = grossPerEpisode * episodesPerMonth;
  const agencyFee = grossMonthly * (agencyCommissionPercent / 100);
  const netMonthly = grossMonthly - agencyFee;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Net Monthly Podcast Ad Revenue",
    primaryValue: formatCurrency(roundTo(netMonthly), currency),
    primarySubtext: `${formatCurrency(roundTo(episodesPerMonth > 0 ? netMonthly / episodesPerMonth : 0), currency)} net per episode`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Gross Per Episode", value: formatCurrency(roundTo(grossPerEpisode), currency) },
      { label: "Monthly Total Downloads", value: formatNumber(downloadsPerEpisode * episodesPerMonth) },
      { label: "Annualized Net Ad Revenue", value: formatCurrency(roundTo(netMonthly * 12), currency) },
    ],
    breakdown: [
      { label: `Pre-Roll Spots (${preRollSlots} @ ${formatCurrency(preRollCpm, currency)} CPM)`, value: formatCurrency(perEpPre * episodesPerMonth, currency), type: "credit" },
      { label: `Mid-Roll Spots (${midRollSlots} @ ${formatCurrency(midRollCpm, currency)} CPM)`, value: formatCurrency(perEpMid * episodesPerMonth, currency), type: "credit" },
      { label: `Post-Roll Spots (${postRollSlots} @ ${formatCurrency(postRollCpm, currency)} CPM)`, value: formatCurrency(perEpPost * episodesPerMonth, currency), type: "credit" },
      { label: `Agency / Network Commission (${agencyCommissionPercent}%)`, value: `-${formatCurrency(agencyFee, currency)}`, type: "debit" },
      { label: "Net Monthly Podcast Ad Revenue", value: formatCurrency(roundTo(netMonthly), currency), type: "total" },
    ],
    notes: [
      "Podcast CPMs typically use 30-day IAB-certified downloads per episode; host-read mid-roll slots generally command higher CPMs than pre/post-roll.",
    ],
  };
}

export function calculateNewsletterRevenue(
  fields: CalculatorField[],
  values: CalculatorValues,
  currency: CurrencyCode
): CalculationResult {
  const parsed = validateFields(fields, values);
  if (!parsed.valid) return invalidCalculation(parsed.errors, "Net Monthly Newsletter Revenue", true);

  const {
    totalSubscribers,
    paidConversionPercent,
    monthlySubPrice,
    platformFeePercent,
    paymentFeePercent,
    paymentFixedPerSub,
    sponsorsPerMonth,
    sponsorCpm,
    openRatePercent,
  } = parsed.numbers;

  const paidSubscribers = totalSubscribers * (paidConversionPercent / 100);
  const grossSubRevenue = paidSubscribers * monthlySubPrice;
  const platformFee = grossSubRevenue * (platformFeePercent / 100);
  const paymentFees =
    monthlySubPrice > 0
      ? paidSubscribers * (monthlySubPrice * (paymentFeePercent / 100) + paymentFixedPerSub)
      : 0;
  const netSubRevenue = Math.max(0, grossSubRevenue - platformFee - paymentFees);

  const openedImpressionsPerSend = totalSubscribers * (openRatePercent / 100);
  const sponsorRevenuePerSend = (openedImpressionsPerSend / 1000) * sponsorCpm;
  const totalSponsorRevenue = sponsorRevenuePerSend * sponsorsPerMonth;

  const totalMonthlyNet = netSubRevenue + totalSponsorRevenue;

  return {
    valid: true,
    errors: {},
    primaryLabel: "Estimated Net Monthly Newsletter Revenue",
    primaryValue: formatCurrency(roundTo(totalMonthlyNet), currency),
    primarySubtext: `Paid subs: ${formatCurrency(roundTo(netSubRevenue), currency)} | Sponsors: ${formatCurrency(roundTo(totalSponsorRevenue), currency)}`,
    isEstimate: true,
    secondaryMetrics: [
      { label: "Paid Subscribers", value: formatNumber(Math.round(paidSubscribers)) },
      { label: "Opened Impressions / Issue", value: formatNumber(Math.round(openedImpressionsPerSend)) },
      { label: "Annualized Run Rate", value: formatCurrency(roundTo(totalMonthlyNet * 12), currency) },
    ],
    breakdown: [
      { label: `Gross Paid Subscriptions (${formatNumber(Math.round(paidSubscribers))} × ${formatCurrency(monthlySubPrice, currency)})`, value: formatCurrency(grossSubRevenue, currency), type: "credit" },
      { label: `Newsletter Platform Fee (${platformFeePercent}%)`, value: `-${formatCurrency(platformFee, currency)}`, type: "debit" },
      { label: `Stripe / Payment Fees (${paymentFeePercent}% + ${formatCurrency(paymentFixedPerSub, currency)})`, value: `-${formatCurrency(paymentFees, currency)}`, type: "debit" },
      { label: `Sponsor Revenue (${sponsorsPerMonth} issues @ ${formatCurrency(sponsorCpm, currency)} open CPM)`, value: formatCurrency(totalSponsorRevenue, currency), type: "credit" },
      { label: "Total Net Monthly Newsletter Revenue", value: formatCurrency(roundTo(totalMonthlyNet), currency), type: "total" },
    ],
    notes: [
      "Models sponsorship rates using opened impressions (Total Subscribers × Open Rate) rather than raw list size; some newsletters sell on raw list CPM instead.",
    ],
  };
}
