import type { CalculatorDefinition } from "@/lib/types";

export const BUSINESS_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: "profit-margin-calculator",
    name: "Gross & Net Profit Margin Calculator",
    shortName: "Profit Margin",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Compute gross profit margin, net profit margin, COGS markup equivalent, and reverse revenue required for a target net margin.",
    seoTitle: "Profit Margin Calculator — Gross, Net Margin & Target Revenue",
    metaDescription:
      "Calculate gross profit margin, net profit margin, COGS markup %, and target revenue needed to achieve your desired margin.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Pure accounting ratios work identically in USD, GBP, CAD, AUD, EUR, and INR.",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Exact Accounting Formula",
    assumptionIds: [],
    fields: [
      { id: "revenue", label: "Total Revenue / Sales", type: "currency", defaultValue: 25000, min: 0, step: "100" },
      { id: "cogs", label: "Cost of Goods Sold (COGS)", type: "currency", defaultValue: 9500, min: 0, step: "100" },
      { id: "operatingExpenses", label: "Operating Expenses (Ads, Payroll, SaaS)", type: "currency", defaultValue: 6500, min: 0, step: "100" },
      { id: "targetNetMarginPercent", label: "Target Net Margin % (for Reverse Calc)", type: "percent", defaultValue: 40, min: 0, max: 99, step: "1" },
    ],
    overview:
      "Gross margin measures direct product efficiency after Cost of Goods Sold, while net profit margin shows what remains after paying marketing, rent, software, and payroll. Tracking both side by side prevents scaling high-gross-margin products that bleed cash on operating overhead.",
    formulaExplanation:
      "Gross Profit = Revenue - COGS; Gross Margin% = (Gross Profit / Revenue) × 100. Net Profit = Gross Profit - OpEx; Net Margin% = (Net Profit / Revenue) × 100.",
    workedExample: {
      title: "$25,000 Monthly Store Revenue",
      scenario: "$25,000 sales, $9,500 COGS, $6,500 operating expenses.",
      inputsSummary: ["Revenue: $25,000", "COGS: $9,500", "OpEx: $6,500"],
      outcomeSummary: "Gross Margin: 62.00% ($15,500) | Net Margin: 36.00% ($9,000) | Markup: 163.16%",
      explanation: "After $9,500 COGS and $6,500 operating costs, net profit is $9,000 (36% net margin). Reaching 40% net margin at $16,000 total costs requires $26,666.67 revenue.",
    },
    faqs: [
      {
        question: "What is the difference between gross margin and markup?",
        answer: "Gross margin divides profit by selling revenue, whereas markup divides profit by cost. Margin can never reach 100% if costs exist, while markup can exceed 100% easily.",
      },
      {
        question: "Should payment processing fees go in COGS or OpEx?",
        answer: "For e-commerce unit economics, variable transaction fees are usually placed in COGS or variable fulfillment costs so gross margin accurately reflects per-order cash flow.",
      },
    ],
    relatedSlugs: ["markup-calculator", "break-even-calculator", "discount-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "markup-calculator",
    name: "Product Markup & Margin Converter",
    shortName: "Markup",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Convert unit cost and markup percentage into retail selling price, unit profit, equivalent gross margin %, and reverse markup.",
    seoTitle: "Markup Calculator — Price From Cost & Margin Conversion",
    metaDescription:
      "Calculate selling price from unit cost and markup %, view equivalent gross margin %, and reverse-solve markup from a target price.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Pure pricing math works identically across USD, GBP, CAD, AUD, EUR, and INR.",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Exact Pricing Formula",
    assumptionIds: [],
    fields: [
      { id: "unitCost", label: "Unit Cost (COGS)", type: "currency", defaultValue: 20, min: 0, step: "0.5" },
      { id: "markupPercent", label: "Markup Percentage (%)", type: "percent", defaultValue: 150, min: 0, max: 1000, step: "5" },
      { id: "desiredSellingPrice", label: "Target Selling Price (for Reverse Markup %)", type: "currency", defaultValue: 60, min: 0, step: "0.5" },
    ],
    overview:
      "Confusing markup with profit margin is one of retail's costliest pricing mistakes. A 50% markup on a $20 item produces a $30 price and only a 33.33% gross margin—barely enough to survive marketplace fees and paid acquisition.",
    formulaExplanation:
      "Selling Price = Unit Cost × (1 + Markup%). Gross Margin% = (Selling Price - Unit Cost) / Selling Price × 100. Reverse Markup% = (Target Price - Unit Cost) / Unit Cost × 100.",
    workedExample: {
      title: "2.5× Retail Pricing ($20 Unit Cost, 150% Markup)",
      scenario: "$20 cost marked up 150%, plus reverse markup check for a $60 sticker price.",
      inputsSummary: ["Unit Cost: $20.00", "Markup: 150%", "Target Price Check: $60.00"],
      outcomeSummary: "Selling Price: $50.00 ($30 profit, 60.00% margin) | Markup for $60: 200.00%",
      explanation: "Marking up $20 by 150% adds $30 profit for a $50 retail price (60% gross margin).",
    },
    faqs: [
      {
        question: "What markup gives a 50% gross margin?",
        answer: "A 100% markup (doubling your unit cost) produces an exact 50% gross profit margin.",
      },
      {
        question: "How much markup do DTC e-commerce brands typically aim for?",
        answer: "Many physical-product brands target 3×–5× landed cost (200%–400% markup, or 67%–80% gross margin) to afford shipping subsidies, refunds, and paid ads.",
      },
    ],
    relatedSlugs: ["profit-margin-calculator", "discount-calculator", "break-even-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "break-even-calculator",
    name: "Break-Even Units & Revenue Calculator",
    shortName: "Break-Even",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Calculate exact break-even sales units, break-even revenue, unit contribution margin, and units needed to reach a profit target.",
    seoTitle: "Break-Even Point Calculator — Units, Revenue & Profit Goal",
    metaDescription:
      "Calculate break-even units, revenue threshold, unit contribution margin, and exact sales volume required for your target profit.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Break-even contribution analysis works identically in USD, GBP, CAD, AUD, EUR, and INR.",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Exact CVP Formula",
    assumptionIds: [],
    fields: [
      { id: "fixedCosts", label: "Total Fixed Period Costs (Rent, Salaries, SaaS)", type: "currency", defaultValue: 8000, min: 0, step: "100" },
      { id: "sellingPricePerUnit", label: "Selling Price Per Unit", type: "currency", defaultValue: 50, min: 0.01, step: "0.5", allowZero: false },
      { id: "variableCostPerUnit", label: "Variable Cost Per Unit (COGS + Ship + Fees)", type: "currency", defaultValue: 18, min: 0, step: "0.5" },
      { id: "targetProfit", label: "Target Period Profit (Reverse Volume)", type: "currency", defaultValue: 10000, min: 0, step: "100" },
    ],
    overview:
      "Cost-Volume-Profit (CVP) break-even analysis shows how many units you must sell each month before your business earns its first dollar of net profit. Including payment fees and shipping inside Variable Cost Per Unit keeps your threshold realistic.",
    formulaExplanation:
      "Unit Contribution Margin = Price - Variable Cost. Break-Even Units = Fixed Costs / Contribution Margin. Break-Even Revenue = Break-Even Units × Price.",
    workedExample: {
      title: "Product Launch with $8,000 Fixed Overhead",
      scenario: "$8,000 fixed monthly costs, $50 unit price, $18 variable cost ($32 contribution), and $10,000 profit goal.",
      inputsSummary: ["Fixed Costs: $8,000", "Price: $50.00", "Variable Cost: $18.00", "Target Profit: $10,000"],
      outcomeSummary: "Break-Even: 250 units ($12,500 revenue) | For $10k Profit: 563 units",
      explanation: "Each sale contributes $32 toward overhead; 250 units eliminate the $8,000 fixed cost, and 563 units deliver $10,000+ operating profit.",
    },
    faqs: [
      {
        question: "What happens if variable cost exceeds selling price?",
        answer: "If contribution margin is zero or negative, selling more units increases losses and break-even is impossible until price increases or unit costs drop.",
      },
      {
        question: "Should marketing spend be fixed or variable?",
        answer: "Fixed retainer/content costs belong in Fixed Costs, whereas CPA ad spend per order belongs in Variable Cost Per Unit.",
      },
    ],
    relatedSlugs: ["profit-margin-calculator", "shopify-fee-calculator", "customer-acquisition-cost-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "sales-tax-calculator",
    name: "Sales Tax Forward & Reverse Calculator",
    shortName: "Sales Tax",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Add sales tax to a pre-tax subtotal or reverse-extract pre-tax revenue from a tax-inclusive receipt.",
    seoTitle: "Sales Tax Calculator — Add or Remove Sales Tax",
    metaDescription:
      "Calculate forward sales tax or extract pre-tax revenue from tax-inclusive amounts with custom state and local tax percentages.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Informational arithmetic tool—not tax advice. State, county, and municipal sales tax rules vary by nexus and item type.",
    isEstimateHeavy: true,
    isTaxRelated: true,
    estimateBadgeLabel: "Arithmetic Estimate — Verify Local Rate",
    assumptionIds: ["tax_rates"],
    fields: [
      {
        id: "mode",
        label: "Calculation Direction",
        type: "radio",
        defaultValue: "add",
        options: [
          { value: "add", label: "Add Sales Tax (Pre-Tax → Total)" },
          { value: "remove", label: "Extract Sales Tax (Total → Pre-Tax)" },
        ],
      },
      { id: "amount", label: "Amount", type: "currency", defaultValue: 100, min: 0, step: "0.01" },
      { id: "taxRatePercent", label: "Combined Sales Tax Rate (%)", type: "percent", defaultValue: 8.25, min: 0, max: 35, step: "0.05" },
    ],
    overview:
      "Calculating sales tax forward adds a state/local percentage onto pre-tax price, whereas extracting tax from an all-in receipt requires dividing by (1 + tax rate) rather than multiplying by the tax rate.",
    formulaExplanation:
      "Add Mode: Tax = Pre-Tax × Rate%; Total = Pre-Tax + Tax. Reverse Mode: Pre-Tax = Total / (1 + Rate%); Tax = Total - Pre-Tax.",
    workedExample: {
      title: "8.25% Sales Tax on $100 Pre-Tax vs $108.25 Inclusive",
      scenario: "Adding 8.25% to $100.00 subtotal.",
      inputsSummary: ["Pre-Tax: $100.00", "Rate: 8.25%", "Mode: Add Sales Tax"],
      outcomeSummary: "Sales Tax: $8.25 | Total Invoice: $108.25",
      explanation: "$100 × 0.0825 = $8.25 tax, yielding $108.25 total. Reversing $108.25 / 1.0825 returns $100.00.",
    },
    faqs: [
      {
        question: "Why can't I multiply a tax-inclusive price by 8.25% to extract tax?",
        answer: "8.25% of $108.25 equals $8.93 instead of $8.25 because the tax rate applies only to the pre-tax base ($108.25 / 1.0825 = $100).",
      },
      {
        question: "Does this determine my economic nexus?",
        answer: "No. Consult your state department of revenue or CPA to confirm sales tax nexus thresholds and product exemptions.",
      },
    ],
    relatedSlugs: ["vat-calculator", "gst-calculator", "discount-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "vat-calculator",
    name: "VAT Inclusive & Exclusive Calculator",
    shortName: "VAT Calculator",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Add or strip Value-Added Tax (VAT) cleanly using UK (20%), Germany (19%), EU standard, or custom VAT rates.",
    seoTitle: "VAT Calculator — Add or Remove VAT (UK, EU & Custom)",
    metaDescription:
      "Calculate VAT-inclusive and VAT-exclusive prices instantly with UK (20%), Germany (19%), reduced (5%), and custom VAT rate presets.",
    supportsCurrencySelector: true,
    defaultCurrency: "GBP",
    currencyPolicyNote:
      "Headline statutory presets reflect UK 20% and German 19% standard rates; confirm reduced/exempt classifications before issuing formal VAT invoices.",
    isEstimateHeavy: true,
    isTaxRelated: true,
    estimateBadgeLabel: "Statutory Presets — Not Tax Advice",
    assumptionIds: ["tax_rates"],
    presets: [
      { id: "vat-uk", label: "UK Standard (20%)", currency: "GBP", values: { taxRatePercent: 20 } },
      { id: "vat-de", label: "Germany Standard (19%)", currency: "EUR", values: { taxRatePercent: 19 } },
      { id: "vat-reduced", label: "Reduced Rate (5%)", values: { taxRatePercent: 5 } },
    ],
    fields: [
      {
        id: "mode",
        label: "VAT Direction",
        type: "radio",
        defaultValue: "add",
        options: [
          { value: "add", label: "Add VAT (Net → Gross)" },
          { value: "remove", label: "Remove VAT (Gross → Net)" },
        ],
      },
      { id: "amount", label: "Invoice / Receipt Amount", type: "currency", defaultValue: 120, min: 0, step: "0.01" },
      { id: "taxRatePercent", label: "VAT Rate (%)", type: "percent", defaultValue: 20, min: 0, max: 35, step: "0.5" },
    ],
    overview:
      "B2B quotes in the UK and Europe are typically written VAT-exclusive (Net), while consumer retail prices are displayed VAT-inclusive (Gross). Switching seamlessly between Add and Remove modes ensures clean invoicing and expense bookkeeping.",
    formulaExplanation:
      "Add VAT: VAT = Net × Rate%; Gross = Net × (1 + Rate%). Remove VAT: Net = Gross / (1 + Rate%); VAT = Gross - Net.",
    workedExample: {
      title: "UK 20% VAT Extraction on £120 Gross Receipt",
      scenario: "Remove Mode on £120.00 VAT-inclusive receipt at 20% UK VAT.",
      inputsSummary: ["Gross: £120.00", "VAT Rate: 20%", "Mode: Remove VAT"],
      outcomeSummary: "Pre-VAT Net: £100.00 | VAT Component: £20.00",
      explanation: "Dividing £120 by 1.20 extracts £100.00 net revenue and £20.00 reclaimable VAT.",
    },
    faqs: [
      {
        question: "Do UK/EU B2B SaaS invoices always charge VAT?",
        answer: "Cross-border B2B services often apply reverse-charge VAT rules depending on valid VAT registration numbers. Verify reverse-charge eligibility with your accountant.",
      },
      {
        question: "What is the VAT fraction formula for 20%?",
        answer: "For 20% VAT, the VAT component of a gross price equals Gross ÷ 6 (since 0.20 / 1.20 = 1/6).",
      },
    ],
    relatedSlugs: ["gst-calculator", "sales-tax-calculator", "stripe-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "gst-calculator",
    name: "GST Inclusive & Exclusive Calculator",
    shortName: "GST Calculator",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Add or extract Goods and Services Tax (GST) for India (5%/12%/18%/28% with CGST/SGST split), Australia (10%), and Canada (5%).",
    seoTitle: "GST Calculator — India, Australia & Canada Inclusive/Exclusive",
    metaDescription:
      "Calculate GST exclusive and inclusive amounts with presets for India (18%/12%/5%/28% + CGST/SGST split), Australia (10%), and Canada (5%).",
    supportsCurrencySelector: true,
    defaultCurrency: "INR",
    currencyPolicyNote:
      "When INR is selected, intra-state CGST + SGST 50/50 split details are displayed automatically. Informational estimate only—not tax advice.",
    isEstimateHeavy: true,
    isTaxRelated: true,
    estimateBadgeLabel: "Regional GST Presets — Not Tax Advice",
    assumptionIds: ["tax_rates"],
    presets: [
      { id: "gst-in-18", label: "India Services / Standard (18%)", currency: "INR", values: { taxRatePercent: 18 } },
      { id: "gst-in-12", label: "India Slab (12%)", currency: "INR", values: { taxRatePercent: 12 } },
      { id: "gst-in-5", label: "India Essential (5%)", currency: "INR", values: { taxRatePercent: 5 } },
      { id: "gst-au-10", label: "Australia GST (10%)", currency: "AUD", values: { taxRatePercent: 10 } },
      { id: "gst-ca-5", label: "Canada Federal GST (5%)", currency: "CAD", values: { taxRatePercent: 5 } },
    ],
    fields: [
      {
        id: "mode",
        label: "GST Direction",
        type: "radio",
        defaultValue: "add",
        options: [
          { value: "add", label: "Add GST (Exclusive → Inclusive)" },
          { value: "remove", label: "Extract GST (Inclusive → Exclusive)" },
        ],
      },
      { id: "amount", label: "Invoice / Base Amount", type: "currency", defaultValue: 10000, min: 0, step: "1" },
      { id: "taxRatePercent", label: "GST Slab Rate (%)", type: "percent", defaultValue: 18, min: 0, max: 40, step: "0.5" },
    ],
    overview:
      "Goods and Services Tax (GST) operates across India, Australia, Canada, and Singapore using distinct statutory percentages. Freelancers, agencies, and SaaS sellers frequently switch between quoting GST-exclusive retainers and breaking down GST-inclusive payments.",
    formulaExplanation:
      "Add GST: GST = Base × Rate%; Total = Base + GST. Remove GST: Base = Total / (1 + Rate%); GST = Total - Base.",
    workedExample: {
      title: "₹10,000 Freelance Retainer Invoice at 18% India GST",
      scenario: "Add Mode on ₹10,000 base fee at 18% GST.",
      inputsSummary: ["Base Fee: ₹10,000.00", "GST Slab: 18%", "Mode: Add GST"],
      outcomeSummary: "GST: ₹1,800.00 (₹900 CGST + ₹900 SGST intra-state) | Total Invoice: ₹11,800.00",
      explanation: "18% GST adds ₹1,800.00 onto ₹10,000, bringing the total invoice to ₹11,800.00.",
    },
    faqs: [
      {
        question: "How does CGST + SGST split work in India?",
        answer: "For intra-state supplies within the same Indian state, 18% GST splits evenly into 9% CGST + 9% SGST. Inter-state supplies bill 18% IGST.",
      },
      {
        question: "How do I reverse-calculate GST from an ₹11,800 receipt?",
        answer: "Select 'Extract GST' and enter ₹11,800 at 18%—the calculator divides by 1.18 to isolate ₹10,000 base value and ₹1,800 GST.",
      },
    ],
    relatedSlugs: ["vat-calculator", "sales-tax-calculator", "freelance-tax-buffer-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "discount-calculator",
    name: "Discount, Stacked Savings & Margin Impact Calculator",
    shortName: "Discount",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Calculate sequential stacked promo discounts accurately, post-discount tax totals, customer savings, and remaining unit gross margin.",
    seoTitle: "Discount & Stacked Coupon Margin Calculator",
    metaDescription:
      "Calculate stacked percentage discounts, total savings, tax after discount, and post-discount gross margin on retail products.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Exact sequential compounding discount math across USD, GBP, CAD, AUD, EUR, and INR.",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Exact Sequential Discount Math",
    assumptionIds: [],
    fields: [
      { id: "originalPrice", label: "Original Retail Price", type: "currency", defaultValue: 120, min: 0, step: "0.5" },
      { id: "firstDiscountPercent", label: "Primary Discount (%)", type: "percent", defaultValue: 20, min: 0, max: 100, step: "1" },
      { id: "secondDiscountPercent", label: "Extra Stacked Coupon (%)", type: "percent", defaultValue: 10, min: 0, max: 100, step: "1" },
      { id: "unitCost", label: "Product Unit Cost (to check Margin)", type: "currency", defaultValue: 45, min: 0, step: "0.5" },
      { id: "taxRatePercent", label: "Sales Tax / VAT After Discount (%)", type: "percent", defaultValue: 0, min: 0, max: 35, step: "0.5" },
    ],
    overview:
      "Storewide promotions stacked with email welcome codes compound sequentially rather than adding linearly—20% off plus an extra 10% code produces a 28% combined markdown, not 30%. Checking remaining gross margin stops aggressive coupon stacking from turning sales unprofitable.",
    formulaExplanation:
      "Discounted Price = Original × (1 - d1%) × (1 - d2%). Effective Discount% = (Original - Discounted) / Original × 100. Post-Discount Margin = (Discounted - Unit Cost) / Discounted.",
    workedExample: {
      title: "$120 Jacket at 20% Off + Extra 10% Code",
      scenario: "$120 original price, 20% + 10% stacked discount, $45 COGS, 0% tax.",
      inputsSummary: ["Original: $120.00", "After 20%: $96.00", "After extra 10%: $86.40", "COGS: $45.00"],
      outcomeSummary: "Sale Price: $86.40 | Saved: $33.60 (28.00% off) | Remaining Margin: 47.92%",
      explanation: "Applying 20% brings $120 to $96, and another 10% off $96 brings the final price to $86.40 (28% total savings).",
    },
    faqs: [
      {
        question: "Why is 20% off + 10% off equal to 28% off instead of 30%?",
        answer: "Because the second 10% discount applies to the already-reduced 80% price (10% × 80% = 8%), totaling 20% + 8% = 28% off.",
      },
      {
        question: "Is sales tax applied before or after store discounts?",
        answer: "In most retail jurisdictions, sales tax applies to the final discounted price paid by the buyer rather than the pre-coupon sticker price.",
      },
    ],
    relatedSlugs: ["profit-margin-calculator", "markup-calculator", "sales-tax-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "revenue-forecast-calculator",
    name: "Monthly & Annual Revenue Growth Forecast Calculator",
    shortName: "Revenue Forecast",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Project compound monthly revenue, cumulative gross profit, churn drag, and ending Annual Run Rate across 1 to 60 months.",
    seoTitle: "Revenue Growth Forecast Calculator — Compounding & Churn",
    metaDescription:
      "Model monthly compounding revenue growth net of churn over 1 to 60 months with cumulative revenue, gross profit, and ending ARR.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Compounds monthly in your chosen currency; projections are scenario planning models rather than guaranteed financial forecasts.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Scenario Projection Model",
    assumptionIds: [],
    fields: [
      { id: "startingMonthlyRevenue", label: "Starting Monthly Revenue (Month 1)", type: "currency", defaultValue: 5000, min: 0, step: "100" },
      { id: "monthlyGrowthRatePercent", label: "Gross Monthly Growth Rate (%)", type: "percent", defaultValue: 12, min: 0, max: 100, step: "0.5" },
      { id: "monthlyChurnPercent", label: "Monthly Revenue Churn / Decay (%)", type: "percent", defaultValue: 3, min: 0, max: 50, step: "0.5" },
      { id: "monthsToProject", label: "Projection Horizon (Months)", type: "number", defaultValue: 12, min: 1, max: 60, step: "1", allowZero: false },
      { id: "grossMarginPercent", label: "Average Gross Margin (%)", type: "percent", defaultValue: 75, min: 0, max: 100, step: "1" },
    ],
    overview:
      "Top-line growth projections frequently fail because they omit monthly churn drag. Applying a combined net compounding factor shows realistic ending monthly revenue, cumulative cash collected over the horizon, and ending annualized run rate.",
    formulaExplanation:
      "Net Monthly Factor = (1 + Growth%) × (1 - Churn%). Month[n] Revenue = Month[1] × Factor^(n-1). Cumulative Profit = Sum(Month 1..N) × Gross Margin%.",
    workedExample: {
      title: "12-Month Projection Starting at $5,000/mo",
      scenario: "$5,000 Month 1, 12% monthly growth, 3% churn (8.64% net compounding), 12 months, 75% gross margin.",
      inputsSummary: ["Month 1: $5,000", "Net Monthly Rate: +8.64%", "Horizon: 12 months", "Gross Margin: 75%"],
      outcomeSummary: "Month 12 Revenue: $12,441.06 | 12-Mo Cumulative: $98,564.43 | Cum. Gross Profit: $73,923.32",
      explanation: "Even with 3% monthly churn pulling down 12% gross growth to 8.64% net monthly compounding, revenue reaches $12,441.06/month by Month 12.",
    },
    faqs: [
      {
        question: "Why combine growth and churn multiplicatively?",
        answer: "If revenue grows by 12% and 3% of the new base churns, the remaining net factor is 1.12 × 0.97 = 1.0864 (+8.64% net monthly compounding).",
      },
      {
        question: "Should I model 12 months or 36 months?",
        answer: "12-month horizons are best for operational cash planning; multi-year exponential growth curves typically flatten as market channels saturate.",
      },
    ],
    relatedSlugs: ["recurring-revenue-calculator", "customer-acquisition-cost-calculator", "break-even-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "customer-acquisition-cost-calculator",
    name: "Customer Acquisition Cost (CAC) & LTV:CAC Calculator",
    shortName: "CAC & LTV",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Measure true CAC, gross-margin Customer Lifetime Value (LTV), LTV:CAC ratio, and CAC payback period in months.",
    seoTitle: "CAC & LTV:CAC Ratio Calculator — Payback Period & Margin",
    metaDescription:
      "Calculate Customer Acquisition Cost (CAC), gross-margin LTV, LTV:CAC efficiency ratio, and CAC payback months.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Calculates CAC and LTV unit economics in your selected currency; assumes steady-state monthly churn.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Unit Economics Benchmark",
    assumptionIds: [],
    fields: [
      { id: "marketingAndSalesSpend", label: "Total Marketing & Sales Spend", type: "currency", defaultValue: 6000, min: 0, step: "100" },
      { id: "newCustomersAcquired", label: "New Paying Customers Acquired", type: "number", defaultValue: 50, min: 1, step: "1", allowZero: false },
      { id: "averageMonthlyRevenuePerCustomer", label: "Average Monthly Revenue / Customer (ARPU)", type: "currency", defaultValue: 45, min: 0, step: "1" },
      { id: "grossMarginPercent", label: "Gross Margin (%)", type: "percent", defaultValue: 80, min: 0, max: 100, step: "1" },
      { id: "monthlyChurnPercent", label: "Monthly Customer Churn (%)", type: "percent", defaultValue: 5, min: 0.1, max: 100, step: "0.1", allowZero: false },
    ],
    overview:
      "Calculating LTV on top-line revenue instead of gross profit creates dangerous over-spending on paid ads. Dividing gross-margin monthly profit by monthly churn yields realistic LTV, LTV:CAC efficiency ratio, and months to recover ad spend.",
    formulaExplanation:
      "CAC = Total Spend / New Customers. Gross-Margin LTV = (ARPU × Gross Margin%) / Monthly Churn%. Payback Months = CAC / (ARPU × Gross Margin%).",
    workedExample: {
      title: "SaaS App Spending $6,000 to Acquire 50 Subscribers",
      scenario: "$6,000 spend, 50 new customers ($120 CAC), $45 ARPU, 80% gross margin ($36/mo GP), 5% monthly churn.",
      inputsSummary: ["Spend: $6,000", "Customers: 50", "ARPU: $45", "Margin: 80%", "Churn: 5%"],
      outcomeSummary: "CAC: $120.00 | Gross-Margin LTV: $720.00 | LTV:CAC: 6.00× | Payback: 3.3 mos",
      explanation: "Each customer generates $36/month in gross profit over a 20-month average lifetime ($720 LTV), paying back the $120 CAC in just 3.3 months.",
    },
    faqs: [
      {
        question: "What is a healthy LTV:CAC ratio and payback period?",
        answer: "B2B SaaS and subscription operators commonly target LTV:CAC of 3:1 or higher with a CAC payback period under 12 months.",
      },
      {
        question: "Should sales team salaries be included in Marketing & Sales Spend?",
        answer: "Yes. Fully loaded CAC includes paid ads, creative production, affiliate payouts, and sales commissions/salaries allocated to new customer acquisition.",
      },
    ],
    relatedSlugs: ["recurring-revenue-calculator", "shopify-fee-calculator", "revenue-forecast-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "recurring-revenue-calculator",
    name: "MRR, ARR & Net Revenue Retention Calculator",
    shortName: "Recurring Revenue",
    category: "business-profit",
    categoryLabel: "Business & Profit",
    tagline:
      "Track Ending MRR, Annual Recurring Revenue (ARR), Net New MRR, Net Revenue Retention (NRR %), and Gross Revenue Retention (GRR %).",
    seoTitle: "MRR, ARR & Net Revenue Retention (NRR) Calculator",
    metaDescription:
      "Calculate Monthly Recurring Revenue (MRR), ARR, Net New MRR, NRR %, and GRR % from new, expansion, contraction, and churned MRR.",
    popular: true,
    recentlyUpdated: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Standard subscription SaaS accounting definitions operating natively in USD, GBP, CAD, AUD, EUR, or INR.",
    isEstimateHeavy: false,
    estimateBadgeLabel: "Exact SaaS MRR Waterfall",
    assumptionIds: [],
    fields: [
      { id: "startingMrr", label: "Starting MRR (Beginning of Month)", type: "currency", defaultValue: 20000, min: 0, step: "100" },
      { id: "newMrr", label: "+ New Customer MRR", type: "currency", defaultValue: 3500, min: 0, step: "50" },
      { id: "expansionMrr", label: "+ Expansion / Upgrade MRR", type: "currency", defaultValue: 1800, min: 0, step: "50" },
      { id: "contractionMrr", label: "- Contraction / Downgrade MRR", type: "currency", defaultValue: 400, min: 0, step: "50" },
      { id: "churnedMrr", label: "- Churned / Canceled MRR", type: "currency", defaultValue: 900, min: 0, step: "50" },
    ],
    overview:
      "Subscription businesses, paid communities, and membership creators live by the MRR waterfall. Breaking monthly change into New, Expansion, Contraction, and Churn reveals whether existing customers naturally grow your business (NRR > 100%) or steadily leak revenue.",
    formulaExplanation:
      "Ending MRR = Starting + New + Expansion - Contraction - Churn. ARR = Ending MRR × 12. NRR% = (Starting + Expansion - Contraction - Churn) / Starting × 100.",
    workedExample: {
      title: "$20,000 MRR Micro-SaaS Cohort Waterfall",
      scenario: "$20,000 start, +$3,500 new, +$1,800 expansion, -$400 downgrades, -$900 churn.",
      inputsSummary: ["Start: $20,000", "New: +$3,500", "Expansion: +$1,800", "Loss: -$1,300"],
      outcomeSummary: "Ending MRR: $24,000 (ARR: $288,000) | NRR: 102.50% | GRR: 93.50%",
      explanation: "Because $1,800 in upgrades exceeded $1,300 in downgrades and churn, existing-customer NRR reached 102.5% while new signups added another $3,500.",
    },
    faqs: [
      {
        question: "What is the difference between NRR and GRR?",
        answer: "GRR measures retention excluding upgrades (capped at 100%), showing pure revenue durability; NRR includes expansion upgrades and can exceed 100%.",
      },
      {
        question: "Should one-time setup fees be counted in MRR?",
        answer: "No. Include only predictable recurring subscription revenue in MRR so ARR run rates remain accurate.",
      },
    ],
    relatedSlugs: ["customer-acquisition-cost-calculator", "revenue-forecast-calculator", "newsletter-revenue-calculator"],
    lastUpdated: "2026-12-16",
  },
];
