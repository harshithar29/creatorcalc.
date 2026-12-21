import type { CalculatorGuide } from "@/lib/types";

export const FREELANCE_GUIDES: Record<string, CalculatorGuide> = {
  "stripe-fee-calculator": {
    deepDive: [
      "Stripe powers global invoicing, SaaS billing, and checkout links, yet its merchant fee schedule is strictly regional rather than one global flat rate converted by exchange rates. Domestic US cards charge 2.9% + $0.30, standard UK/EEA cards start around 1.5% + £0.20 or €0.25, Australia starts at 1.65% + A$0.30, and domestic Indian Visa/Mastercard charges carry 2.0% + ₹0.",
      "What trips up international freelancers and digital SaaS operators is fee stacking: accepting a card issued outside your Stripe account's home country triggers an international card surcharge (often 1.0%–1.85%), and converting buyer currency into your settlement currency triggers an additional FX conversion fee (1.0%–2.0%). Checking exact gross-up invoice numbers before sending Stripe payment links keeps every dollar of quoted net fee intact.",
    ],
    howToUseSteps: [
      "Click your merchant country preset (USD, GBP, EUR, CAD, AUD, or INR) to load Stripe's published domestic card percentages and fixed fees.",
      "Enter your Invoice or Checkout Amount in your settlement currency.",
      "Check International Card and/or Requires Currency Conversion whenever billing cross-border clients or foreign-issued cards.",
      "Review Net Received alongside Reverse Gross-Up Amount to know both what lands in your bank and what total to bill if passing fees transparently.",
    ],
    pitfallsAndTips: [
      "Do not forget local GST or VAT on Stripe fees themselves (for instance, 18% GST applies on Stripe processing fees in India).",
      "For large B2B retainers over $2,000, compare Stripe ACH Direct Debit or wire bank transfers against 2.9%–4.4% international card costs.",
      "Stripe does not refund original processing fees on standard customer refunds in most countries—factor strict scope deposits into milestone billing.",
      "If using Stripe Billing or Stripe Invoicing Plus features, check your dashboard for small extra 0.4%–0.7% platform billing charges.",
    ],
    extraFaqs: [
      {
        question: "Do American Express or corporate cards cost more on Stripe?",
        answer:
          "On standard blended US pricing, AMEX is typically included in the flat 2.9% + $0.30 rate, though select regions or custom IC++ pricing tiers assess higher interchange on premium corporate cards.",
      },
      {
        question: "Why does the Reverse Gross-Up add slightly more than 2.9%?",
        answer:
          "Because Stripe deducts 2.9% from the higher grossed-up invoice total too; dividing (Target Net + $0.30) by (1 - 0.029) ensures your payout equals the exact target net.",
      },
    ],
  },
  "paypal-fee-calculator": {
    deepDive: [
      "PayPal Business remains one of the fastest ways for clients to settle freelance invoices and digital purchases, but it carries noticeably steeper fees than domestic card rails once cross-border triggers fire. Standard US PayPal Checkout and invoicing start around 3.49% + $0.49 (or 2.99% + $0.49 on standard card button integrations), already above typical card processors.",
      "On international client payments where the client pays in USD to a UK, EU, Canadian, Australian, or Indian PayPal account—forcing currency conversion through PayPal—the combined cost of base commercial fee (~3.49%), cross-border surcharge (~1.5%), and PayPal FX conversion spread (~3%–4%) can consume 8%–9% of total invoice revenue.",
    ],
    howToUseSteps: [
      "Choose between PayPal Checkout / Invoicing US (3.49% + $0.49) and PayPal Standard Card US (2.99% + $0.49), or edit the base rate to match your merchant country.",
      "Enter the Payment or Invoice Amount you plan to bill the client.",
      "Toggle International Cross-Border Payment if your client's PayPal account sits outside your country, and toggle FX Currency Conversion if PayPal converts currencies automatically.",
      "Compare Net Payout and Reverse Invoice Amount before deciding whether to offer ACH/Wise transfer alongside PayPal.",
    ],
    pitfallsAndTips: [
      "Never ask business clients to send commercial payments via PayPal Friends & Family—this violates PayPal Terms of Service and risks account freezes.",
      "Avoid converting USD into INR, GBP, or EUR inside PayPal if you can maintain a local multi-currency bank rail with lower FX spreads.",
      "Keep small retainers bundled into single monthly invoices rather than tiny weekly payouts so the $0.49 fixed fee shrinks proportionally.",
      "Always state clearly in your freelance contract or invoice footer if PayPal fees apply only to card/PayPal methods while bank transfer stays fee-free.",
    ],
    extraFaqs: [
      {
        question: "Why are PayPal fees higher than Stripe for cross-border payments?",
        answer:
          "PayPal's standard commercial invoicing tier (3.49% + $0.49 US) plus ~1.5% cross-border fee and 3%–4% FX spread exceeds Stripe's domestic card rate and mid-market transfer specialists.",
      },
      {
        question: "Can I lower PayPal merchant fees as volume grows?",
        answer:
          "Eligible high-volume accounts or qualifying micropayments merchants can apply for PayPal merchant rate reviews or specialized pricing schedules.",
      },
    ],
  },
  "wise-transfer-calculator": {
    deepDive: [
      "Traditional international bank wires often hide their steepest expense inside an artificial 3%–5% exchange rate markup rather than on the explicit fee line item. Wise separates both components cleanly: it converts funds at the real mid-market exchange rate (0% hidden spread) while displaying a transparent variable percentage fee (typically ~0.33%–1.5% depending on currency corridor and funding rail) plus a small fixed fee.",
      "Because this calculator deliberately avoids silent automatic FX guesses, you enter the exact live mid-market rate from your Wise quote screen alongside the quoted Wise fee and your local bank's markup rate. That keeps transfer fee economics completely transparent and comparable across corridors like USD to INR, USD to GBP, or EUR to AUD.",
    ],
    howToUseSteps: [
      "Select your Source Currency from the calculator header and pick your Recipient Currency (e.g., INR, GBP, EUR, CAD, AUD).",
      "Enter Amount Sent and paste your exact quoted Mid-Market FX Rate (for instance, 84.50 for USD→INR).",
      "Input Wise's quoted Variable Fee (%) and Fixed Corridor Fee for your chosen funding rail (ACH direct debit is usually cheapest; card is costlier).",
      "Enter your Comparison Bank FX Spread (%) (commonly 3.0%–4.5% at major retail banks) to inspect exact recipient savings.",
    ],
    pitfallsAndTips: [
      "Funding Wise transfers via domestic ACH bank debit rather than credit or debit card trims Wise's variable percentage fee considerably.",
      "Always check whether receiving USD directly into a Wise Multi-Currency Account (before converting when rates are favorable) avoids client wire charges.",
      "For Indian freelancers receiving export-of-services income, ensure the transfer purpose code supports automated e-FIRC / FIRA documentation for GST zero-rating compliance.",
      "Check both small test transfers and large quarterly transfers—percentage fees stay low while fixed charges drop fast at $2,000+ sizes.",
    ],
    extraFaqs: [
      {
        question: "How do I know Wise isn't adding a spread to the exchange rate?",
        answer:
          "Compare Wise's guaranteed rate directly against Google Finance or Reuters mid-market spot rates at that same minute—Wise uses the mid-market rate and puts its entire fee in the upfront fee line.",
      },
      {
        question: "Is Wise cheaper than Payoneer for international client payments?",
        answer:
          "Wise typically charges ~0.4%–0.8% total on major corridors at mid-market rates, whereas Payoneer local bank currency withdrawals often carry up to ~2% conversion markup.",
      },
    ],
  },
  "payoneer-fee-calculator": {
    deepDive: [
      "Millions of freelancers on Upwork, Fiverr, Amazon, and direct overseas retainers use Payoneer as a virtual multi-currency receiving account. Understanding Payoneer net income requires modeling two separate checkpoints: whether any receiving fee applies when funds hit your Payoneer balance (0% for many marketplace partner payouts vs 1%–3% on direct card/ACH client requests), followed by withdrawal charges when moving funds to your local bank.",
      "When withdrawing USD or EUR into a different local currency like INR, PHP, or GBP, Payoneer typically applies up to a ~2% currency conversion fee above the mid-market rate on top of any fixed local withdrawal fee. Factoring that 2% spread upfront shows true effective deposit rates on $500–$5,000 payouts.",
    ],
    howToUseSteps: [
      "Enter the Gross Client or Marketplace Payout hitting your Payoneer account.",
      "Leave Receiving Fee (%) at 0% for marketplace mass payouts or enter 1%–3% if invoicing clients directly via Payoneer payment links.",
      "Input your Fixed Withdrawal Fee (commonly $1.50 or local equivalent) and Withdrawal FX Markup (%) (typically up to 2%).",
      "Select your Destination Bank Currency and enter the current reference Mid-Market Rate (enter 1 if withdrawing same currency) to preview your final deposit.",
    ],
    pitfallsAndTips: [
      "Check annual account minimum-activity rules inside Payoneer so dormant accounts under $2,000/year don't trigger Payoneer's $29.95 annual inactivity fee.",
      "Compare direct ACH/Wise receiving details with Payoneer card-request links on $2,000+ client retainers to avoid stacked 3% receiving + 2% FX losses.",
      "Wait until small marketplace earnings accumulate rather than withdrawing tiny $50 batches repeatedly against fixed fees.",
      "Download official withdrawal advice PDFs monthly for clean bookkeeping and foreign remittance tax filings.",
    ],
    extraFaqs: [
      {
        question: "Why did my bank deposit look slightly smaller than Google's USD/INR rate?",
        answer:
          "Because Payoneer applies up to a 2% conversion markup to the mid-market rate during cross-currency withdrawals to a local bank account.",
      },
      {
        question: "Does Payoneer charge fees for Payoneer-to-Payoneer transfers?",
        answer:
          "Sending or receiving payments directly between active Payoneer accounts is generally free ($0), though local bank withdrawal charges still apply afterward.",
      },
    ],
  },
  "upwork-fee-calculator": {
    deepDive: [
      "Upwork moved away from its older sliding 20%/10%/5% commission tiers to a variable 0%–15% Freelancer Service Fee determined per contract based on marketplace supply and demand (commonly 10% across many long-term contracts, and clearly displayed on the proposal or offer screen prior to acceptance). In addition to the contract percentage, winning work consumes paid Connects ($0.15 each) and local withdrawals can incur $0.99–$2.00 bank/Payoneer transfer charges.",
      "Bidding fixed-price milestones without grossing up for Upwork's percentage often squeezes effective hourly rates below minimum targets. Checking the Reverse Bid Amount before submitting proposals lets you quote gross contract prices that still deliver your intended take-home pay.",
    ],
    howToUseSteps: [
      "Enter your planned Gross Contract or Milestone Amount.",
      "Input the exact Upwork Service Fee (%) displayed on your proposal or offer acceptance card (defaults to 10%).",
      "Enter the number of Connects Spent on the proposal (e.g., 16 Connects @ $0.15 = $2.40) and your preferred Withdrawal Transfer Fee.",
      "Inspect Net Earnings, effective keep rate, and the Reverse Bid Target needed to net your target dollar goal.",
    ],
    pitfallsAndTips: [
      "Remember that boosted proposals can spend 30–80+ Connects ($4.50–$12+); track Connects across lost proposals as customer acquisition cost, not only on the won contract.",
      "Use Direct-to-Local-Bank (where low fixed fees apply) or Wise/multi-currency USD rails instead of costly wire withdrawals.",
      "Raise hourly or milestone rates gradually once a job post displays a higher 15% variable fee so your net hourly income stays consistent.",
      "Separate software/subcontractor expenses inside milestone notes before quoting fixed-price scopes on Upwork.",
    ],
    extraFaqs: [
      {
        question: "Does Upwork's 0%–15% service fee change after a client hires me?",
        answer:
          "No. Once you submit a proposal or accept an offer, that contract's specific Upwork Freelancer Service Fee percentage stays locked for the lifetime of that contract.",
      },
      {
        question: "Do Direct Contracts with outside clients pay the full Upwork marketplace fee?",
        answer:
          "Upwork Direct Contracts for bringing off-platform clients use lower contract processing pricing (~5%) compared to marketplace job proposals.",
      },
    ],
  },
  "fiverr-fee-calculator": {
    deepDive: [
      "Fiverr operates one of the simplest yet highest flat marketplace commissions in freelancing: 20% deducted uniformly from every base gig package, gig extra, custom offer, milestone, and client tip. While Fiverr delivers ready-to-buy buyer traffic without outbound cold pitching, leaving out that 20% deduction when pricing quick tasks creates painful under-earning.",
      "Sellers utilizing Fiverr Promoted Gigs (pay-per-click internal ads) must also divide monthly ad spend by attributed orders and deduct that CPA per won project. Running both Promoted Gigs CPA and any PayPal/Payoneer withdrawal costs through this calculator establishes true gig profit margins.",
    ],
    howToUseSteps: [
      "Enter your Gig Order + Extras Price and any estimated Client Tip Amount.",
      "Keep Fiverr Seller Commission at the standard 20% rate (verified directly in Fiverr Terms of Service).",
      "Add average Promoted Gigs Ad Spend per won order and any currency/bank Payout Withdrawal Fee.",
      "Review Net Fiverr Payout and Reverse Gig Pricing to find the exact package price needed to clear your net income target.",
    ],
    pitfallsAndTips: [
      "Stop pricing starter Basic tiers at $5 or $10—after Fiverr's 20% cut and support messaging overhead, net earnings collapse below sustainable hourly rates.",
      "Check Promoted Gigs return on ad spend monthly; a $35 ad cost on a $100 gig wipes out 55% of gross revenue once combined with Fiverr's 20% fee.",
      "Remember Fiverr takes 20% on buyer tips as well, so never promise zero-fee bonuses via tips.",
      "Use higher-margin Standard and Premium packages ($150–$600+) with clear revision caps to earn strong effective hourly returns.",
    ],
    extraFaqs: [
      {
        question: "Does Fiverr ever charge less than 20% commission?",
        answer:
          "Standard Fiverr seller accounts pay 20% on all marketplace orders, gig extras, and tips; custom enterprise arrangements or external programs operate under separate terms.",
      },
      {
        question: "What does it cost to net $500 on Fiverr?",
        answer:
          "To walk away with $500.00 before withdrawal fees under Fiverr's 20% cut, you must charge $625.00 ($500 / 0.80).",
      },
    ],
  },
  "freelance-hourly-rate-calculator": {
    deepDive: [
      "Converting a full-time $80,000 corporate salary directly into a freelance hourly rate by dividing by 2,080 annual hours ($38.46/hr) is the fastest path to burnout and cash shortages. Employees enjoy paid sick days, employer payroll tax matches, health insurance, company laptops, and 100% compensated internal meetings—whereas freelancers pay overhead, self-employment taxes, and spend roughly 30%–40% of every week on unpaid sales, proposals, invoicing, and admin.",
      "Working backward from desired after-tax annual take-home pay, adding real annual software/insurance overhead, grossing up for effective income and self-employment tax rates, and dividing strictly across realistic *billable* hours (commonly 20–28 hours/week across 46–48 working weeks) reveals the true sustainable hourly and day rate your business requires.",
    ],
    howToUseSteps: [
      "Enter your Target Annual Take-Home Income (net cash you want personally after taxes and business expenses).",
      "Add Annual Software, Gear, Marketing & Insurance Overhead plus your Estimated Effective Tax Rate (%).",
      "Set realistic Billable Client Hours / Week (25 hours leaves 15 hours for admin, client calls, and sales in a 40-hour week) and Working Weeks / Year (48 allows 4 weeks off).",
      "Note your Minimum Hourly Rate and 8-Hour Day Rate, then add a 15%–25% buffer when quoting fixed-price projects.",
    ],
    pitfallsAndTips: [
      "Never assume 40 billable hours every single week for 52 weeks—gaps between contracts, client delays, and holidays quickly reduce actual utilization.",
      "Remember that marketplace fees (Upwork 10%, Fiverr 20%, Stripe 2.9%) sit outside this base calculation—gross up marketplace bids on top of your hourly rate.",
      "Track actual hours spent on proposals and client Slack messages for 30 days to calibrate your true billable utilization rate.",
      "Transitioning recurring hourly clients onto monthly value retainers stabilizes cash flow and eliminates hourly billing ceilings.",
    ],
    extraFaqs: [
      {
        question: "How do I turn my freelance hourly rate into a day rate?",
        answer:
          "Multiply your minimum hourly rate by 8 hours (or 7–8 focused hours for a standard studio day), often adding a small rush premium for single-day ad-hoc bookings.",
      },
      {
        question: "What overhead items should solo consultants include?",
        answer:
          "Include laptop/hardware replacement reserve, SaaS tools (Figma, Adobe, accounting, AI APIs), workspace costs, health/liability insurance, and accountant fees.",
      },
    ],
  },
  "reverse-payment-fee-calculator": {
    deepDive: [
      "Whenever freelancers, coaches, or agencies ask clients to cover card processing fees so $1,000 lands cleanly in the bank, common quick math fails. Simply adding 2.9% + $0.30 onto $1,000 creates a $1,029.30 invoice—yet Stripe or Square applies its 2.9% percentage fee across that larger $1,029.30 charge, deducting $30.15 and leaving only $999.15.",
      "Solving the exact gross-up equation—(Desired Net + Fixed Fee) divided by (1 - Total Percentage Rate)—accounts for the fee charged on top of the fee itself. Whether clearing $1,000 on domestic Stripe, handling international PayPal cross-border percentages, or calculating gross milestone bids on platforms, one exact formula guarantees zero shortfall.",
    ],
    howToUseSteps: [
      "Enter your exact Desired Net Payout that must settle into your account after processing deductions.",
      "Input your Processor Percentage Fee (%) (e.g., 2.9% for Stripe US or 3.49% for PayPal US) and Fixed Per-Transaction Fee ($0.30 or $0.49).",
      "Add any Extra Platform / International Fee (%) (for example 1.5% international card surcharge or 10% platform commission).",
      "Check both Gross Charge Required and the automated Forward Verification line showing exact net parity.",
    ],
    pitfallsAndTips: [
      "Check local consumer and card-network regulations before adding an explicit 'Credit Card Surcharge' line item—in many jurisdictions building processing overhead into base pricing is cleaner and always compliant.",
      "Never stack fixed fees incorrectly on low-ticket $10–$20 sales where $0.30–$0.49 fixed charges drive effective gross-up rates above 6%–8%.",
      "Always pair reverse gross-up math with clear ACH / bank transfer options on $3,000+ client invoices so enterprise buyers can avoid paying 3%+ surcharges.",
      "Use exact decimal values rather than rounding percentage rates early when preparing large milestone contracts.",
    ],
    extraFaqs: [
      {
        question: "Does this reverse formula work for PayPal and Upwork too?",
        answer:
          "Yes. Any payment rail combining a percentage rate and fixed per-charge fee obeys the exact formula (Net + Fixed) / (1 - Rate%).",
      },
      {
        question: "Can I use this for multi-step taxes or marketplace commissions?",
        answer:
          "For additive percentage deductions on the same gross amount (like 2.9% card + 1.5% international = 4.4%), enter the extra percentage into Extra Platform / International Fee.",
      },
    ],
  },
  "international-transfer-calculator": {
    deepDive: [
      "Comparing cross-border remittance providers on advertised transfer fees alone routinely leads businesses into picking the costlier option. Many traditional retail banks market '$0 incoming wire' or low $15 wire transfers while embedding a silent 3%–4.5% spread inside their exchange rate—costing $150–$225 on a single $5,000 international payout.",
      "This side-by-side comparison puts both providers onto a single transparent reference mid-market FX rate so every hidden markup basis point converts directly into recipient currency units. Over 12 monthly invoices, eliminating a 3.3% hidden exchange rate spread often saves thousands of dollars in pure profit.",
    ],
    howToUseSteps: [
      "Enter your Transfer Amount in your source currency and choose the Recipient Currency (such as INR, GBP, EUR, CAD, or AUD).",
      "Paste the current Mid-Market Spot Rate (for example from Wise, XE, or Reuters) into Reference Mid-Market Rate.",
      "Enter Provider A's Fixed Fee and FX Spread + Fee (%)—such as a specialist FX platform or Wise business quote.",
      "Enter Provider B's Fixed Wire Fee and FX Spread (%)—usually calculated by comparing your bank's quoted rate vs mid-market—to see exact net savings.",
    ],
    pitfallsAndTips: [
      "Intermediary SWIFT correspondent banks occasionally deduct an unannounced $15–$35 lifting fee mid-transit on traditional wires; ask clients to select 'OUR' fee instructions or prefer local clearing rails.",
      "Never assume 'zero transfer fee' means zero cost—always divide (Mid-Market Rate - Quoted Rate) by Mid-Market Rate to reveal the real FX fee percentage.",
      "Consolidate bi-weekly $500 wires into monthly $1,000 transfers whenever fixed $20–$35 bank wire charges apply.",
      "Verify whether your client's accounting team can pay via local domestic ACH to a multi-currency receiving account instead of SWIFT wires.",
    ],
    extraFaqs: [
      {
        question: "Why does a 3% FX markup matter more than a $25 wire fee?",
        answer:
          "Fixed fees stay constant regardless of transfer size, whereas a 3% spread scales linearly—costing $30 on $1,000, $150 on $5,000, and $300 on $10,000.",
      },
      {
        question: "Can I compare Payoneer vs Wise in this tool?",
        answer:
          "Yes—enter Wise's quoted fee and 0% FX markup as Provider A and Payoneer's fixed fee plus ~2% FX markup as Provider B.",
      },
    ],
  },
  "freelance-tax-buffer-calculator": {
    deepDive: [
      "Receiving $6,500 directly from clients or YouTube AdSense feels wonderful until annual or quarterly tax filings come due without an employer withholding taxes on every paycheck. Freelancers, creators, and sole proprietors who spend gross cash deposits regularly fall behind on quarterly estimated payments or face painful tax-season cash crunches.",
      "Calculating a disciplined monthly tax reserve off net taxable profit—subtracting legitimate business software, gear, ad spend, and contractor deductions from gross receipts before applying estimated income tax, self-employment contributions, and a 2%–5% safety cushion—gives you an immediate, spendable personal salary number each month.",
    ],
    howToUseSteps: [
      "Enter your Monthly Gross Freelance Revenue from all clients, marketplaces, and creator platforms combined.",
      "Subtract your Monthly Business Expenses (software subscriptions, hosting, sub-contractors, ads, equipment) to isolate taxable profit.",
      "Set Estimated Income Tax Rate (%) and Self-Employment / Social Contribution (%) appropriate to your filing country and bracket, plus a small Contingency Buffer (%).",
      "Transfer the Monthly Tax Set-Aside into a separate high-yield tax savings sub-account and pay yourself strictly Safe Take-Home Pay.",
    ],
    pitfallsAndTips: [
      "Remember this tool provides arithmetic cash-budgeting estimates only—it does not replace a licensed CPA or local statutory tax filing calculator.",
      "Keep all tax reserves strictly inside a separate dedicated bank account so you never accidentally spend tax money during slow client months.",
      "Verify whether your jurisdiction requires quarterly advance tax installments (such as US IRS Form 1040-ES or India Advance Tax schedules) to avoid underpayment penalties.",
      "If business income jumps sharply mid-year into a higher marginal bracket, increase your monthly reserve percentage immediately rather than waiting until year-end.",
    ],
    extraFaqs: [
      {
        question: "Why add a 2%–5% contingency buffer on top of estimated tax?",
        answer:
          "Unexpected disallowances on mixed personal/business expenses, state/local surcharges, or mid-year income spikes can leave unbuffered estimates slightly short at filing time.",
      },
      {
        question: "Do creators earning AdSense or sponsorship money also need a tax buffer?",
        answer:
          "Yes. Platform payouts (YouTube AdSense, TikTok, Gumroad, Stripe) normally arrive gross without income taxes withheld, requiring the same disciplined tax reserve.",
      },
    ],
  },
};
