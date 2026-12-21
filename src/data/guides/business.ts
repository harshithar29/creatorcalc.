import type { CalculatorGuide } from "@/lib/types";

export const BUSINESS_GUIDES: Record<string, CalculatorGuide> = {
  "profit-margin-calculator": {
    deepDive: [
      "Separating Gross Profit Margin from Net Profit Margin prevents one of the most frequent financial blind spots in retail, SaaS, and agency businesses. Gross Margin measures direct product efficiency after Cost of Goods Sold (COGS)—telling you whether your unit economics work—while Net Profit Margin tracks what actually remains in the bank after paying operating expenses like paid ads, payroll, software subscriptions, rent, and accounting overhead.",
      "Because gross profit percentage divides profit by final selling revenue while markup divides profit by cost, healthy stores regularly look great on paper (60%+ gross margin) yet bleed cash on negative net margins once rising ad CPAs and fixed payroll pile up. Inspecting both margins side by side—alongside the exact Target Revenue needed to hit a chosen net margin goal—keeps scaling disciplined.",
    ],
    howToUseSteps: [
      "Enter Total Revenue / Sales for the month, quarter, or product line you are evaluating.",
      "Input Cost of Goods Sold (COGS)—direct unit manufacturing, wholesale product price, packaging, and direct fulfillment labor.",
      "Add Operating Expenses (marketing ads, SaaS subscriptions, team payroll, office rent, and insurance).",
      "Set Target Net Margin % to inspect the Reverse Target Revenue required to reach that net profitability goal at current costs.",
    ],
    pitfallsAndTips: [
      "Be consistent on where variable payment processing (2.9% + $0.30) and shipping sit—placing variable per-order fulfillment inside COGS reveals cleaner true contribution margin.",
      "Never confuse margin with markup: a 50% margin requires a 100% markup over cost, and profit margin can never reach 100% whenever any COGS or expense exists.",
      "Track net margin monthly rather than only during Q4 sales spikes so fixed overhead creep stays visible early.",
      "Compare margin across individual SKUs rather than blended company totals to prune hidden money-losing products.",
    ],
    extraFaqs: [
      {
        question: "What is considered a good net profit margin for small online businesses?",
        answer:
          "Benchmarks vary widely by model: physical e-commerce brands often net 10%–20% after ads and payroll, whereas digital products and lean service agencies frequently net 30%–60%+.",
      },
      {
        question: "Can revenue growth ever reduce net profit margin?",
        answer:
          "Yes. Scaling ad spend aggressively into diminishing ROAS returns or hiring full-time overhead ahead of revenue often lowers net margin percentage even as top-line sales climb.",
      },
    ],
  },
  "markup-calculator": {
    deepDive: [
      "Pricing products with markup math instead of profit-margin math quietly erodes wholesale and retail store profits. When a merchant buys inventory for $20 and adds a '50% markup' to list at $30, gross profit is $10—which equals only a 33.33% profit margin out of selling revenue. Once a marketplace commission (15%) and shipping subsidy eat $5–$7, virtually nothing remains.",
      "Converting instantly between Unit Cost, Markup Percentage, Retail Selling Price, and Equivalent Gross Margin % eliminates guesswork when setting sticker prices or checking supplier quotes. Even better, entering a Desired Selling Price lets you reverse-calculate the exact markup percentage behind a competitor's retail sticker price.",
    ],
    howToUseSteps: [
      "Enter your true landed Unit Cost (COGS)—wholesale price plus factory-to-warehouse freight, duties, and basic packaging.",
      "Adjust Markup Percentage (%) (for example 100% doubles cost for a 50% margin; 200% triples cost for a 66.67% margin) to compute Retail Selling Price and Dollar Profit.",
      "Enter any Desired Selling Price in the reverse input to verify the exact markup and margin implied by a target retail price point.",
      "Cross-check Equivalent Gross Margin % against your sales channel's commission and ad costs before locking prices.",
    ],
    pitfallsAndTips: [
      "Always include inbound freight, packaging boxes, and tariff duties inside Unit Cost so markup doesn't overstate true retail profit.",
      "Avoid 'keystone pricing' (2× cost = 100% markup = 50% margin) blindly if paid social ads consume 25%–35% of retail revenue; many DTC brands require 3×–4× landed cost.",
      "Check psychological price brackets (e.g., $49 vs $52) alongside markup math before publishing storefront catalogs.",
      "Recalculate markup quarterly whenever supplier raw materials or carrier shipping surcharges rise.",
    ],
    extraFaqs: [
      {
        question: "What markup percentage equals a 40% profit margin?",
        answer:
          "A 40% gross margin requires a 66.67% markup over unit cost, calculated as Margin / (1 - Margin) = 0.40 / 0.60.",
      },
      {
        question: "Why can markup exceed 100% while margin cannot?",
        answer:
          "Markup divides profit by cost (which can be 2×, 3×, or 10× cost = 200%–1,000% markup), whereas margin divides profit by selling price (where profit is always smaller than price unless cost is zero).",
      },
    ],
  },
  "break-even-calculator": {
    deepDive: [
      "Break-even Cost-Volume-Profit (CVP) analysis answers the single most crucial question before launching any physical product, subscription SaaS, or live event: how many units must you sell each period to cover fixed overhead completely before earning your first dollar of net profit? Tracking Unit Contribution Margin—selling price minus every variable cost per sale—determines how rapidly overhead gets paid off.",
      "Adding a Target Period Profit input pushes CVP analysis one step further than basic survival math, revealing the exact monthly unit volume and dollar revenue needed not merely to reach $0, but to achieve your actual operating income target.",
    ],
    howToUseSteps: [
      "Total your Fixed Period Costs (monthly rent, team salaries, SaaS tools, retainers, and fixed marketing overhead that remain constant even at 0 sales).",
      "Enter Selling Price Per Unit and complete Variable Cost Per Unit (including manufacturing COGS, unit shipping label, payment processing fee, and marketplace commission).",
      "Enter a Target Period Profit goal to compute total units needed for both break-even ($0 profit) and your income goal.",
      "Check Unit Contribution Margin to verify each sale genuinely contributes cash rather than losing money on variable fulfillment.",
    ],
    pitfallsAndTips: [
      "Putting only wholesale COGS into Variable Cost while ignoring $4–$6 in shipping and $1.50 in payment processing leads to dangerously low break-even estimates.",
      "If Variable Cost equals or exceeds Selling Price, selling higher volume accelerates losses—either raise price, bundle add-ons, or cut variable costs immediately.",
      "Keep fixed overhead lean prior to reaching break-even units so a 20% seasonal dip doesn't push operations into monthly deficits.",
      "Pair break-even units against realistic website traffic conversion rates (1.5%–3%) to verify how many monthly site visitors break-even requires.",
    ],
    extraFaqs: [
      {
        question: "Does cutting fixed costs or raising price lower break-even faster?",
        answer:
          "Raising price increases Unit Contribution Margin directly across every sale, often lowering break-even volume faster than modest fixed-cost trims, provided conversion rate holds steady.",
      },
      {
        question: "How do discounts affect my break-even unit count?",
        answer:
          "Even a 15% site-wide sale cuts Unit Contribution Margin sharply because variable costs stay fixed—requiring significantly more units sold just to earn the same fixed overhead.",
      },
    ],
  },
  "sales-tax-calculator": {
    deepDive: [
      "US state, county, and city sales taxes operate at the checkout subtotal level—meaning merchants add combined tax percentages onto pre-tax prices on invoices while extracting tax back out when reconciling all-in gross cash receipts. Performing reverse extraction carelessly by multiplying a tax-inclusive receipt by the tax percentage gives the wrong tax dollar figure every time.",
      "For example, multiplying a $108.25 tax-inclusive receipt by 8.25% produces $8.93 instead of the real $8.25 collected tax, overstating tax liability. Dividing the gross total cleanly by (1 + tax rate) reverses sales tax accurately back to pre-tax net sales.",
    ],
    howToUseSteps: [
      "Select Calculation Direction: Add Sales Tax (Pre-Tax → Total) for quoting invoices, or Extract Sales Tax (Total → Pre-Tax) for accounting on tax-inclusive receipts.",
      "Enter the Amount and your Combined Sales Tax Rate (%) (state + county + city local percentage).",
      "Inspect the isolated Pre-Tax Subtotal, Sales Tax Dollar Amount, and Gross Total side by side.",
      "Keep the output strictly for arithmetic preparation alongside official point-of-sale or CPA tax filings.",
    ],
    pitfallsAndTips: [
      "Remember this calculator performs pure arithmetic and cannot determine state economic nexus thresholds ($100k sales or 200 transactions) or product taxability exemptions.",
      "On multi-rate jurisdictions, verify destination-based vs origin-based state rules before configuring manual storefront tax tables.",
      "Note that marketplace facilitators (Amazon, Etsy, eBay, Walmart, TikTok Shop) normally collect and remit US sales tax automatically across facilitator-law states.",
      "Always record collected sales tax as a liability on your balance sheet rather than top-line business revenue.",
    ],
    extraFaqs: [
      {
        question: "Is freight or shipping subject to US sales tax?",
        answer:
          "Shipping taxability varies by state—some states tax delivery charges whenever the underlying item is taxable, while others exempt separately stated common-carrier shipping.",
      },
      {
        question: "How do I back out tax when a cash register includes sales tax in ticket prices?",
        answer:
          "Switch to Extract Sales Tax mode and enter the gross ticket total alongside your combined rate to isolate true net sales.",
      },
    ],
  },
  "vat-calculator": {
    deepDive: [
      "Value-Added Tax (VAT) governs B2B and consumer invoicing across the United Kingdom (20% standard rate), Germany (19% standard rate), the European Union (typically 17%–27% depending on member state), and dozens of global markets. Because B2B contracts normally state prices VAT-exclusive (Net) while B2C consumer storefronts display VAT-inclusive (Gross) pricing, toggling cleanly between Add and Remove VAT prevents costly pricing misquotes.",
      "Using exact division by (1 + VAT%) when stripping VAT from business travel, SaaS receipts, or retail cash registers avoids under-reporting net expenses or misstating reclaimable input VAT on quarterly returns.",
    ],
    howToUseSteps: [
      "Choose a statutory rate preset—UK Standard (20%), Germany Standard (19%), or Reduced Rate (5%)—or type any EU/international VAT rate.",
      "Pick VAT Direction: Add VAT (Net → Gross) when preparing an invoice, or Remove VAT (Gross → Net) when auditing inclusive receipts.",
      "Enter your Invoice or Receipt Amount in GBP, EUR, or another currency.",
      "Review Pre-VAT Net Revenue, VAT Component, and Gross Total for clear invoice formatting and accounting.",
    ],
    pitfallsAndTips: [
      "Check product category classification carefully—food staples, books, children's clothing, and digital products often qualify for zero, reduced, or reverse-charge VAT depending on country rules.",
      "Cross-border B2B SaaS sales between VAT-registered entities frequently apply reverse-charge VAT rules (0% charged on invoice with buyer accounting locally) rather than charging domestic VAT.",
      "Remember that registered businesses reclaiming input VAT still only recognize VAT-exclusive Net amounts as P&L revenue and expenses.",
      "Confirm local VAT registration turnover thresholds with an accountant before issuing formal VAT tax invoices.",
    ],
    extraFaqs: [
      {
        question: "What is the quick fraction trick for checking 20% UK VAT?",
        answer:
          "To extract 20% VAT from a VAT-inclusive UK price in your head, divide the gross total by 6 (since 0.20 / 1.20 = 1/6); to add 20% to net, multiply by 1.2.",
      },
      {
        question: "Does VAT apply to international digital product sales to consumers?",
        answer:
          "Many digital B2C rules tax purchases at the buyer's country VAT rate regardless of seller location, which is why Merchant of Record platforms (Gumroad, Paddle, Lemon Squeezy) handle VAT remittance automatically.",
      },
    ],
  },
  "gst-calculator": {
    deepDive: [
      "Goods and Services Tax (GST) uses a multi-slab or unified framework across India (5%, 12%, 18%, and 28% statutory slabs), Australia (10% flat GST), Canada (5% federal GST plus provincial HST/PST where applicable), and Singapore. For freelance agencies, e-commerce sellers, and SaaS companies, quoting client retainers as '₹10,000 + GST' vs receiving an all-in '₹11,800 inclusive' payment requires instant forward and reverse calculation.",
      "When INR currency is active on an Indian GST calculation, this tool automatically breaks out the intra-state 50/50 split into Central GST (CGST) and State GST (SGST)—for example showing ₹900 CGST + ₹900 SGST on an 18% ₹10,000 invoice—or full IGST for inter-state supplies.",
    ],
    howToUseSteps: [
      "Click your regional preset—India Services/Standard (18%), India 12%, India 5%, Australia GST (10%), or Canada Federal GST (5%)—or adjust GST Slab Rate (%) manually.",
      "Select GST Direction: Add GST (Exclusive → Inclusive) when raising a new tax invoice, or Extract GST (Inclusive → Exclusive) when unpacking gross payments.",
      "Enter your Invoice or Base Amount in INR, AUD, CAD, or another selected currency.",
      "Check the separated Base Value, total GST amount, and (when INR is selected) CGST + SGST intra-state split breakdown.",
    ],
    pitfallsAndTips: [
      "For Indian service exporters billing foreign clients in USD/EUR with an active Letter of Undertaking (LUT), qualifying export of services invoices are often zero-rated (0% GST charged with ITC refund eligibility)—verify LUT status with your Chartered Accountant.",
      "Never add 18% blindly without verifying HSN/SAC service codes and exempt categories first.",
      "In Canada, remember provinces like Ontario (13% HST) or Atlantic provinces (15% HST) harmonize provincial tax directly into the single combined rate—enter 13% or 15% when modeling HST.",
      "Treat this tool strictly as mathematical billing aid rather than formal tax compliance advice.",
    ],
    extraFaqs: [
      {
        question: "What is the difference between CGST/SGST and IGST in India?",
        answer:
          "Intra-state sales (seller and buyer in the same Indian state) split GST equally into CGST and SGST (9% + 9% for an 18% slab), whereas inter-state sales bill the full 18% as IGST.",
      },
      {
        question: "How does Australia handle GST-inclusive retail prices?",
        answer:
          "Australian retail displays generally include the 10% GST; in Extract GST mode, dividing an A$110 inclusive price by 1.10 cleanly isolates A$100 net and A$10 GST.",
      },
    ],
  },
  "discount-calculator": {
    deepDive: [
      "Promotional campaigns frequently stack multiple offers—such as a 20% sitewide seasonal sale paired with a 10% SMS welcome promo code. Shoppers and inexperienced merchants often assume 20% + 10% equals 30% off, yet sequential discounts compound multiplicatively: the second 10% applies strictly to the already discounted 80% balance, resulting in an exact 28% effective markdown.",
      "Even small markdowns impact store profit far harder than they look on revenue. Cutting price by 28% on an item carrying 45% unit cost leaves fixed manufacturing COGS unchanged—meaning unit profit drops dramatically and remaining gross margin shrinks rapidly.",
    ],
    howToUseSteps: [
      "Enter the product's Original Retail Price before promotional markdowns.",
      "Input your Primary Discount (%) (e.g., 20% seasonal promo) and any Extra Stacked Coupon (%) (such as a 10% email/SMS signup code).",
      "Add Product Unit Cost (COGS) and optional post-discount Sales Tax / VAT Rate (%).",
      "Check Final Sale Price, Effective Combined Discount %, Total Customer Savings, and Remaining Gross Margin %.",
    ],
    pitfallsAndTips: [
      "Check your Post-Discount Remaining Gross Margin before turning on cart-wide coupon stacking—setting promo codes not to stack prevents unintended margin wipeouts.",
      "Compare percentage discounts against gift-with-purchase or tiered spend thresholds ('Spend $100, save $20') which raise Average Order Value instead of eroding small carts.",
      "When evaluating flash discounts alongside marketplace fees, remember commissions drop only slightly while profit margin collapses fastest on low-margin SKUs.",
      "Always verify whether local VAT/sales tax applies after discounts so tax previews stay realistic.",
    ],
    extraFaqs: [
      {
        question: "Does the order of two stacked percentage discounts change the final price?",
        answer:
          "No. Because multiplication is commutative, 20% off followed by 10% off yields the exact same price (0.80 × 0.90 = 0.72, or 28% off) as 10% off followed by 20% off.",
      },
      {
        question: "How much extra sales volume is needed to offset a 20% discount?",
        answer:
          "On a product with 40% initial margin, dropping price 20% cuts unit margin in half—requiring 100% more units sold (double the volume!) just to earn the same total dollar gross profit.",
      },
    ],
  },
  "revenue-forecast-calculator": {
    deepDive: [
      "Straight-line spreadsheets and naive compounding projections routinely overshoot reality because they multiply gross monthly customer growth without deducting monthly revenue churn. In subscription SaaS, retainers, memberships, and repeat-purchase brands, even a seemingly small 3%–5% monthly churn pulls down compounding trajectories substantially over 12 to 36 months.",
      "Combining Gross Monthly Growth Rate and Monthly Revenue Churn multiplicatively computes true net monthly compounding, rolling up Month-N ending MRR, annualized ending run rate (ARR equivalent), cumulative cash collected over the horizon, and cumulative gross profit after product/service delivery margins.",
    ],
    howToUseSteps: [
      "Enter Starting Monthly Revenue (Month 1 baseline) in your operating currency.",
      "Input realistic Gross Monthly Growth Rate (%) alongside Monthly Revenue Churn / Decay (%) to establish net monthly compounding.",
      "Set Projection Horizon (Months) from 1 up to 60 months (12 months is best for practical annual operating budgets).",
      "Enter Average Gross Margin (%) to inspect Ending Monthly Revenue, Cumulative Revenue, Cumulative Gross Profit, and Ending Annual Run Rate.",
    ],
    pitfallsAndTips: [
      "Keep multi-year compound projections conservative—20% monthly growth may work from $1,000 to $10,000/month, but almost always slows as acquisition channels saturate.",
      "Test sensitivity by raising Monthly Churn by +2%: improving customer retention often beats chasing higher top-of-funnel ad growth over a 12-month horizon.",
      "Remember that Cumulative Gross Profit excludes fixed overhead (payroll, rent, tools) and Customer Acquisition Cost paid to acquire new growth.",
      "Reconcile forecast assumptions monthly against actual Net New MRR results so cash plans stay grounded.",
    ],
    extraFaqs: [
      {
        question: "What happens if Monthly Churn exceeds Monthly Growth?",
        answer:
          "The net monthly compounding factor drops below 1.0, showing month-over-month revenue contraction so you can spot leaky retention before scaling ad budgets.",
      },
      {
        question: "Why use Month 1 as the starting exponent (n - 1)?",
        answer:
          "Counting Month 1 as the already-realized starting baseline means a 12-month forecast compounds across 11 monthly growth steps from Month 1 through Month 12.",
      },
    ],
  },
  "customer-acquisition-cost-calculator": {
    deepDive: [
      "Scaling paid acquisition without unit-economics guardrails drains cash reserves quickly: spending $120 to acquire a customer looks great if you compare $120 against $900 of top-line lifetime revenue, yet turns dangerous if product COGS, API token bills, or fulfillment leave only 40% gross margin. Calculating Customer Lifetime Value (LTV) strictly on *gross profit* rather than top-line revenue ensures your ad spend recovers real cash.",
      "Pairing Gross-Margin LTV with LTV:CAC ratio and CAC Payback Period in months reveals how fast ad dollars recycle back into working capital. Even strong LTV:CAC ratios (4:1+) stall cash flow if payback takes 18+ months without outside capital.",
    ],
    howToUseSteps: [
      "Enter Total Marketing & Sales Spend for the period (include ad spend, creative fees, agency retainers, affiliate payouts, and sales commissions).",
      "Input New Paying Customers Acquired directly attributed during that evaluation window to derive blended CAC.",
      "Enter Average Monthly Revenue / Customer (ARPU) and true Gross Margin (%) (after COGS, processing, and direct delivery/API costs).",
      "Set Monthly Customer Churn (%) to view Gross-Margin LTV, LTV:CAC efficiency ratio, and CAC Payback Months.",
    ],
    pitfallsAndTips: [
      "Never put free users or unpaid trial signups into New Paying Customers—measure CAC strictly across converted paying customers.",
      "Always include creative production, affiliate commissions, and sales team costs inside fully loaded Marketing & Sales Spend rather than measuring Facebook ad spend alone.",
      "For bootstrapped SaaS or subscription e-commerce, aim for CAC payback under 4–9 months and LTV:CAC of 3:1 or better.",
      "Watch early cohort churn closely—dropping monthly churn from 8% down to 4% doubles expected customer lifetime and LTV automatically.",
    ],
    extraFaqs: [
      {
        question: "What does an LTV:CAC ratio below 3:1 tell you?",
        answer:
          "A ratio around 1:1 or 2:1 means customer acquisition consumes nearly all lifetime gross margin, leaving little money for R&D, engineering, rent, and profit.",
      },
      {
        question: "Why divide gross profit per month by monthly churn for LTV?",
        answer:
          "Under steady-state churn, average customer lifetime in months equals 1 / Monthly Churn%, making Gross-Margin LTV = (ARPU × Gross Margin%) / Churn%.",
      },
    ],
  },
  "recurring-revenue-calculator": {
    deepDive: [
      "Subscription SaaS apps, paid creator communities, and retainer agencies rely on the Monthly Recurring Revenue (MRR) waterfall to diagnose business health far better than total monthly cash deposits. Breaking net change into four clean drivers—New MRR, Expansion upgrades, Contraction downgrades, and Churned cancellations—immediately exposes whether growth comes from healthy compounding or simply pouring new leads into a leaky bucket.",
      "Tracking both Net Revenue Retention (NRR %) and Gross Revenue Retention (GRR %) gives founders exact clarity on existing-customer durability. When expansion upgrades from existing members exceed downgrades and churn (pushing NRR above 100%), the business grows organically every month even before signing a single new buyer.",
    ],
    howToUseSteps: [
      "Enter Starting MRR from the beginning of the evaluation month (normalized recurring value across monthly and 1/12th annual contracts).",
      "Add + New Customer MRR from first-time subscribers and + Expansion / Upgrade MRR (plan upgrades, added seats, or usage add-ons).",
      "Input - Contraction / Downgrade MRR and - Churned / Canceled MRR lost during the same calendar month.",
      "Review Ending MRR, annualized ARR run rate (Ending MRR × 12), Net New MRR, NRR %, and GRR %.",
    ],
    pitfallsAndTips: [
      "Never mix one-time setup fees, consulting projects, or non-recurring hardware charges into MRR—normalize strictly recurring contract values.",
      "Convert annual subscriptions cleanly by dividing annual contract cash by 12 so cash spikes in January don't distort monthly recurring run rates.",
      "Monitor GRR alongside NRR: high expansion upgrades can temporarily mask painful core logo churn if GRR slides below 85%–90%.",
      "Send proactive failed-payment dunning reminders for expired cards to recover involuntary churn before subscriptions cancel.",
    ],
    extraFaqs: [
      {
        question: "Can Gross Revenue Retention (GRR) ever exceed 100%?",
        answer:
          "No. Because GRR excludes expansion upgrades and tracks only Starting MRR minus Contraction and Churn, 100% is the mathematical ceiling.",
      },
      {
        question: "How is Annual Recurring Revenue (ARR) calculated from Ending MRR?",
        answer:
          "Standard SaaS accounting multiplies current Ending MRR by 12 months to show the annualized recurring revenue run rate.",
      },
    ],
  },
};
