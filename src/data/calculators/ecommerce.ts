import { SHOPIFY_PLANS, DEPOP_RATES_BY_REGION } from "@/data/pricing-config";
import type { CalculatorDefinition } from "@/lib/types";

export const ECOMMERCE_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: "etsy-fee-calculator",
    name: "Etsy Fee & Profit Calculator",
    shortName: "Etsy Fee",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Calculate Etsy listing, 6.5% transaction, Etsy Payments processing, Offsite Ads fees, and break-even price.",
    seoTitle: "Etsy Fee & Profit Calculator — Net Margin & Offsite Ads",
    metaDescription:
      "Calculate Etsy seller fees including the $0.20 listing fee, 6.5% transaction fee, Etsy Payments processing, and 12% or 15% Offsite Ads fees.",
    popular: true,
    recentlyUpdated: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Default payment processing rates (3.0% + $0.25) reflect Etsy's US Etsy Payments schedule. Select your currency and edit processing fields to match your country's Etsy Seller Handbook table.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Editable Regional Fee Model",
    assumptionIds: ["etsy"],
    presets: [
      {
        id: "etsy-us-standard",
        label: "US Standard (No Offsite Ads)",
        currency: "USD",
        values: {
          listingFee: 0.2,
          transactionFeePercent: 6.5,
          paymentPercent: 3.0,
          paymentFixed: 0.25,
          offsiteAdsTier: "0",
        },
      },
      {
        id: "etsy-us-offsite-15",
        label: "US + 15% Offsite Ads",
        currency: "USD",
        values: {
          listingFee: 0.2,
          transactionFeePercent: 6.5,
          paymentPercent: 3.0,
          paymentFixed: 0.25,
          offsiteAdsTier: "15",
        },
      },
      {
        id: "etsy-uk-standard",
        label: "UK Etsy Payments (4% + £0.20)",
        currency: "GBP",
        values: {
          listingFee: 0.16,
          transactionFeePercent: 6.5,
          paymentPercent: 4.0,
          paymentFixed: 0.2,
          offsiteAdsTier: "0",
        },
      },
    ],
    fields: [
      { id: "salePrice", label: "Item Sale Price", type: "currency", defaultValue: 45, min: 0, step: "0.01", helpText: "Listing price charged to the buyer before shipping." },
      { id: "shippingCharged", label: "Shipping Charged to Buyer", type: "currency", defaultValue: 6, min: 0, step: "0.01", helpText: "Etsy charges transaction and payment fees on buyer shipping too." },
      { id: "itemCost", label: "Product / Material Cost (COGS)", type: "currency", defaultValue: 14, min: 0, step: "0.01" },
      { id: "shippingCost", label: "Actual Shipping & Packaging Cost", type: "currency", defaultValue: 5.5, min: 0, step: "0.01" },
      { id: "listingFee", label: "Listing Fee", type: "currency", defaultValue: 0.2, min: 0, step: "0.01" },
      { id: "transactionFeePercent", label: "Transaction Fee (%)", type: "percent", defaultValue: 6.5, min: 0, max: 50, step: "0.1" },
      { id: "paymentPercent", label: "Etsy Payments Processing (%)", type: "percent", defaultValue: 3.0, min: 0, max: 25, step: "0.1" },
      { id: "paymentFixed", label: "Etsy Payments Fixed Fee", type: "currency", defaultValue: 0.25, min: 0, step: "0.01" },
      {
        id: "offsiteAdsTier",
        label: "Offsite Ads Attribution",
        type: "radio",
        defaultValue: "0",
        options: [
          { value: "0", label: "None (0%)" },
          { value: "12", label: ">$10k Shop (12%)" },
          { value: "15", label: "Standard (15%)" },
        ],
      },
    ],
    overview:
      "Etsy sellers frequently underestimate total deductions because Etsy assesses both its 6.5% transaction fee and Etsy Payments processing fee across the combined item price and buyer-paid shipping. Orders arriving via Offsite Ads trigger an additional 15% fee (or 12% for shops exceeding $10,000 in trailing 12-month sales).",
    formulaExplanation:
      "Gross Buyer Payment = Sale Price + Shipping Charged. Total Fees = Listing Fee + (Gross × Transaction %) + (Gross × Processing % + Fixed Fee) + (Gross × Offsite Ads %). Net Profit = Gross Buyer Payment - Total Fees - COGS - Actual Shipping.",
    workedExample: {
      title: "Handmade Ceramic Mug Sold in US",
      scenario: "Sold for $45 with $6 buyer shipping, $14 COGS, $5.50 postage, and no Offsite Ads.",
      inputsSummary: ["Sale Price: $45.00", "Shipping Charged: $6.00", "COGS: $14.00", "Actual Postage: $5.50", "Fees: $0.20 + 6.5% + (3.0% + $0.25)"],
      outcomeSummary: "Total Etsy Fees: $5.30 | Net Profit: $26.21 (51.39% margin)",
      explanation: "Gross is $51.00. Transaction fee is $3.315, processing is $1.78, and listing fee is $0.20, totaling $5.30 in fees. Subtracting $14.00 COGS and $5.50 shipping leaves $26.21 net profit.",
    },
    faqs: [
      {
        question: "Does Etsy charge fees on shipping?",
        answer: "Yes. Etsy applies its 6.5% transaction fee and Etsy Payments percentage fee to the total order value including buyer-paid shipping and gift wrapping.",
      },
      {
        question: "When is the 12% vs 15% Offsite Ads fee charged?",
        answer: "Etsy charges 15% when an order is attributed to an Offsite Ad for shops under $10,000/year (optional to opt out) and 12% mandatory for shops over $10,000 in trailing 12-month revenue.",
      },
      {
        question: "How do I account for Etsy Plus or Regulatory Operating Fees?",
        answer: "In select European countries, Etsy adds a small Regulatory Operating Fee (typically 0.25%–1.1%). You can add that percentage directly into the Transaction Fee field for precise local margin modeling.",
      },
    ],
    relatedSlugs: ["printify-profit-calculator", "shopify-fee-calculator", "profit-margin-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "ebay-fee-calculator",
    name: "eBay Seller Fee & Profit Calculator",
    shortName: "eBay Fee",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Compute eBay Final Value Fees (including buyer sales tax base), Promoted Listings ad fees, and net seller margin.",
    seoTitle: "eBay Seller Fee & Profit Calculator — Final Value & Ads",
    metaDescription:
      "Calculate eBay Final Value Fees on item price, shipping, and sales tax, plus Promoted Listings ad rates and break-even price.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Default 13.6% + $0.40 mirrors eBay US standard non-store categories. Adjust the percentage if you hold an eBay Store subscription or sell in reduced-fee categories.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Category-Dependent Estimate",
    assumptionIds: ["ebay"],
    presets: [
      {
        id: "ebay-standard",
        label: "Most Categories (13.6% + $0.40)",
        currency: "USD",
        values: { finalValueFeePercent: 13.6, perOrderFee: 0.4, promotedAdPercent: 0 },
      },
      {
        id: "ebay-promoted",
        label: "With 5% Promoted Listings",
        currency: "USD",
        values: { finalValueFeePercent: 13.6, perOrderFee: 0.4, promotedAdPercent: 5 },
      },
    ],
    fields: [
      { id: "salePrice", label: "Item Sale Price", type: "currency", defaultValue: 65, min: 0, step: "0.01" },
      { id: "shippingCharged", label: "Shipping Paid by Buyer", type: "currency", defaultValue: 8, min: 0, step: "0.01" },
      { id: "buyerSalesTax", label: "Buyer Sales Tax Collected", type: "currency", defaultValue: 5.1, min: 0, step: "0.01", helpText: "eBay calculates Final Value Fee on item + shipping + buyer sales tax." },
      { id: "finalValueFeePercent", label: "Final Value Fee (%)", type: "percent", defaultValue: 13.6, min: 0, max: 50, step: "0.05" },
      { id: "perOrderFee", label: "Per-Order Fixed Fee", type: "currency", defaultValue: 0.4, min: 0, step: "0.01" },
      { id: "promotedAdPercent", label: "Promoted Listings Ad Rate (%)", type: "percent", defaultValue: 0, min: 0, max: 50, step: "0.5" },
      { id: "itemCost", label: "Item Cost (COGS)", type: "currency", defaultValue: 25, min: 0, step: "0.01" },
      { id: "shippingCost", label: "Actual Shipping Label Cost", type: "currency", defaultValue: 7.2, min: 0, step: "0.01" },
    ],
    overview:
      "eBay calculates Final Value Fees on the total amount the buyer pays—meaning item price, buyer-paid shipping, and collected sales tax are all included in the fee calculation base even though eBay remits the sales tax directly to the state.",
    formulaExplanation:
      "Fee Base = Item Price + Shipping Charged + Buyer Sales Tax. Final Value Fee = (Fee Base × FVF%) + Per-Order Fee. Promoted Fee = Fee Base × Ad%. Net Profit = (Item Price + Shipping Charged) - Final Value Fee - Promoted Fee - COGS - Actual Shipping.",
    workedExample: {
      title: "Pre-Owned Audio Interface Sale",
      scenario: "$65 item + $8 buyer shipping + $5.10 collected sales tax, 13.6% + $0.40 FVF, $25 COGS, $7.20 shipping label.",
      inputsSummary: ["Fee Base: $78.10", "FVF: 13.6% + $0.40", "Seller Gross: $73.00", "COGS + Label: $32.20"],
      outcomeSummary: "eBay Fee: $11.02 | Net Profit: $29.78 (40.79% margin)",
      explanation: "Final Value Fee on $78.10 equals $10.62 + $0.40 = $11.02. Subtracting $11.02, $25.00 COGS, and $7.20 shipping from $73.00 seller revenue yields $29.78.",
    },
    faqs: [
      {
        question: "Why does buyer sales tax change my eBay fee?",
        answer: "eBay assesses its Final Value Fee percentage on the entire buyer checkout amount including marketplace-collected sales tax.",
      },
      {
        question: "What is the per-order fixed fee on eBay?",
        answer: "For most US orders over $10, eBay charges $0.40 per order ($0.30 for orders $10 or less).",
      },
    ],
    relatedSlugs: ["poshmark-fee-calculator", "mercari-fee-calculator", "amazon-fba-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "amazon-fba-calculator",
    name: "Amazon FBA Fee & Margin Calculator",
    shortName: "Amazon FBA",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Estimate Amazon referral fees (with minimum fee floor), FBA fulfillment pick-and-pack, storage, PPC ads, and unit ROI.",
    seoTitle: "Amazon FBA Profit & Fee Calculator — Referral, Fulfillment & ROI",
    metaDescription:
      "Calculate Amazon FBA unit profit, referral fees, FBA pick-and-pack, storage costs, PPC spend, ROI, and break-even price.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Default referral (15%) and $0.30 minimum match standard Amazon US categories; FBA fulfillment and storage depend on exact unit dimensions and weight tier.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Size-Tier & Category Dependent",
    assumptionIds: ["amazon_fba"],
    fields: [
      { id: "salePrice", label: "Amazon Listing Price", type: "currency", defaultValue: 34.99, min: 0, step: "0.01" },
      { id: "referralPercent", label: "Category Referral Fee (%)", type: "percent", defaultValue: 15, min: 0, max: 45, step: "0.5", helpText: "Most categories are 8%–15%." },
      { id: "minReferralFee", label: "Minimum Referral Fee Floor", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "fbaFulfillmentFee", label: "FBA Pick & Pack Fee / Unit", type: "currency", defaultValue: 3.48, min: 0, step: "0.01" },
      { id: "monthlyStoragePerUnit", label: "Monthly Storage Fee / Unit", type: "currency", defaultValue: 0.18, min: 0, step: "0.01" },
      { id: "inboundShippingPerUnit", label: "Inbound Freight to FBA / Unit", type: "currency", defaultValue: 0.65, min: 0, step: "0.01" },
      { id: "ppcAdCostPerUnit", label: "Estimated PPC Ad Cost / Unit", type: "currency", defaultValue: 3.5, min: 0, step: "0.01" },
      { id: "itemCost", label: "Landed Unit COGS", type: "currency", defaultValue: 8.5, min: 0, step: "0.01" },
    ],
    overview:
      "Amazon FBA unit profitability requires looking beyond the headline 15% referral fee. Pick-and-pack fulfillment, inbound freight, Q4 storage surcharges, and sponsored product PPC spend often consume 40%–55% of retail price.",
    formulaExplanation:
      "Referral Fee = max(Sale Price × Referral%, Minimum Referral Fee). Total Amazon Fees = Referral Fee + FBA Fulfillment + Monthly Storage. Net Unit Profit = Sale Price - Total Amazon Fees - Inbound Freight - PPC Spend - Landed COGS.",
    workedExample: {
      title: "Standard-Size Home Accessory at $34.99",
      scenario: "15% referral ($5.25), $3.48 FBA fulfillment, $0.18 storage, $0.65 inbound freight, $3.50 PPC, $8.50 COGS.",
      inputsSummary: ["Price: $34.99", "Referral: $5.25", "FBA + Storage: $3.66", "Inbound + PPC + COGS: $12.65"],
      outcomeSummary: "Net Profit: $13.43/unit (38.38% margin, 62.3% cost ROI)",
      explanation: "Total costs sum to $21.56, leaving $13.43 per sold unit before fixed Professional account fees ($39.99/mo).",
    },
    faqs: [
      {
        question: "What is the minimum Amazon referral fee?",
        answer: "Amazon typically enforces a $0.30 minimum per-unit referral fee on low-priced items even when 15% of the price is below $0.30.",
      },
      {
        question: "Does this include the $39.99 monthly Professional plan?",
        answer: "Unit calculators exclude fixed monthly plans; divide $39.99 by your monthly unit volume (e.g., $0.40/unit at 100 sales) to check fixed overhead impact.",
      },
    ],
    relatedSlugs: ["walmart-marketplace-calculator", "shopify-fee-calculator", "break-even-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "shopify-fee-calculator",
    name: "Shopify Store Profit & Fee Calculator",
    shortName: "Shopify Fee",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Model Shopify monthly plan tiers, Shopify Payments card fees vs third-party gateway penalties, COGS, and ad spend.",
    seoTitle: "Shopify Profit & Fee Calculator — Basic, Grow & Advanced",
    metaDescription:
      "Calculate monthly Shopify store profit across Basic, Grow, and Advanced plans, including card fees, third-party penalties, and break-even orders.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Plan subscription defaults reflect published US monthly list pricing; toggle Shopify Payments vs external gateway to see transaction penalty impact.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Plan & Gateway Dependent",
    assumptionIds: ["shopify"],
    presets: [
      {
        id: "shopify-basic",
        label: "Basic ($39/mo · 2.9% + $0.30)",
        currency: "USD",
        values: {
          monthlyPlanCost: SHOPIFY_PLANS.basic.monthlyCost,
          cardPercent: SHOPIFY_PLANS.basic.cardPercent,
          cardFixed: SHOPIFY_PLANS.basic.cardFixed,
          thirdPartyFeePercent: SHOPIFY_PLANS.basic.thirdPartyPenaltyPercent,
          useShopifyPayments: true,
        },
      },
      {
        id: "shopify-grow",
        label: "Grow ($105/mo · 2.7% + $0.30)",
        currency: "USD",
        values: {
          monthlyPlanCost: SHOPIFY_PLANS.grow.monthlyCost,
          cardPercent: SHOPIFY_PLANS.grow.cardPercent,
          cardFixed: SHOPIFY_PLANS.grow.cardFixed,
          thirdPartyFeePercent: SHOPIFY_PLANS.grow.thirdPartyPenaltyPercent,
          useShopifyPayments: true,
        },
      },
      {
        id: "shopify-advanced",
        label: "Advanced ($399/mo · 2.5% + $0.30)",
        currency: "USD",
        values: {
          monthlyPlanCost: SHOPIFY_PLANS.advanced.monthlyCost,
          cardPercent: SHOPIFY_PLANS.advanced.cardPercent,
          cardFixed: SHOPIFY_PLANS.advanced.cardFixed,
          thirdPartyFeePercent: SHOPIFY_PLANS.advanced.thirdPartyPenaltyPercent,
          useShopifyPayments: true,
        },
      },
    ],
    fields: [
      { id: "averageOrderValue", label: "Average Order Value (AOV)", type: "currency", defaultValue: 68, min: 0, step: "0.01" },
      { id: "monthlyOrders", label: "Monthly Orders", type: "number", defaultValue: 180, min: 0, step: "1" },
      { id: "useShopifyPayments", label: "Using Shopify Payments (waives extra gateway fee)", type: "checkbox", defaultValue: true },
      { id: "cardPercent", label: "Card Processing Rate (%)", type: "percent", defaultValue: 2.9, min: 0, max: 15, step: "0.1" },
      { id: "cardFixed", label: "Card Fixed Fee / Order", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "thirdPartyFeePercent", label: "3rd-Party Gateway Penalty (%)", type: "percent", defaultValue: 2.0, min: 0, max: 10, step: "0.1", helpText: "Applied only if Shopify Payments is unchecked." },
      { id: "monthlyPlanCost", label: "Monthly Shopify Plan Cost", type: "currency", defaultValue: 39, min: 0, step: "1" },
      { id: "cogsPerOrder", label: "Average Product COGS / Order", type: "currency", defaultValue: 22, min: 0, step: "0.01" },
      { id: "shippingSubsidyPerOrder", label: "Net Shipping Cost / Order", type: "currency", defaultValue: 5, min: 0, step: "0.01" },
      { id: "adSpendMonthly", label: "Monthly Ad & App Spend", type: "currency", defaultValue: 1500, min: 0, step: "1" },
    ],
    overview:
      "Shopify profit modeling balances fixed subscription tiers against marginal card fee savings. Upgrading from Basic to Grow saves 0.2% per transaction while increasing fixed monthly cost by $66—making upgrades profitable once monthly volume exceeds roughly $33,000.",
    formulaExplanation:
      "Per-Order Fee = AOV × Card% + Fixed + (3rd-Party Penalty% if not Shopify Payments). Monthly Profit = (AOV × Orders) - (Orders × [Per-Order Fee + COGS + Shipping]) - Plan Cost - Ad Spend.",
    workedExample: {
      title: "DTC Brand on Basic Plan with 180 Orders/Mo",
      scenario: "AOV $68, 180 orders ($12,240 revenue), Shopify Payments 2.9% + $0.30, $39 plan, $22 COGS, $5 shipping, $1,500 ads.",
      inputsSummary: ["Revenue: $12,240", "Processing: $408.96", "COGS + Ship: $4,860", "Plan + Ads: $1,539"],
      outcomeSummary: "Monthly Net Profit: $5,432.04 ($30.18/order) | Break-even: 40 orders/mo",
      explanation: "Each $68 order contributes $38.73 before fixed costs; 40 monthly orders cover the $1,539 plan + ad spend.",
    },
    faqs: [
      {
        question: "When should I upgrade from Shopify Basic to Grow?",
        answer: "Comparing the $66/mo monthly list price gap against 0.2% card rate savings (and 1% third-party fee savings), Grow breaks even around $33,000/month using Shopify Payments or $6,600/month with a third-party gateway.",
      },
      {
        question: "Does Shopify charge extra if I use an external payment processor?",
        answer: "Yes. Bypassing Shopify Payments triggers an additional 2.0% fee on Basic, 1.0% on Grow, and 0.6% on Advanced.",
      },
    ],
    relatedSlugs: ["woocommerce-profit-calculator", "stripe-fee-calculator", "customer-acquisition-cost-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "tiktok-shop-fee-calculator",
    name: "TikTok Shop Seller Fee & Profit Calculator",
    shortName: "TikTok Shop",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Calculate TikTok Shop referral commissions, creator affiliate payouts, ad CPA, and net unit profit.",
    seoTitle: "TikTok Shop Fee & Profit Calculator — Referral & Affiliate Cuts",
    metaDescription:
      "Model TikTok Shop 6% referral fees, creator affiliate commissions, paid ads CPA, fulfillment shipping, and net margin.",
    popular: true,
    recentlyUpdated: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Default 6% referral commission reflects standard US TikTok Shop categories; affiliate commission and ad CPA depend on your campaign terms.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Referral & Affiliate Model",
    assumptionIds: ["tiktok_shop"],
    fields: [
      { id: "salePrice", label: "Product Sale Price", type: "currency", defaultValue: 29.99, min: 0, step: "0.01" },
      { id: "shippingCharged", label: "Shipping Paid by Buyer", type: "currency", defaultValue: 0, min: 0, step: "0.01" },
      { id: "referralPercent", label: "TikTok Referral Fee (%)", type: "percent", defaultValue: 6, min: 0, max: 30, step: "0.25" },
      { id: "affiliateCommissionPercent", label: "Creator Affiliate Commission (%)", type: "percent", defaultValue: 15, min: 0, max: 80, step: "0.5" },
      { id: "adCostPerOrder", label: "TikTok Ads Cost / Order", type: "currency", defaultValue: 4.5, min: 0, step: "0.01" },
      { id: "fulfillmentShippingCost", label: "Fulfillment & Shipping Cost", type: "currency", defaultValue: 4.95, min: 0, step: "0.01" },
      { id: "itemCost", label: "Product Cost (COGS)", type: "currency", defaultValue: 6.2, min: 0, step: "0.01" },
    ],
    overview:
      "TikTok Shop's lower base referral commission (typically 6% in the US) enables generous creator affiliate payouts—frequently 10% to 25%. This calculator combines platform referral, creator commission, shipping subsidies, and ad spend so viral volume stays profitable.",
    formulaExplanation:
      "Gross Order = Sale Price + Buyer Shipping. Referral Fee = Gross Order × Referral%. Affiliate Payout = Sale Price × Affiliate%. Net Profit = Gross Order - Referral Fee - Affiliate Payout - Ad Cost - Shipping - COGS.",
    workedExample: {
      title: "Beauty Serum Sold via Creator Affiliate",
      scenario: "$29.99 free shipping, 6% TikTok referral, 15% affiliate cut, $4.50 ad CPA, $4.95 postage, $6.20 COGS.",
      inputsSummary: ["Price: $29.99", "6% Referral: $1.80", "15% Affiliate: $4.50", "Ads + Ship + COGS: $15.65"],
      outcomeSummary: "Net Profit: $8.04/unit (26.82% margin) | Break-even: $19.81",
      explanation: "Total platform and affiliate fees equal $6.30, leaving $8.04 net per unit after fulfillment and acquisition costs.",
    },
    faqs: [
      {
        question: "Does TikTok Shop charge a separate credit card fee?",
        answer: "TikTok Shop US wraps standard payment processing into its category referral fee structure rather than charging a separate Stripe-style fee.",
      },
      {
        question: "Are affiliate commissions paid on shipping?",
        answer: "Standard creator affiliate commissions are calculated on item price net of discounts, excluding shipping and taxes.",
      },
    ],
    relatedSlugs: ["affiliate-commission-calculator", "amazon-fba-calculator", "ugc-pricing-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "walmart-marketplace-calculator",
    name: "Walmart Marketplace Referral Fee & Profit Calculator",
    shortName: "Walmart Marketplace",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Estimate Walmart Marketplace category referral fees, WFS fulfillment charges, COGS, and unit margins.",
    seoTitle: "Walmart Marketplace Fee & Profit Calculator — Referral & WFS",
    metaDescription:
      "Calculate Walmart Marketplace referral fees (6%–15%), WFS fulfillment charges, shipping, and break-even selling price.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Walmart Marketplace operates primarily in USD for US sellers with $0 monthly fees; verify category referral percentage in Walmart Seller Center.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Category-Dependent Estimate",
    assumptionIds: ["walmart_marketplace"],
    fields: [
      { id: "salePrice", label: "Item Sale Price", type: "currency", defaultValue: 39.99, min: 0, step: "0.01" },
      { id: "shippingCharged", label: "Buyer Shipping Charged", type: "currency", defaultValue: 0, min: 0, step: "0.01" },
      { id: "referralPercent", label: "Category Referral Fee (%)", type: "percent", defaultValue: 15, min: 0, max: 30, step: "0.5" },
      { id: "wfsFulfillmentFee", label: "WFS Fulfillment Fee", type: "currency", defaultValue: 3.45, min: 0, step: "0.01" },
      { id: "itemCost", label: "Product COGS", type: "currency", defaultValue: 12, min: 0, step: "0.01" },
      { id: "shippingCost", label: "Inbound / Self-Ship Cost", type: "currency", defaultValue: 0.9, min: 0, step: "0.01" },
    ],
    overview:
      "Walmart Marketplace charges zero monthly platform fees and assesses category-based referral commissions ranging mostly from 8% (consumer electronics) to 15% (home, apparel, beauty), plus optional Walmart Fulfillment Services (WFS) pick-and-pack fees.",
    formulaExplanation:
      "Gross Order = Sale Price + Shipping Charged. Referral Fee = Gross Order × Referral%. Net Profit = Gross Order - Referral Fee - WFS Fee - COGS - Shipping Cost.",
    workedExample: {
      title: "Kitchen Gadget via WFS",
      scenario: "$39.99 free shipping, 15% referral ($6.00), $3.45 WFS fee, $12 COGS, $0.90 inbound freight.",
      inputsSummary: ["Price: $39.99", "Referral: 15%", "WFS: $3.45", "COGS + Inbound: $12.90"],
      outcomeSummary: "Net Profit: $17.64/unit (44.11% margin) | Break-even: $19.24",
      explanation: "Total costs of $22.35 subtracted from $39.99 yield $17.64 net profit per unit.",
    },
    faqs: [
      {
        question: "Does Walmart Marketplace have a monthly subscription fee?",
        answer: "No. Walmart Marketplace charges $0 monthly subscription or setup fees, charging referral commissions only when items sell.",
      },
      {
        question: "How is Walmart referral fee calculated when I charge shipping?",
        answer: "Walmart calculates referral percentage on the total sales price paid by the buyer, including buyer-paid shipping.",
      },
    ],
    relatedSlugs: ["amazon-fba-calculator", "ebay-fee-calculator", "profit-margin-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "depop-fee-calculator",
    name: "Depop Seller Fee & Payout Calculator",
    shortName: "Depop Fee",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Calculate Depop 0% domestic selling fee markets (US/UK/AU), Depop Payments card processing, and Boosted Listing cuts.",
    seoTitle: "Depop Fee & Profit Calculator — US, UK, AU & Boosted Fees",
    metaDescription:
      "Calculate Depop payouts across US, UK, Australia, and international markets including Depop Payments processing and optional 12% Boosted fees.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Market presets update exact published selling fees and Depop Payments rates for US (USD), UK (GBP), and Australia (AUD).",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Region-Specific Policy",
    assumptionIds: ["depop"],
    presets: [
      {
        id: "depop-us",
        label: "US (0% + 3.3% + $0.45)",
        currency: "USD",
        values: {
          commissionPercent: DEPOP_RATES_BY_REGION.us.commissionPercent,
          processingPercent: DEPOP_RATES_BY_REGION.us.processingPercent,
          processingFixed: DEPOP_RATES_BY_REGION.us.processingFixed,
        },
      },
      {
        id: "depop-uk",
        label: "UK (0% + 2.9% + £0.30)",
        currency: "GBP",
        values: {
          commissionPercent: DEPOP_RATES_BY_REGION.uk.commissionPercent,
          processingPercent: DEPOP_RATES_BY_REGION.uk.processingPercent,
          processingFixed: DEPOP_RATES_BY_REGION.uk.processingFixed,
        },
      },
      {
        id: "depop-au",
        label: "Australia (0% + 2.6% + A$0.30)",
        currency: "AUD",
        values: {
          commissionPercent: DEPOP_RATES_BY_REGION.au.commissionPercent,
          processingPercent: DEPOP_RATES_BY_REGION.au.processingPercent,
          processingFixed: DEPOP_RATES_BY_REGION.au.processingFixed,
        },
      },
      {
        id: "depop-intl",
        label: "Other Regions (10% + Processing)",
        currency: "USD",
        values: {
          commissionPercent: DEPOP_RATES_BY_REGION.intl.commissionPercent,
          processingPercent: DEPOP_RATES_BY_REGION.intl.processingPercent,
          processingFixed: DEPOP_RATES_BY_REGION.intl.processingFixed,
        },
      },
    ],
    fields: [
      { id: "salePrice", label: "Item Sale Price", type: "currency", defaultValue: 40, min: 0, step: "0.01" },
      { id: "shippingCharged", label: "Shipping Charged to Buyer", type: "currency", defaultValue: 6, min: 0, step: "0.01" },
      { id: "buyerTax", label: "Buyer Sales Tax / VAT (for Processing)", type: "currency", defaultValue: 3.2, min: 0, step: "0.01" },
      { id: "commissionPercent", label: "Depop Selling Fee (%)", type: "percent", defaultValue: 0, min: 0, max: 30, step: "0.5" },
      { id: "processingPercent", label: "Depop Payments Rate (%)", type: "percent", defaultValue: 3.3, min: 0, max: 15, step: "0.1" },
      { id: "processingFixed", label: "Depop Payments Fixed Fee", type: "currency", defaultValue: 0.45, min: 0, step: "0.01" },
      { id: "boostedListing", label: "Sold via Boosted Listing", type: "checkbox", defaultValue: false },
      { id: "boostFeePercent", label: "Boosted Listing Fee (%)", type: "percent", defaultValue: 12, min: 0, max: 30, step: "0.5" },
      { id: "itemCost", label: "Original Item Cost", type: "currency", defaultValue: 12, min: 0, step: "0.01" },
      { id: "shippingCost", label: "Actual Shipping Cost", type: "currency", defaultValue: 6, min: 0, step: "0.01" },
    ],
    overview:
      "Depop eliminated its 10% standard selling fee in the US, UK, and Australia for domestic listings while retaining Depop Payments processing (assessed on item + shipping + buyer tax) and optional ~12% Boosted Listing charges.",
    formulaExplanation:
      "Processing Base = Item Price + Shipping Charged + Buyer Tax. Processing Fee = (Processing Base × Processing%) + Fixed. Total Fees = Selling Fee + Processing Fee + Boosted Fee. Net Profit = (Item + Shipping) - Total Fees - COGS - Actual Shipping.",
    workedExample: {
      title: "Vintage Jacket Sold in US Without Boost",
      scenario: "$40 item + $6 buyer shipping + $3.20 buyer tax, US 0% selling + (3.3% + $0.45) processing, $12 item cost, $6 label.",
      inputsSummary: ["Processing Base: $49.20", "Depop Processing: $2.07", "COGS + Label: $18.00"],
      outcomeSummary: "Net Payout: $43.93 | Net Profit: $25.93 (56.37% margin)",
      explanation: "Processing takes 3.3% of $49.20 ($1.62) + $0.45 = $2.07, leaving $25.93 after item cost and label.",
    },
    faqs: [
      {
        question: "Why does buyer tax affect my Depop Payments fee?",
        answer: "Card processors charge processing fees across the full checkout total collected from the buyer, including sales tax.",
      },
      {
        question: "When does Depop charge the Boosted Listing fee?",
        answer: "The ~12% Boosted fee applies only if a buyer clicks your boosted listing and completes the purchase within Depop's attribution window.",
      },
    ],
    relatedSlugs: ["poshmark-fee-calculator", "mercari-fee-calculator", "ebay-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "poshmark-fee-calculator",
    name: "Poshmark Commission & Earnings Calculator",
    shortName: "Poshmark Fee",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Exact Poshmark US tiered payout calculator ($2.95 flat under $15; 20% at $15+) including shipping discounts.",
    seoTitle: "Poshmark Fee & Earnings Calculator — Payout & Break-Even",
    metaDescription:
      "Calculate your exact Poshmark net payout and profit using the $2.95 flat fee (<$15) vs 20% commission ($15+) rules.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    allowedCurrencies: ["USD", "CAD"],
    currencyPolicyNote:
      "Uses Poshmark's published US fee tiers ($2.95 under $15; 20% at $15+). Canadian sellers should note local CA$ thresholds differ slightly.",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Published Threshold Formula",
    assumptionIds: ["poshmark"],
    fields: [
      { id: "salePrice", label: "Accepted Listing Price", type: "currency", defaultValue: 35, min: 0, step: "0.01" },
      { id: "shippingDiscountOffered", label: "Shipping Discount Offered by Seller", type: "currency", defaultValue: 0, min: 0, step: "0.01", helpText: "E.g. $2.00 or $4.99 Closet Clear Out / Offer to Likers discount." },
      { id: "itemCost", label: "Item Cost (COGS)", type: "currency", defaultValue: 10, min: 0, step: "0.01" },
      { id: "packagingCost", label: "Packaging & Supplies", type: "currency", defaultValue: 0.5, min: 0, step: "0.01" },
    ],
    overview:
      "Poshmark keeps seller pricing straightforward with zero listing fees and a binary commission rule in the US: any sale under $15 incurs a flat $2.95 fee, while sales of $15 or more incur a 20% commission. Standard shipping labels are paid directly by the buyer unless you offer a shipping discount.",
    formulaExplanation:
      "If Sale Price < $15: Fee = $2.95. If Sale Price >= $15: Fee = Sale Price × 20%. Net Payout = Sale Price - Fee - Shipping Discount. Net Profit = Net Payout - COGS - Packaging.",
    workedExample: {
      title: "Denim Sale at $35 vs $14",
      scenario: "Item sold at $35 with $0 shipping discount, $10 COGS, $0.50 packaging.",
      inputsSummary: ["Sale Price: $35.00", "20% Fee: $7.00", "COGS + Supplies: $10.50"],
      outcomeSummary: "Poshmark Payout: $28.00 | Net Profit: $17.50 (50.00% margin)",
      explanation: "Because $35 is >= $15, Poshmark takes $7.00 (20%), leaving $28.00 payout and $17.50 net profit.",
    },
    faqs: [
      {
        question: "Why can selling an item at $15 earn less than $14 on Poshmark?",
        answer: "At $14, the flat $2.95 fee leaves $11.05. At $15, the 20% fee takes $3.00, leaving $12.00—still higher, while $14.75 is the exact mathematical crossover point ($2.95 / 0.20).",
      },
      {
        question: "Who pays for Poshmark shipping?",
        answer: "By default, buyers pay for Poshmark's Priority Mail shipping label; sellers only pay if they voluntarily send an Offer to Likers shipping discount.",
      },
    ],
    relatedSlugs: ["depop-fee-calculator", "mercari-fee-calculator", "ebay-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "mercari-fee-calculator",
    name: "Mercari Seller Fee & Net Payout Calculator",
    shortName: "Mercari Fee",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Calculate Mercari's 10% flat seller fee on item + buyer shipping, carrier postage, instant pay fees, and net profit.",
    seoTitle: "Mercari Fee & Payout Calculator — Seller Net Earnings",
    metaDescription:
      "Calculate your net payout and profit on Mercari with the 10% flat selling fee, shipping label cost, and instant transfer fees.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    allowedCurrencies: ["USD"],
    currencyPolicyNote:
      "Mercari US operates in USD. Standard ACH direct deposits carry $0 transfer fee; Instant Pay adds a flat fee.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "US Marketplace Schedule",
    assumptionIds: ["mercari"],
    fields: [
      { id: "salePrice", label: "Item Sale Price", type: "currency", defaultValue: 50, min: 0, step: "0.01" },
      { id: "buyerPaidShipping", label: "Buyer-Paid Shipping Collected", type: "currency", defaultValue: 0, min: 0, step: "0.01", helpText: "Enter 0 if offering Free Shipping." },
      { id: "sellerFeePercent", label: "Mercari Seller Fee (%)", type: "percent", defaultValue: 10, min: 0, max: 30, step: "0.5" },
      { id: "instantPayFee", label: "Instant Pay Withdrawal Fee", type: "currency", defaultValue: 0, min: 0, step: "0.50", helpText: "0 for free ACH direct deposit; $3 if using Instant Pay." },
      { id: "itemCost", label: "Item Cost (COGS)", type: "currency", defaultValue: 18, min: 0, step: "0.01" },
      { id: "sellerShippingCost", label: "Seller-Paid Shipping Label Cost", type: "currency", defaultValue: 6.5, min: 0, step: "0.01" },
    ],
    overview:
      "Under Mercari's current US fee structure, sellers pay a flat 10% selling fee applied across item price plus buyer-paid shipping (with $0 separate payment processing fee on current listings). Free shipping offers require factoring the label directly out of net proceeds.",
    formulaExplanation:
      "Fee Base = Sale Price + Buyer-Paid Shipping. Mercari Fee = Fee Base × Seller Fee%. Net Profit = Fee Base - Mercari Fee - Carrier Shipping Label - Instant Pay Fee - COGS.",
    workedExample: {
      title: "Collectible Sold with Free Shipping",
      scenario: "$50 sale price, $0 buyer shipping, 10% Mercari fee ($5.00), $6.50 seller label, $0 ACH deposit, $18 COGS.",
      inputsSummary: ["Gross: $50.00", "10% Mercari Fee: $5.00", "Label: $6.50", "COGS: $18.00"],
      outcomeSummary: "Mercari Payout: $38.50 | Net Profit: $20.50 (41.00% margin)",
      explanation: "After subtracting $5.00 Mercari fee and $6.50 shipping label, payout is $38.50 and net profit after $18 COGS is $20.50.",
    },
    faqs: [
      {
        question: "Does Mercari charge a payment processing fee to sellers?",
        answer: "On current active US Mercari listings, the separate seller payment processing fee is $0 alongside the 10% flat selling fee.",
      },
      {
        question: "How much does Mercari charge for bank withdrawals?",
        answer: "Standard ACH direct deposit to a linked US checking account is $0; Instant Pay carries a flat transfer fee.",
      },
    ],
    relatedSlugs: ["poshmark-fee-calculator", "depop-fee-calculator", "ebay-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "woocommerce-profit-calculator",
    name: "WooCommerce Payment & Store Profit Calculator",
    shortName: "WooCommerce Profit",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Model self-hosted WooCommerce store unit economics with 0% platform commission, gateway fees, hosting, and ads.",
    seoTitle: "WooCommerce Profit & Gateway Fee Calculator",
    metaDescription:
      "Calculate WooCommerce monthly net profit, gateway fees, hosting and extension costs, and break-even monthly orders.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Calculations run natively in your selected currency. Adjust gateway rates and monthly hosting overhead to match your stack.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Custom Overhead Model",
    assumptionIds: ["woocommerce", "stripe"],
    fields: [
      { id: "averageOrderValue", label: "Average Order Value", type: "currency", defaultValue: 75, min: 0, step: "0.01" },
      { id: "monthlyOrders", label: "Monthly Orders", type: "number", defaultValue: 140, min: 0, step: "1" },
      { id: "gatewayPercent", label: "Payment Gateway Fee (%)", type: "percent", defaultValue: 2.9, min: 0, max: 15, step: "0.1" },
      { id: "gatewayFixed", label: "Gateway Fixed Fee / Order", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "monthlyHostingAndPlugins", label: "Hosting, CDN & Paid Plugins / Mo", type: "currency", defaultValue: 55, min: 0, step: "1" },
      { id: "cogsPerOrder", label: "Average COGS / Order", type: "currency", defaultValue: 26, min: 0, step: "0.01" },
      { id: "shippingCostPerOrder", label: "Net Shipping Cost / Order", type: "currency", defaultValue: 6, min: 0, step: "0.01" },
      { id: "monthlyMarketingSpend", label: "Monthly Ad & Marketing Spend", type: "currency", defaultValue: 1200, min: 0, step: "1" },
    ],
    overview:
      "Unlike hosted marketplaces, WooCommerce charges 0% platform transaction fees—your only variable per-order payment expense is your processor (WooPayments, Stripe, or PayPal). Balancing fixed managed-hosting and plugin renewals against monthly volume reveals your true operating leverage.",
    formulaExplanation:
      "Monthly Revenue = AOV × Orders. Gateway Cost = Orders × (AOV × Gateway% + Fixed). Net Profit = Revenue - Gateway Cost - Hosting/Plugins - (COGS + Shipping) × Orders - Marketing.",
    workedExample: {
      title: "Self-Hosted Specialty Coffee Store",
      scenario: "$75 AOV, 140 orders/mo ($10,500), 2.9% + $0.30 gateway, $55 hosting/plugins, $26 COGS, $6 shipping, $1,200 ads.",
      inputsSummary: ["Revenue: $10,500", "Gateway: $346.50", "COGS + Ship: $4,480", "Hosting + Ads: $1,255"],
      outcomeSummary: "Monthly Net Profit: $4,418.50 ($31.56/order) | Break-even: 31 orders/mo",
      explanation: "With $40.53 unit contribution margin after gateway, COGS, and shipping, 31 monthly orders cover fixed hosting and marketing.",
    },
    faqs: [
      {
        question: "Does WooCommerce charge a percentage per sale?",
        answer: "No. WooCommerce is open-source software and charges 0% commission on sales; you only pay standard processor fees like Stripe or PayPal.",
      },
      {
        question: "Should I amortize annual plugin licenses monthly?",
        answer: "Yes. Divide yearly extension renewals (e.g., $240/yr = $20/mo) and add them to Monthly Hosting & Plugins.",
      },
    ],
    relatedSlugs: ["shopify-fee-calculator", "stripe-fee-calculator", "break-even-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "printify-profit-calculator",
    name: "Printify Print-on-Demand Profit Calculator",
    shortName: "Printify Profit",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Compare Printify Free vs Premium (20% discount), fulfillment shipping, sales channel fees, and subscription break-even.",
    seoTitle: "Printify Profit Calculator — Free vs Premium & Margins",
    metaDescription:
      "Calculate Printify print-on-demand unit profit, Etsy/Shopify channel fees, and exact order volume needed to justify Printify Premium.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Supports all 6 currencies natively. Printify Premium monthly subscription defaults to $39/mo ($24.99/mo billed annually).",
    isEstimateHeavy: true,
    estimateBadgeLabel: "POD & Channel Estimate",
    assumptionIds: ["printify"],
    fields: [
      { id: "retailPrice", label: "Storefront Retail Price", type: "currency", defaultValue: 32, min: 0, step: "0.01" },
      { id: "shippingCharged", label: "Shipping Charged to Buyer", type: "currency", defaultValue: 4.99, min: 0, step: "0.01" },
      { id: "baseProductCost", label: "Printify Catalog Base Cost", type: "currency", defaultValue: 11.5, min: 0, step: "0.01" },
      { id: "printifyShippingCost", label: "Printify Provider Shipping Fee", type: "currency", defaultValue: 4.75, min: 0, step: "0.01" },
      { id: "isPremiumPlan", label: "Printify Premium Plan Active (Base Discount)", type: "checkbox", defaultValue: false },
      { id: "premiumDiscountPercent", label: "Premium Base Discount (%)", type: "percent", defaultValue: 20, min: 0, max: 35, step: "1" },
      { id: "channelFeePercent", label: "Sales Channel Fee (%)", type: "percent", defaultValue: 9.5, min: 0, max: 30, step: "0.1", helpText: "E.g. ~9.5% for Etsy (6.5% + 3%) or ~2.9% for Shopify Payments." },
      { id: "channelFixedFee", label: "Channel Fixed Fee / Order", type: "currency", defaultValue: 0.45, min: 0, step: "0.01" },
      { id: "monthlySalesVolume", label: "Monthly Units Sold", type: "number", defaultValue: 60, min: 0, step: "1" },
      { id: "monthlyPrintifySubCost", label: "Printify Premium Monthly Cost", type: "currency", defaultValue: 39, min: 0, step: "0.01" },
    ],
    overview:
      "Printify acts as a print-on-demand production network connecting your storefront (Etsy, Shopify, TikTok Shop) to print providers. Upgrading to Printify Premium trims catalog base prices by up to ~20%, so knowing your exact monthly order threshold prevents overpaying on low-volume stores.",
    formulaExplanation:
      "Effective Base = Base Cost × (1 - Premium% if active). Channel Fee = Gross Order × Channel% + Fixed. Monthly Net Profit = (Gross Order - Effective Base - Shipping - Channel Fee) × Monthly Units - Subscription Cost.",
    workedExample: {
      title: "60 Graphic Tees Sold Monthly on Etsy (Free Plan)",
      scenario: "$32 tee + $4.99 buyer shipping, $11.50 Printify base, $4.75 shipping, 9.5% + $0.45 channel fee, 60 units.",
      inputsSummary: ["Gross Order: $36.99", "Printify + Shipping: $16.25", "Channel Fee: $3.96"],
      outcomeSummary: "Unit Profit: $16.78 | Monthly Net: $1,006.56 | Premium Break-Even: 17 orders/mo",
      explanation: "Each unit clears $16.78. Because 20% off $11.50 saves $2.30/unit, upgrading to $39/mo Premium becomes net-positive at 17 orders/month.",
    },
    faqs: [
      {
        question: "When is Printify Premium worth paying for?",
        answer: "Divide your monthly Premium subscription ($39 monthly or $24.99/mo billed yearly) by your average per-unit base cost savings (~20% of catalog base cost). Above that monthly unit count, Premium increases profit.",
      },
      {
        question: "Does Printify charge sales tax?",
        answer: "Depending on nexus and resale certificates, Printify may charge tax on production unless you submit valid sales tax exemption documentation.",
      },
    ],
    relatedSlugs: ["printful-profit-calculator", "etsy-fee-calculator", "redbubble-margin-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "printful-profit-calculator",
    name: "Printful Print-on-Demand Margin Calculator",
    shortName: "Printful Margin",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Calculate Printful fulfillment base cost, extra print placements, Growth discounts, storefront fees, and unit profit.",
    seoTitle: "Printful Profit & Margin Calculator — POD Fulfillment Costs",
    metaDescription:
      "Calculate Printful POD unit profit including extra print placements, shipping, Growth plan discounts, and storefront processing fees.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Supports all 6 global currencies natively. Enter Printful catalog and shipping pricing in the same currency as your storefront.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Fulfillment & Placement Model",
    assumptionIds: ["printful"],
    fields: [
      { id: "retailPrice", label: "Retail Price", type: "currency", defaultValue: 38, min: 0, step: "0.01" },
      { id: "shippingCharged", label: "Buyer Shipping Charged", type: "currency", defaultValue: 5.5, min: 0, step: "0.01" },
      { id: "printfulBasePrice", label: "Printful Base Product Price", type: "currency", defaultValue: 15.95, min: 0, step: "0.01" },
      { id: "extraPlacementFee", label: "Back/Sleeve Print & Label Add-Ons", type: "currency", defaultValue: 3.5, min: 0, step: "0.01" },
      { id: "printfulShipping", label: "Printful Shipping Rate", type: "currency", defaultValue: 4.69, min: 0, step: "0.01" },
      { id: "growthDiscountPercent", label: "Growth Plan / Volume Discount (%)", type: "percent", defaultValue: 0, min: 0, max: 35, step: "1" },
      { id: "monthlySubscription", label: "Monthly Growth Subscription", type: "currency", defaultValue: 0, min: 0, step: "0.01" },
      { id: "storefrontFeePercent", label: "Storefront / Card Fee (%)", type: "percent", defaultValue: 2.9, min: 0, max: 30, step: "0.1" },
      { id: "storefrontFixedFee", label: "Storefront Fixed Fee", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "monthlyUnits", label: "Monthly Units Sold", type: "number", defaultValue: 45, min: 0, step: "1" },
    ],
    overview:
      "Printful manages fulfillment in-house, making quality predictable while adding unit costs for extra placements (back prints, sleeve prints, inside neck labels). Modeling placement add-ons prevents surprise margin compression on hoodies and embroidered apparel.",
    formulaExplanation:
      "Fulfillment Cost = (Base + Extra Placements) × (1 - Growth Discount%) + Shipping. Storefront Fee = Gross Order × Fee% + Fixed. Monthly Net Profit = (Gross Order - Fulfillment - Storefront Fee) × Units - Monthly Subscription.",
    workedExample: {
      title: "Custom Front+Back Hoodie/Tee on Shopify",
      scenario: "$38 retail + $5.50 buyer shipping ($43.50), $15.95 base + $3.50 back print + $4.69 shipping, 2.9% + $0.30 card fee, 45 units.",
      inputsSummary: ["Gross: $43.50", "Printful Total: $24.14", "Card Fee: $1.56"],
      outcomeSummary: "Unit Profit: $17.80 | Monthly Net: $800.93 (40.92% margin)",
      explanation: "After $24.14 fulfillment and $1.56 payment processing, each item nets $17.80 across 45 monthly units.",
    },
    faqs: [
      {
        question: "Do extra print placements significantly affect Printful profit?",
        answer: "Yes. Adding a back print, sleeve logo, or custom neck label adds several dollars per garment and should always be included in unit cost.",
      },
      {
        question: "Can I use Printful without a monthly subscription?",
        answer: "Yes. Printful's Free plan has $0 monthly software cost and charges strictly per fulfilled order.",
      },
    ],
    relatedSlugs: ["printify-profit-calculator", "shopify-fee-calculator", "markup-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "redbubble-margin-calculator",
    name: "Redbubble Artist Margin & Earnings Calculator",
    shortName: "Redbubble Margin",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Compute Redbubble retail price, artist markup %, Standard/Premium/Pro account tier fees, and excess markup deductions.",
    seoTitle: "Redbubble Artist Margin & Tier Fee Calculator",
    metaDescription:
      "Calculate real Redbubble artist payouts across Standard (50%), Premium (20%), and Pro (0%) account tiers plus excess markup rules.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Calculations apply Redbubble's published markup formula and tier deduction percentages natively in your selected currency.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Account Tier Schedule",
    assumptionIds: ["redbubble"],
    fields: [
      { id: "basePrice", label: "Redbubble Base Product Price", type: "currency", defaultValue: 20, min: 0, step: "0.01" },
      { id: "artistMarkupPercent", label: "Artist Markup (%)", type: "percent", defaultValue: 20, min: 0, max: 300, step: "1", helpText: "Default is 20%. Markups above 20% trigger excess markup rules." },
      {
        id: "accountTier",
        label: "Redbubble Account Tier",
        type: "radio",
        defaultValue: "standard",
        options: [
          { value: "standard", label: "Standard (50% fee)" },
          { value: "premium", label: "Premium (20% fee)" },
          { value: "pro", label: "Pro (0% fee)" },
        ],
      },
      { id: "unitsSoldMonthly", label: "Monthly Units Sold", type: "number", defaultValue: 50, min: 0, step: "1" },
      { id: "applyExcessMarkupRule", label: "Apply 50% Excess Markup Fee (>20% markup)", type: "checkbox", defaultValue: true },
    ],
    overview:
      "Redbubble sets a manufacturing base price and lets artists add a percentage markup on top. However, account tier fees (50% on Standard, 20% on Premium, 0% on Pro) and an additional 50% fee on margin earned above a 20% markup dramatically impact artist payouts.",
    formulaExplanation:
      "Retail Price = Base × (1 + Markup%). Gross Margin = Base × Markup%. Excess Portion above 20% incurs 50% fee when enabled. Remaining earnings are reduced by Account Tier Fee (50% / 20% / 0%).",
    workedExample: {
      title: "Standard Tier Sticker/Tee at 20% vs 40% Markup",
      scenario: "$20 base price, 20% artist markup ($4 gross margin), Standard tier (50% account fee), 50 monthly sales.",
      inputsSummary: ["Base: $20.00", "Retail: $24.00", "Gross Margin: $4.00", "Standard Tier Fee: 50%"],
      outcomeSummary: "Net Per Unit: $2.00 | Monthly Payout: $100.00",
      explanation: "At 20% markup there is $0 excess markup fee, and the 50% Standard account fee halves the $4.00 gross margin to $2.00 net per sale.",
    },
    faqs: [
      {
        question: "What happens if I raise my Redbubble markup above 20%?",
        answer: "Redbubble applies an additional 50% fee specifically to the portion of artist margin generated above the 20% markup threshold before or alongside account tier deductions.",
      },
      {
        question: "How do I avoid the 50% Redbubble account fee?",
        answer: "Accounts classified by Redbubble as Premium pay a reduced 20% tier fee, while Pro accounts pay 0% account tier fee.",
      },
    ],
    relatedSlugs: ["printify-profit-calculator", "printful-profit-calculator", "markup-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "gumroad-fee-calculator",
    name: "Gumroad Creator Fee & Payout Calculator",
    shortName: "Gumroad Fee",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Calculate Gumroad direct sales (10% + $0.50 + processing) vs Gumroad Discover (30% flat) and reverse gross-up price.",
    seoTitle: "Gumroad Fee & Payout Calculator — Direct vs Discover",
    metaDescription:
      "Calculate exact Gumroad creator payouts for Direct links (10% + $0.50 + card fees) and Discover marketplace sales (30% flat).",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Gumroad processes in USD primarily (converting buyer display currencies); fixed $0.50 + card defaults reflect USD direct sales.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Channel-Dependent Schedule",
    assumptionIds: ["gumroad"],
    fields: [
      { id: "productPrice", label: "Digital Product Price", type: "currency", defaultValue: 29, min: 0, step: "0.01" },
      {
        id: "salesChannel",
        label: "Traffic / Checkout Channel",
        type: "radio",
        defaultValue: "direct",
        options: [
          { value: "direct", label: "Direct Link (10% + $0.50 + Card)" },
          { value: "discover", label: "Gumroad Discover (30% flat)" },
        ],
      },
      { id: "gumroadDirectPercent", label: "Gumroad Direct Fee (%)", type: "percent", defaultValue: 10, min: 0, max: 50, step: "0.5" },
      { id: "gumroadDirectFixed", label: "Gumroad Direct Fixed Fee", type: "currency", defaultValue: 0.5, min: 0, step: "0.01" },
      { id: "processingPercent", label: "Card/PayPal Processing (%)", type: "percent", defaultValue: 2.9, min: 0, max: 15, step: "0.1" },
      { id: "processingFixed", label: "Processing Fixed Fee", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "discoverPercent", label: "Discover Marketplace Fee (%)", type: "percent", defaultValue: 30, min: 0, max: 60, step: "1" },
      { id: "monthlySales", label: "Estimated Monthly Sales", type: "number", defaultValue: 40, min: 0, step: "1" },
    ],
    overview:
      "Gumroad acts as a full Merchant of Record—handling VAT and sales tax globally—while charging two distinct fee structures: 10% + $0.50 plus processor fees on direct sales from your own links, or 30% all-in when buyers discover your product inside Gumroad Discover.",
    formulaExplanation:
      "Direct Fee = (Price × 10% + $0.50) + (Price × Processing% + Processing Fixed). Discover Fee = Price × 30%. Net Payout = Price - Fee.",
    workedExample: {
      title: "Notion Template Sold at $29 via Direct Link",
      scenario: "$29 product sold via X/Instagram direct link: 10% + $0.50 Gumroad fee ($3.40) + 2.9% + $0.30 processing ($1.14), 40 sales/mo.",
      inputsSummary: ["Price: $29.00", "Gumroad Direct: $3.40", "Processing: $1.14", "Sales: 40/mo"],
      outcomeSummary: "Net Per Sale: $24.46 (84.34% keep rate) | Monthly Net: $978.36",
      explanation: "Total deduction per $29 direct sale is $4.54, leaving $24.46 per sale and $978.36 monthly across 40 buyers.",
    },
    faqs: [
      {
        question: "Does Gumroad handle global VAT and sales tax?",
        answer: "Yes. Because Gumroad operates as Merchant of Record, it calculates, collects, and remits digital VAT/GST/sales tax at checkout.",
      },
      {
        question: "Why is Gumroad Discover 30%?",
        answer: "Gumroad charges 30% flat (payment processing included) when its own marketplace search or recommendations bring the customer.",
      },
    ],
    relatedSlugs: ["digital-product-profit-calculator", "stripe-fee-calculator", "newsletter-revenue-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "digital-product-profit-calculator",
    name: "Digital Product Unit Economics & Profit Calculator",
    shortName: "Digital Product Profit",
    category: "ecommerce",
    categoryLabel: "E-commerce",
    tagline:
      "Project monthly operating profit, refund impact, payment fees, and creation-cost payback for courses, templates, or SaaS.",
    seoTitle: "Digital Product Profit & Payback Calculator",
    metaDescription:
      "Model digital product profitability across price, unit volume, refund rates, processing fees, SaaS stack costs, and payback period.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Currency-agnostic unit economics model working identically in USD, GBP, CAD, AUD, EUR, and INR.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Business Planning Model",
    assumptionIds: ["stripe"],
    fields: [
      { id: "pricePerUnit", label: "Product Price", type: "currency", defaultValue: 49, min: 0, step: "0.01" },
      { id: "monthlyUnitsSold", label: "Monthly Units Sold", type: "number", defaultValue: 65, min: 0, step: "1" },
      { id: "paymentFeePercent", label: "Checkout Processing Fee (%)", type: "percent", defaultValue: 2.9, min: 0, max: 35, step: "0.1" },
      { id: "paymentFixedFee", label: "Checkout Fixed Fee / Sale", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "refundRatePercent", label: "Estimated Refund Rate (%)", type: "percent", defaultValue: 2.5, min: 0, max: 50, step: "0.5" },
      { id: "monthlyHostingToolsCost", label: "Monthly Hosting & Email Tools", type: "currency", defaultValue: 79, min: 0, step: "1" },
      { id: "monthlyAdSpend", label: "Monthly Paid Traffic / Ads", type: "currency", defaultValue: 400, min: 0, step: "1" },
      { id: "creationUpfrontCost", label: "Upfront Creation / Production Cost", type: "currency", defaultValue: 1500, min: 0, step: "10" },
    ],
    overview:
      "Digital goods—ebooks, courses, design assets, code templates—eliminate inventory and shipping logistics, shifting unit economics toward refund rates, checkout fees, marketing spend, and recouping upfront production time.",
    formulaExplanation:
      "Net Sales After Refunds = (Price × Units) × (1 - Refund%). Monthly Profit = Net Sales - Processing Fees - Hosting/Tools - Ad Spend. Payback = Upfront Cost / Monthly Profit.",
    workedExample: {
      title: "Cohort Template Launch at $49",
      scenario: "65 sales/mo at $49 ($3,185 gross), 2.5% refunds, 2.9% + $0.30 processing, $79 tools, $400 ads, $1,500 creation cost.",
      inputsSummary: ["Gross: $3,185", "Refunds: $79.63", "Processing: $111.87", "Tools + Ads: $479"],
      outcomeSummary: "Monthly Net Profit: $2,514.51 (81.0% margin) | Payback: 0.6 months",
      explanation: "High digital gross margins allow recovering the $1,500 initial creation cost inside the first month.",
    },
    faqs: [
      {
        question: "Why model refunds separately from processing fees?",
        answer: "Many card processors (including Stripe) do not return original processing fees when an order is refunded, making refund control critical.",
      },
      {
        question: "What costs belong in Upfront Creation Cost?",
        answer: "Include design software, contractor editing, landing page copy, or the opportunity cost of hours spent creating the product.",
      },
    ],
    relatedSlugs: ["gumroad-fee-calculator", "break-even-calculator", "recurring-revenue-calculator"],
    lastUpdated: "2026-12-16",
  },
];
