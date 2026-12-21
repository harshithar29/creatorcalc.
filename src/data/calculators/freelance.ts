import { STRIPE_RATES_BY_CURRENCY } from "@/data/pricing-config";
import type { CalculatorDefinition } from "@/lib/types";

const CURRENCY_SELECT_OPTIONS = [
  { value: "USD", label: "USD ($)" },
  { value: "GBP", label: "GBP (£)" },
  { value: "CAD", label: "CAD (CA$)" },
  { value: "AUD", label: "AUD (A$)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "INR", label: "INR (₹)" },
];

export const FREELANCE_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: "stripe-fee-calculator",
    name: "Stripe Processing Fee & Payout Calculator",
    shortName: "Stripe Fee",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Calculate Stripe domestic and international card processing fees, FX surcharges, and exact reverse invoice gross-up across 6 currencies.",
    seoTitle: "Stripe Fee Calculator — Global Cards & Reverse Gross-Up",
    metaDescription:
      "Calculate Stripe payment fees across USD, GBP, EUR, CAD, AUD, and INR including international card surcharges, currency conversion, and reverse gross-up.",
    popular: true,
    recentlyUpdated: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Selecting a regional preset updates Stripe's published domestic card rate and fixed fee for that specific country/currency rather than applying naive currency conversion.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Regional Card Pricing",
    assumptionIds: ["stripe"],
    presets: [
      {
        id: "stripe-us",
        label: STRIPE_RATES_BY_CURRENCY.USD.label,
        currency: "USD",
        values: {
          feePercent: STRIPE_RATES_BY_CURRENCY.USD.domesticPercent,
          fixedFee: STRIPE_RATES_BY_CURRENCY.USD.domesticFixed,
          internationalSurchargePercent: STRIPE_RATES_BY_CURRENCY.USD.internationalSurcharge,
          fxConversionPercent: STRIPE_RATES_BY_CURRENCY.USD.fxPercent,
        },
      },
      {
        id: "stripe-uk",
        label: STRIPE_RATES_BY_CURRENCY.GBP.label,
        currency: "GBP",
        values: {
          feePercent: STRIPE_RATES_BY_CURRENCY.GBP.domesticPercent,
          fixedFee: STRIPE_RATES_BY_CURRENCY.GBP.domesticFixed,
          internationalSurchargePercent: STRIPE_RATES_BY_CURRENCY.GBP.internationalSurcharge,
          fxConversionPercent: STRIPE_RATES_BY_CURRENCY.GBP.fxPercent,
        },
      },
      {
        id: "stripe-eur",
        label: STRIPE_RATES_BY_CURRENCY.EUR.label,
        currency: "EUR",
        values: {
          feePercent: STRIPE_RATES_BY_CURRENCY.EUR.domesticPercent,
          fixedFee: STRIPE_RATES_BY_CURRENCY.EUR.domesticFixed,
          internationalSurchargePercent: STRIPE_RATES_BY_CURRENCY.EUR.internationalSurcharge,
          fxConversionPercent: STRIPE_RATES_BY_CURRENCY.EUR.fxPercent,
        },
      },
      {
        id: "stripe-cad",
        label: STRIPE_RATES_BY_CURRENCY.CAD.label,
        currency: "CAD",
        values: {
          feePercent: STRIPE_RATES_BY_CURRENCY.CAD.domesticPercent,
          fixedFee: STRIPE_RATES_BY_CURRENCY.CAD.domesticFixed,
          internationalSurchargePercent: STRIPE_RATES_BY_CURRENCY.CAD.internationalSurcharge,
          fxConversionPercent: STRIPE_RATES_BY_CURRENCY.CAD.fxPercent,
        },
      },
      {
        id: "stripe-aud",
        label: STRIPE_RATES_BY_CURRENCY.AUD.label,
        currency: "AUD",
        values: {
          feePercent: STRIPE_RATES_BY_CURRENCY.AUD.domesticPercent,
          fixedFee: STRIPE_RATES_BY_CURRENCY.AUD.domesticFixed,
          internationalSurchargePercent: STRIPE_RATES_BY_CURRENCY.AUD.internationalSurcharge,
          fxConversionPercent: STRIPE_RATES_BY_CURRENCY.AUD.fxPercent,
        },
      },
      {
        id: "stripe-inr",
        label: STRIPE_RATES_BY_CURRENCY.INR.label,
        currency: "INR",
        values: {
          feePercent: STRIPE_RATES_BY_CURRENCY.INR.domesticPercent,
          fixedFee: STRIPE_RATES_BY_CURRENCY.INR.domesticFixed,
          internationalSurchargePercent: STRIPE_RATES_BY_CURRENCY.INR.internationalSurcharge,
          fxConversionPercent: STRIPE_RATES_BY_CURRENCY.INR.fxPercent,
        },
      },
    ],
    fields: [
      { id: "chargeAmount", label: "Invoice / Checkout Amount", type: "currency", defaultValue: 1000, min: 0, step: "0.01" },
      { id: "feePercent", label: "Standard Domestic Card Rate (%)", type: "percent", defaultValue: 2.9, min: 0, max: 15, step: "0.05" },
      { id: "fixedFee", label: "Fixed Per-Charge Fee", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "isInternational", label: "International Card (outside merchant region)", type: "checkbox", defaultValue: false },
      { id: "internationalSurchargePercent", label: "International Card Surcharge (%)", type: "percent", defaultValue: 1.5, min: 0, max: 10, step: "0.1" },
      { id: "needsFxConversion", label: "Requires Currency Conversion", type: "checkbox", defaultValue: false },
      { id: "fxConversionPercent", label: "Currency Conversion Fee (%)", type: "percent", defaultValue: 1.0, min: 0, max: 10, step: "0.1" },
    ],
    overview:
      "Stripe's standard pay-as-you-go pricing differs significantly by merchant region—for example 2.9% + $0.30 in the US vs 1.5% + £0.20 for standard UK cards or 2.0% for Indian domestic cards. Cross-border freelancers also encounter separate international card and currency conversion add-ons.",
    formulaExplanation:
      "Total Variable % = Domestic Rate% + (International% if checked) + (FX% if checked). Stripe Fee = Amount × Total% + Fixed Fee. Reverse Charge = (Target Net + Fixed Fee) / (1 - Total%).",
    workedExample: {
      title: "$1,000 US Client Invoice on Domestic Card",
      scenario: "$1,000 charge at 2.9% + $0.30 standard US Stripe pricing.",
      inputsSummary: ["Gross: $1,000.00", "Rate: 2.9% + $0.30", "International/FX: Off"],
      outcomeSummary: "Stripe Fee: $29.30 (2.93%) | Net Received: $970.70 | Reverse Gross-Up: $1,030.18",
      explanation: "Stripe deducts $29.00 + $0.30 = $29.30, leaving $970.70. Charging $1,030.18 leaves exactly $1,000.00 after fees.",
    },
    faqs: [
      {
        question: "Why does Stripe charge different fixed fees in USD vs GBP vs EUR?",
        answer: "Stripe publishes local domestic pricing per region ($0.30 USD, £0.20 GBP, €0.25 EUR, ₹0 INR on domestic Visa/Mastercard) rather than converting US dollar fees into other currencies.",
      },
      {
        question: "Does Stripe refund processing fees if I issue a refund?",
        answer: "Under Stripe's standard merchant terms in most regions, original processing fees are not returned when refunding a customer.",
      },
    ],
    relatedSlugs: ["reverse-payment-fee-calculator", "paypal-fee-calculator", "wise-transfer-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "paypal-fee-calculator",
    name: "PayPal Merchant Fee & Payout Calculator",
    shortName: "PayPal Fee",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Calculate PayPal Business invoice and checkout fees, international cross-border markups, FX spreads, and reverse invoice amount.",
    seoTitle: "PayPal Fee Calculator — Merchant, International & FX Spread",
    metaDescription:
      "Calculate PayPal commercial fees, cross-border surcharges, currency conversion spreads, net payout, and reverse invoice gross-up.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Defaults reflect PayPal US commercial invoice/checkout rates (3.49% + $0.49); select card-integration presets or adjust fields for your PayPal merchant region.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Commercial Rate Preset",
    assumptionIds: ["paypal"],
    presets: [
      {
        id: "paypal-checkout-us",
        label: "PayPal Checkout / Invoicing US (3.49% + $0.49)",
        currency: "USD",
        values: { ratePercent: 3.49, fixedFee: 0.49, internationalPercent: 1.5, fxSpreadPercent: 3.5 },
      },
      {
        id: "paypal-card-us",
        label: "PayPal Standard Card US (2.99% + $0.49)",
        currency: "USD",
        values: { ratePercent: 2.99, fixedFee: 0.49, internationalPercent: 1.5, fxSpreadPercent: 3.5 },
      },
    ],
    fields: [
      { id: "amount", label: "Payment / Invoice Amount", type: "currency", defaultValue: 500, min: 0, step: "0.01" },
      { id: "ratePercent", label: "Merchant Base Rate (%)", type: "percent", defaultValue: 3.49, min: 0, max: 15, step: "0.01" },
      { id: "fixedFee", label: "Fixed Fee", type: "currency", defaultValue: 0.49, min: 0, step: "0.01" },
      { id: "isInternational", label: "International Cross-Border Payment", type: "checkbox", defaultValue: false },
      { id: "internationalPercent", label: "International Surcharge (%)", type: "percent", defaultValue: 1.5, min: 0, max: 10, step: "0.1" },
      { id: "includesConversion", label: "Includes PayPal FX Currency Conversion", type: "checkbox", defaultValue: false },
      { id: "fxSpreadPercent", label: "Currency Conversion Spread (%)", type: "percent", defaultValue: 3.5, min: 0, max: 10, step: "0.1" },
    ],
    overview:
      "PayPal remains widely used for freelance invoicing and checkout buttons, but cross-border freelancers frequently get surprised when base commercial fees (2.99%–3.49% + $0.49) stack with international surcharges (~1.5%) and currency conversion spreads (3%–4%).",
    formulaExplanation:
      "Combined % = Base% + (International% if checked) + (FX Spread% if checked). Total Fee = Amount × Combined% + Fixed Fee. Reverse Amount = (Target Net + Fixed Fee) / (1 - Combined%).",
    workedExample: {
      title: "$500 Domestic vs International Freelance Invoice",
      scenario: "$500 domestic invoice at 3.49% + $0.49.",
      inputsSummary: ["Amount: $500.00", "Base Rate: 3.49% + $0.49", "International: Off"],
      outcomeSummary: "PayPal Fee: $17.94 (3.59%) | Net Payout: $482.06 | Reverse Invoice: $518.59",
      explanation: "PayPal deducts $17.45 + $0.49 = $17.94, leaving $482.06 net.",
    },
    faqs: [
      {
        question: "How much can international PayPal payments cost in total?",
        answer: "When a 3.49% commercial rate combines with a ~1.5% international fee and ~3.5% FX conversion spread, total effective deductions can reach 8%–9%.",
      },
      {
        question: "Can I invoice a client so I receive the full net amount?",
        answer: "Use the Reverse Amount output shown below the breakdown, confirming local rules and client agreement before adding processing fees to invoices.",
      },
    ],
    relatedSlugs: ["stripe-fee-calculator", "wise-transfer-calculator", "reverse-payment-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "wise-transfer-calculator",
    name: "Wise International Transfer & Fee Calculator",
    shortName: "Wise Transfer",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Model transparent Wise variable + fixed transfer fees at mid-market exchange rates and compare against traditional bank FX markups.",
    seoTitle: "Wise Transfer Fee Calculator — Mid-Market Rate vs Bank Spread",
    metaDescription:
      "Calculate Wise transfer fees, recipient payout using an editable mid-market exchange rate, and savings vs a traditional bank FX spread.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Does not pull live FX rates automatically—enter your quoted mid-market exchange rate and Wise corridor fee to keep transfer fees and FX conversion strictly separate.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Editable Corridor & FX Rate",
    assumptionIds: ["wise"],
    fields: [
      { id: "sendAmount", label: "Amount Sent (Source Currency)", type: "currency", defaultValue: 2000, min: 0, step: "1" },
      { id: "recipientCurrency", label: "Recipient Currency", type: "select", defaultValue: "INR", options: CURRENCY_SELECT_OPTIONS },
      { id: "midMarketRate", label: "Mid-Market FX Rate (Target per 1 Source)", type: "number", defaultValue: 84.5, min: 0.0001, step: "0.0001", allowZero: false, helpText: "Example: 84.50 for USD→INR or 0.79 for USD→GBP." },
      { id: "wiseFeePercent", label: "Wise Variable Fee (%)", type: "percent", defaultValue: 0.55, min: 0, max: 10, step: "0.01" },
      { id: "wiseFixedFee", label: "Wise Fixed Corridor Fee", type: "currency", defaultValue: 1.5, min: 0, step: "0.01" },
      { id: "bankFxMarkupPercent", label: "Comparison Bank FX Spread (%)", type: "percent", defaultValue: 3.5, min: 0, max: 15, step: "0.1" },
    ],
    overview:
      "Wise separates transfer pricing cleanly: it converts money at the mid-market rate with 0% FX markup and charges an upfront variable percentage plus small fixed fee. Comparing that against a typical 3.5% bank FX spread reveals true cross-border savings.",
    formulaExplanation:
      "Wise Fee = (Send Amount × Variable%) + Fixed Fee. Net Converted = Send Amount - Wise Fee. Recipient Payout = Net Converted × Mid-Market Rate.",
    workedExample: {
      title: "$2,000 USD to INR Freelance Transfer",
      scenario: "$2,000 sent at 0.55% + $1.50 Wise fee and user-entered 84.50 USD/INR rate vs 3.5% bank FX spread.",
      inputsSummary: ["Send: $2,000", "Wise Fee: $12.50", "Mid-Market: 84.50", "Bank Markup: 3.5%"],
      outcomeSummary: "Recipient Receives: ₹1,67,943.75 | Savings vs 3.5% Bank Spread: ₹4,858.75",
      explanation: "After $12.50 Wise fee, $1,987.50 converts at 84.50 to ₹1,67,943.75—nearly ₹4,859 more than a 3.5% marked-up bank rate.",
    },
    faqs: [
      {
        question: "Why do I enter the exchange rate manually?",
        answer: "Exchange rates change every minute and live APIs aren't required for planning. Manually entering your quoted rate ensures conversion math stays honest and separate from fee percentages.",
      },
      {
        question: "Do Indian inward remittances have extra compliance fees?",
        answer: "Certain corridors or automated e-FIRC workflows may carry small fixed regulatory charges depending on payment rail; add them to the Wise Fixed Fee field.",
      },
    ],
    relatedSlugs: ["international-transfer-calculator", "payoneer-fee-calculator", "stripe-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "payoneer-fee-calculator",
    name: "Payoneer Payment & Withdrawal Fee Calculator",
    shortName: "Payoneer Fee",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Calculate Payoneer receiving fees, local bank withdrawal FX markups (typically up to 2%), fixed withdrawal charges, and final bank deposit.",
    seoTitle: "Payoneer Fee Calculator — Receiving, FX Markup & Withdrawal",
    metaDescription:
      "Calculate Payoneer receiving fees, 2% currency withdrawal conversion charges, and net bank deposit across USD, GBP, EUR, CAD, AUD, and INR.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Use destination currency 1.0 mid-market rate for same-currency withdrawals or enter your conversion rate when withdrawing to a local bank currency.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Receiving + Withdrawal Model",
    assumptionIds: ["payoneer"],
    fields: [
      { id: "payoutAmount", label: "Gross Client / Marketplace Payout", type: "currency", defaultValue: 1500, min: 0, step: "0.01" },
      { id: "receivingFeePercent", label: "Receiving Fee (%)", type: "percent", defaultValue: 0, min: 0, max: 10, step: "0.1", helpText: "Often 0% for marketplace mass payouts or 1%–3% for direct card/ACH requests." },
      { id: "fixedWithdrawalFee", label: "Fixed Withdrawal Fee", type: "currency", defaultValue: 1.5, min: 0, step: "0.01" },
      { id: "withdrawalConversionFeePercent", label: "Withdrawal FX Markup (%)", type: "percent", defaultValue: 2.0, min: 0, max: 10, step: "0.1" },
      { id: "destinationCurrency", label: "Destination Bank Currency", type: "select", defaultValue: "INR", options: CURRENCY_SELECT_OPTIONS },
      { id: "midMarketRate", label: "Reference Mid-Market Rate (1 if same currency)", type: "number", defaultValue: 84.5, min: 0.0001, step: "0.0001", allowZero: false },
    ],
    overview:
      "Global freelancers receiving payouts through Payoneer often encounter two separate fee stages: an optional receiving fee when clients pay via card/ACH, followed by up to ~2% FX markup (or a small flat fee for same-currency transfers) upon withdrawing to a local bank.",
    formulaExplanation:
      "Available Balance = Gross × (1 - Receiving%). Net Source = (Balance - Fixed Withdrawal) × (1 - FX Markup%). Bank Deposit = Net Source × Mid-Market Rate.",
    workedExample: {
      title: "$1,500 Marketplace Payout Withdrawn to INR",
      scenario: "$1,500 received at 0% receiving fee, $1.50 fixed fee, 2% FX withdrawal fee, and 84.50 reference FX rate.",
      inputsSummary: ["Gross: $1,500", "Receiving: 0%", "Fixed: $1.50", "FX Fee: 2%", "Rate: 84.50"],
      outcomeSummary: "Bank Deposit: ₹1,24,090.79 | Total Payoneer Fees: $31.47 (2.10%)",
      explanation: "Subtracting $1.50 and 2% ($29.97) leaves $1,468.53 net USD equivalent, or ₹1,24,090.79 at 84.50.",
    },
    faqs: [
      {
        question: "Why does Payoneer charge 0% on some payments and 3% on others?",
        answer: "Mass payouts from partner marketplaces or Payoneer-to-Payoneer transfers are typically free to receive, whereas direct client credit card billing requests commonly carry up to a 3% fee.",
      },
      {
        question: "How do I model a same-currency USD-to-USD withdrawal?",
        answer: "Set Destination Currency to USD, Reference Rate to 1, Withdrawal FX Markup to 0%, and Fixed Withdrawal Fee to $1.50 (or your regional flat fee).",
      },
    ],
    relatedSlugs: ["wise-transfer-calculator", "upwork-fee-calculator", "fiverr-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "upwork-fee-calculator",
    name: "Upwork Freelancer Fee & Net Earnings Calculator",
    shortName: "Upwork Fee",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Calculate Upwork's variable 0%–15% Freelancer Service Fee, Connects cost, withdrawal charges, and reverse proposal bid.",
    seoTitle: "Upwork Fee Calculator — Service Fee, Connects & Bid Price",
    metaDescription:
      "Calculate your net Upwork freelancer earnings after the 0%–15% service fee, Connects cost, withdrawal fees, and reverse bid target.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Upwork bills contracts and Connects ($0.15 each) in USD; adjust Service Fee % to match the rate shown on your Upwork proposal.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Variable 0%–15% Contract Fee",
    assumptionIds: ["upwork"],
    fields: [
      { id: "contractAmount", label: "Gross Contract / Milestone Amount", type: "currency", defaultValue: 1200, min: 0, step: "0.01" },
      { id: "serviceFeePercent", label: "Upwork Service Fee (%)", type: "percent", defaultValue: 10, min: 0, max: 25, step: "0.5", helpText: "Upwork variable contracts range from 0% to 15% (10% common default)." },
      { id: "connectsUsed", label: "Connects Spent on Proposal", type: "number", defaultValue: 16, min: 0, step: "1" },
      { id: "connectCost", label: "Cost Per Connect", type: "currency", defaultValue: 0.15, min: 0, step: "0.01" },
      { id: "withdrawalFee", label: "Withdrawal / Local Transfer Fee", type: "currency", defaultValue: 0.99, min: 0, step: "0.01" },
    ],
    overview:
      "Upwork locks in a variable 0% to 15% Freelancer Service Fee per contract prior to proposal submission or offer acceptance. Factoring in Connects spent to win the job plus local transfer fees clarifies true effective margin.",
    formulaExplanation:
      "Service Fee = Contract × Fee%. Connects Cost = Connects × $0.15. Net Earnings = Contract - Service Fee - Connects Cost - Withdrawal Fee. Reverse Bid = (Target Net + Connects + Withdrawal) / (1 - Fee%).",
    workedExample: {
      title: "$1,200 Web App Milestone at 10% Service Fee",
      scenario: "$1,200 contract, 10% Upwork fee ($120), 16 Connects ($2.40), $0.99 withdrawal fee.",
      inputsSummary: ["Contract: $1,200", "10% Service Fee: $120", "16 Connects: $2.40", "Withdrawal: $0.99"],
      outcomeSummary: "Net Earnings: $1,076.61 (89.72% keep rate) | Reverse Bid: $1,337.10",
      explanation: "Total Upwork deductions equal $123.39, leaving $1,076.61 net take-home.",
    },
    faqs: [
      {
        question: "Is Upwork's freelancer service fee still a flat 10%?",
        answer: "Upwork transitioned to a variable 0%–15% Freelancer Service Fee depending on supply/demand dynamics, always displayed transparently before you submit a proposal.",
      },
      {
        question: "Are Connects refunded if a client cancels?",
        answer: "Connects are typically returned only when a client closes a job without hiring or the job violates Upwork terms—not if another freelancer is hired.",
      },
    ],
    relatedSlugs: ["fiverr-fee-calculator", "freelance-hourly-rate-calculator", "payoneer-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "fiverr-fee-calculator",
    name: "Fiverr Seller Commission & Net Earnings Calculator",
    shortName: "Fiverr Fee",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Exact Fiverr 20% seller commission calculator across base orders, tips, Promoted Gigs ad spend, and reverse gig pricing.",
    seoTitle: "Fiverr Fee Calculator — 20% Commission & Reverse Pricing",
    metaDescription:
      "Calculate your net Fiverr seller payout after Fiverr's flat 20% fee on orders and tips, Promoted Gigs spend, and withdrawal fees.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Applies Fiverr's published 20% seller fee natively in your selected currency (Fiverr accounts settle primarily in USD).",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Published 20% Flat Rule",
    assumptionIds: ["fiverr"],
    fields: [
      { id: "orderPrice", label: "Gig Order + Extras Price", type: "currency", defaultValue: 250, min: 0, step: "0.01" },
      { id: "tipAmount", label: "Client Tip Amount", type: "currency", defaultValue: 25, min: 0, step: "0.01", helpText: "Fiverr applies the 20% commission to tips as well." },
      { id: "commissionPercent", label: "Fiverr Seller Commission (%)", type: "percent", defaultValue: 20, min: 0, max: 30, step: "1" },
      { id: "promotedGigAdCost", label: "Promoted Gigs Ad Spend / Order", type: "currency", defaultValue: 0, min: 0, step: "0.01" },
      { id: "withdrawalFee", label: "Payout Withdrawal Fee", type: "currency", defaultValue: 0, min: 0, step: "0.01" },
    ],
    overview:
      "Fiverr deducts a flat 20% commission across every completed order, gig extra, custom offer, and client tip. Sellers running Promoted Gigs CPC campaigns should also deduct ad spend per won order to protect net margins.",
    formulaExplanation:
      "Gross Base = Order Price + Tip. Fiverr Commission = Gross Base × 20%. Net Earnings = Gross Base - Commission - Promoted Gigs Spend - Withdrawal Fee.",
    workedExample: {
      title: "$250 Gig Order with $25 Tip",
      scenario: "$250 order + $25 tip ($275 gross), 20% commission ($55), $0 ads/withdrawal.",
      inputsSummary: ["Gross Order + Tip: $275.00", "20% Commission: $55.00"],
      outcomeSummary: "Net Fiverr Payout: $220.00 (80.00% keep rate) | Price to Net $250: $312.50",
      explanation: "Fiverr keeps $55.00 (20% of $275) and pays out $220.00 after the standard clearance period.",
    },
    faqs: [
      {
        question: "Does Fiverr take 20% from tips too?",
        answer: "Yes. Fiverr's Payment Terms apply the standard 20% service commission to order amounts, extras, custom offers, and tips alike.",
      },
      {
        question: "How long do Fiverr funds take to clear?",
        answer: "Earnings typically remain pending for 14 days after order completion (7 days for Top Rated Sellers and Seller Plus tiers).",
      },
    ],
    relatedSlugs: ["upwork-fee-calculator", "freelance-hourly-rate-calculator", "payoneer-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "freelance-hourly-rate-calculator",
    name: "Freelance Hourly Rate & Target Income Calculator",
    shortName: "Freelance Hourly Rate",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Work backward from your desired annual take-home income, overhead, tax reserve, and realistic billable hours to set your hourly rate.",
    seoTitle: "Freelance Hourly Rate Calculator — Take-Home to Day Rate",
    metaDescription:
      "Calculate your minimum sustainable freelance hourly and day rate based on target annual income, taxes, software expenses, vacation, and non-billable hours.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Runs natively in USD, GBP, CAD, AUD, EUR, or INR. Tax percentage is a planning assumption, not professional tax advice.",
    isEstimateHeavy: true,
    isTaxRelated: true,
    estimateBadgeLabel: "Personal Rate Planning",
    assumptionIds: ["tax_rates"],
    fields: [
      { id: "targetAnnualNetIncome", label: "Target Annual Take-Home Income (After Tax)", type: "currency", defaultValue: 80000, min: 0, step: "500" },
      { id: "annualBusinessExpenses", label: "Annual Software, Gear & Insurance Overhead", type: "currency", defaultValue: 6000, min: 0, step: "100" },
      { id: "estimatedTaxPercent", label: "Estimated Effective Tax Rate (%)", type: "percent", defaultValue: 25, min: 0, max: 70, step: "0.5" },
      { id: "billableHoursPerWeek", label: "Billable Client Hours / Week", type: "number", defaultValue: 25, min: 1, max: 80, step: "1", allowZero: false, helpText: "Account for unpaid admin, proposals, and marketing (~25 hrs/wk is common for a 40-hr week)." },
      { id: "workingWeeksPerYear", label: "Working Weeks / Year", type: "number", defaultValue: 48, min: 1, max: 52, step: "1", allowZero: false, helpText: "48 weeks leaves 4 weeks for holidays, illness, and vacation." },
    ],
    overview:
      "Dividing an annual salary by 2,080 hours drastically underprices freelance work because solo operators spend 30%–40% of their week on unpaid marketing, proposals, invoicing, and vacation—while also paying software overhead and self-employment taxes.",
    formulaExplanation:
      "Pre-Tax Profit Needed = Target Net / (1 - Tax%). Total Annual Revenue = Pre-Tax Profit + Business Expenses. Hourly Rate = Total Annual Revenue / (Billable Hours/Wk × Working Weeks/Yr).",
    workedExample: {
      title: "Targeting $80,000 After-Tax Take-Home",
      scenario: "$80,000 net goal, $6,000 overhead, 25% estimated tax, 25 billable hrs/wk × 48 weeks (1,200 billable hrs).",
      inputsSummary: ["Pre-Tax Target: $106,667", "Annual Gross Needed: $112,667", "Billable Hours: 1,200 hrs"],
      outcomeSummary: "Minimum Hourly Rate: $93.89 / hr | Day Rate (8h): $751.11",
      explanation: "Clearing $80,000 after a 25% tax rate requires $106,667 pre-tax profit plus $6,000 overhead ($112,667 total), which across 1,200 billable hours equals $93.89/hour.",
    },
    faqs: [
      {
        question: "Why use 25 billable hours instead of 40 hours per week?",
        answer: "Client acquisition, emails, invoicing, and upskilling are unbilled. Assuming 40 billable hours every week leads to chronic overwork or income shortfalls.",
      },
      {
        question: "How does this translate to fixed-price projects?",
        answer: "Multiply your estimated project hours by your minimum hourly rate, then add a 15%–25% scope contingency buffer.",
      },
    ],
    relatedSlugs: ["freelance-tax-buffer-calculator", "upwork-fee-calculator", "reverse-payment-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "reverse-payment-fee-calculator",
    name: "Reverse Payment Fee Gross-Up Calculator",
    shortName: "Reverse Payment Fee",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Calculate the exact gross invoice or checkout price to charge so your net payout equals your target amount after percentage and fixed fees.",
    seoTitle: "Reverse Payment Fee Calculator — Gross-Up Invoice Formula",
    metaDescription:
      "Find the exact amount to charge on Stripe, PayPal, or Square so you receive 100% of your target payout after processing fees.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Exact mathematical formula works identically across USD, GBP, CAD, AUD, EUR, and INR.",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Exact Algebraic Formula",
    assumptionIds: ["stripe", "paypal"],
    fields: [
      { id: "desiredNetAmount", label: "Desired Net Payout", type: "currency", defaultValue: 1000, min: 0, step: "0.01" },
      { id: "feePercent", label: "Processor Percentage Fee (%)", type: "percent", defaultValue: 2.9, min: 0, max: 50, step: "0.05" },
      { id: "fixedFee", label: "Fixed Per-Transaction Fee", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "additionalSurchargePercent", label: "Extra Platform / International Fee (%)", type: "percent", defaultValue: 0, min: 0, max: 40, step: "0.1" },
    ],
    overview:
      "Simply adding 2.9% + $0.30 onto a $1,000 invoice ($1,029.30) still leaves you short, because the payment processor charges 2.9% on the added $29.30 as well. True gross-up algebra solves for the exact gross invoice amount.",
    formulaExplanation:
      "Gross Charge = (Desired Net + Fixed Fee) / (1 - Total Percentage Rate). Forward Verification: Net = Gross Charge - (Gross Charge × Rate + Fixed Fee).",
    workedExample: {
      title: "Clearing Exactly $1,000 on a 2.9% + $0.30 Processor",
      scenario: "Target net $1,000.00, 2.9% fee, $0.30 fixed fee.",
      inputsSummary: ["Desired Net: $1,000.00", "Rate: 2.9%", "Fixed Fee: $0.30"],
      outcomeSummary: "Charge: $1,030.18 | Fee Covered: $30.18 | Forward Check: $1,000.00",
      explanation: "($1,000 + $0.30) / (1 - 0.029) = $1,030.18. Deducting 2.9% + $0.30 from $1,030.18 returns exactly $1,000.00.",
    },
    faqs: [
      {
        question: "Why doesn't simply adding 2.9% give the right answer?",
        answer: "Adding 2.9% gives $1,029.30, and 2.9% + $0.30 of $1,029.30 is $30.15—leaving you $0.85 short of $1,000.",
      },
      {
        question: "Is passing card surcharges to buyers legal everywhere?",
        answer: "Some states, countries, and card-network rules restrict explicit credit-card surcharging. Many freelancers simply bake fees into all-inclusive pricing.",
      },
    ],
    relatedSlugs: ["stripe-fee-calculator", "paypal-fee-calculator", "upwork-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "international-transfer-calculator",
    name: "International Wire & FX Cost Comparison Calculator",
    shortName: "International Transfer",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Compare two cross-border transfer providers side by side across fixed wire fees and hidden FX exchange-rate spreads.",
    seoTitle: "International Transfer & FX Spread Comparison Calculator",
    metaDescription:
      "Compare two cross-border payment providers across fixed fees, hidden exchange-rate markups, recipient payout, and total FX cost.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Enter both provider quotes against the same reference mid-market FX rate so hidden exchange-rate spreads are exposed transparently.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Provider Comparison Model",
    assumptionIds: ["wise", "payoneer"],
    fields: [
      { id: "sendAmount", label: "Transfer Amount (Source Currency)", type: "currency", defaultValue: 5000, min: 0, step: "10" },
      { id: "targetCurrency", label: "Recipient Currency", type: "select", defaultValue: "INR", options: CURRENCY_SELECT_OPTIONS },
      { id: "midMarketRate", label: "Reference Mid-Market Rate", type: "number", defaultValue: 84.5, min: 0.0001, step: "0.0001", allowZero: false },
      { id: "providerAFixedFee", label: "Provider A Fixed Fee", type: "currency", defaultValue: 8, min: 0, step: "0.5" },
      { id: "providerAFxMarkupPercent", label: "Provider A FX Spread + Fee (%)", type: "percent", defaultValue: 0.5, min: 0, max: 15, step: "0.1" },
      { id: "providerBFixedFee", label: "Provider B (Bank) Fixed Wire Fee", type: "currency", defaultValue: 25, min: 0, step: "0.5" },
      { id: "providerBFxMarkupPercent", label: "Provider B (Bank) FX Spread (%)", type: "percent", defaultValue: 3.8, min: 0, max: 15, step: "0.1" },
    ],
    overview:
      "Traditional banks frequently advertise '$0 wire fees' while embedding a 3%–5% markup inside the exchange rate. On a $5,000 international invoice, that hidden spread costs far more than an explicit $8 transfer fee.",
    formulaExplanation:
      "Recipient Payout = (Send Amount - Fixed Fee) × [Mid-Market Rate × (1 - FX Markup%)]. Total Cost = (Send Amount × Mid-Market Rate) - Recipient Payout.",
    workedExample: {
      title: "$5,000 USD→INR Specialist FX Platform vs Bank Wire",
      scenario: "Provider A ($8 + 0.5% spread) vs Provider B ($25 + 3.8% bank FX spread) at 84.50 mid-market.",
      inputsSummary: ["Amount: $5,000", "Provider A: $8 + 0.5%", "Provider B: $25 + 3.8%", "Rate: 84.50"],
      outcomeSummary: "Provider A Delivers +₹15,302.10 More Than Provider B",
      explanation: "Provider A delivers ₹4,19,714.88 vs ₹4,04,412.78 from the bank—saving ₹15,302.10 on a single transfer.",
    },
    faqs: [
      {
        question: "How do I find a bank's hidden FX markup?",
        answer: "Subtract the bank's quoted rate from the mid-market rate and divide by the mid-market rate. Most retail banks charge 2.5%–4.5%.",
      },
      {
        question: "Can I compare USD to GBP or EUR transfers?",
        answer: "Yes—pick GBP or EUR as Recipient Currency and enter the matching mid-market quote (for example ~0.79 for USD→GBP or ~0.92 for USD→EUR).",
      },
    ],
    relatedSlugs: ["wise-transfer-calculator", "payoneer-fee-calculator", "stripe-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "freelance-tax-buffer-calculator",
    name: "Freelance Tax & Quarterly Reserve Buffer Calculator",
    shortName: "Freelance Tax Buffer",
    category: "freelancing-payments",
    categoryLabel: "Freelancing & Payments",
    tagline:
      "Calculate how much to transfer into a dedicated tax savings account each month, quarterly reserve totals, and safe spendable take-home pay.",
    seoTitle: "Freelance Tax Buffer & Quarterly Set-Aside Calculator",
    metaDescription:
      "Estimate monthly and quarterly freelance tax reserves and safe spendable net income after business deductions.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Informational cash-flow budgeting model only—not tax, legal, or accounting advice. Adjust tax percentages to reflect your local brackets.",
    isEstimateHeavy: true,
    isTaxRelated: true,
    estimateBadgeLabel: "Planning Estimate — Not Tax Advice",
    assumptionIds: ["tax_rates"],
    fields: [
      { id: "monthlyGrossIncome", label: "Monthly Gross Freelance Revenue", type: "currency", defaultValue: 6500, min: 0, step: "50" },
      { id: "monthlyDeductibleExpenses", label: "Monthly Business Expenses", type: "currency", defaultValue: 900, min: 0, step: "25" },
      { id: "incomeTaxRatePercent", label: "Estimated Income Tax Rate (%)", type: "percent", defaultValue: 18, min: 0, max: 60, step: "0.5" },
      { id: "selfEmploymentTaxPercent", label: "Self-Employment / Social Contribution (%)", type: "percent", defaultValue: 10, min: 0, max: 35, step: "0.5", helpText: "E.g. US SE tax, UK Class 4 NI, or local social security; set 0 if inapplicable." },
      { id: "safetyBufferPercent", label: "Extra Contingency Buffer (%)", type: "percent", defaultValue: 2, min: 0, max: 20, step: "0.5" },
    ],
    overview:
      "Unlike salaried employees whose taxes are withheld automatically, freelancers and creators receive gross revenue. Setting aside a dedicated tax + safety percentage of net profit every month prevents painful year-end or quarterly tax surprises.",
    formulaExplanation:
      "Taxable Profit = max(0, Gross Income - Deductible Expenses). Monthly Reserve = Taxable Profit × (Income Tax% + Self-Employment Tax% + Safety Buffer%). Quarterly Reserve = Monthly Reserve × 3.",
    workedExample: {
      title: "$6,500 Monthly Freelance Revenue Budgeting",
      scenario: "$6,500 gross, $900 deductible expenses ($5,600 profit), 18% income + 10% SE tax + 2% safety buffer (30% total).",
      inputsSummary: ["Gross: $6,500", "Expenses: $900", "Profit: $5,600", "Reserve Rate: 30%"],
      outcomeSummary: "Monthly Tax Set-Aside: $1,680 | Quarterly: $5,040 | Safe Take-Home: $3,920/mo",
      explanation: "Moving $1,680 into a separate tax savings account leaves $3,920/month in genuinely spendable personal income.",
    },
    faqs: [
      {
        question: "Is this calculation exact for US, UK, or Indian taxes?",
        answer: "No. Real taxes depend on progressive slabs, standard deductions, filing status, and regional laws. Use this strictly as a disciplined cash-reserve budgeting guide and consult a qualified accountant.",
      },
      {
        question: "Why subtract business expenses before calculating the reserve?",
        answer: "Income and self-employment taxes are generally assessed on net business profit after legitimate business deductions, not top-line gross receipts.",
      },
    ],
    relatedSlugs: ["freelance-hourly-rate-calculator", "gst-calculator", "vat-calculator"],
    lastUpdated: "2026-12-16",
  },
];
