import type { CalculatorGuide } from "@/lib/types";

export const ECOMMERCE_GUIDES: Record<string, CalculatorGuide> = {
  "etsy-fee-calculator": {
    deepDive: [
      "Selling handmade, vintage, or digital items on Etsy involves several stacked micro-deductions that compound quickly if you price from raw material cost alone. In addition to the $0.20 listing fee charged per four-month listing cycle or multi-quantity auto-renewal, Etsy assesses its 6.5% transaction fee and Etsy Payments processing fee across the buyer's full payment subtotal—meaning shipping charges and gift wrap fees are taxed by Etsy percentages just like the item price.",
      "Margin swings become dramatic once Offsite Ads enter the picture. Shops under $10,000 in trailing 12-month sales pay 15% on ad-attributed orders (with the option to opt out), whereas shops crossing $10,000 are automatically enrolled at a mandatory 12% fee for attributed orders. Modeling both scenarios prevents setting retail prices that turn negative whenever an external Google or social ad brings the buyer.",
    ],
    howToUseSteps: [
      "Select a regional preset such as US Standard, US + 15% Offsite Ads, or UK Etsy Payments to load default payment processing rates.",
      "Enter your Item Sale Price, any Shipping Charged to Buyer separately, your Product COGS, and your actual label plus mailer postage cost.",
      "Toggle Offsite Ads Attribution between None (0%), >$10k Shop (12%), and Standard (15%) to inspect worst-case profit resilience.",
      "Check the Reverse Break-Even Price output to confirm your minimum safe listing price before discounting or running shop sales.",
    ],
    pitfallsAndTips: [
      "Never price shipping below postage while offering free shipping blindly—rolling postage into the item price still attracts 6.5% + processing fees on that margin.",
      "Non-US sellers selling in USD to a GBP or EUR bank account should account for Etsy's 2.5% currency conversion fee unless shop and deposit currencies match.",
      "Digital downloads avoid shipping labels and packaging expenses, raising net margins substantially even after listing renewals.",
      "Batch similar variations into one multi-SKU listing instead of ten separate listings to reduce recurring $0.20 renewal drag.",
    ],
    extraFaqs: [
      {
        question: "Does Etsy refund the $0.20 listing fee if an item does not sell?",
        answer:
          "No. Listing fees ($0.20 USD or local equivalent) cover publishing an active listing for four months or renewing after a sale, and they are non-refundable even if the order cancels or expires.",
      },
      {
        question: "Should European Etsy sellers adjust the Transaction Fee field?",
        answer:
          "Yes. Sellers in countries with Etsy Regulatory Operating Fees (such as the UK, France, Spain, or Italy) can add that small percentage directly into the Transaction Fee field for precise local net margins.",
      },
    ],
  },
  "ebay-fee-calculator": {
    deepDive: [
      "eBay's Final Value Fee formula catches many new and casual sellers off guard because eBay applies its category percentage to the entire buyer checkout total—item price plus buyer-paid shipping plus marketplace-collected sales tax. Even though eBay collects and remits buyer sales tax directly to state or regional authorities, that tax figure inflates your gross fee base and reduces net proceeds on every order.",
      "Optional marketing spend through eBay Promoted Listings Standard stacks cleanly on top of the Final Value Fee using the exact same buyer total as its calculation base. Evaluating your margin with Promoted Listings enabled versus disabled helps determine whether aggressive ad percentages actually leave enough net profit after carrier shipping labels and product sourcing costs.",
    ],
    howToUseSteps: [
      "Choose between Most Categories (13.6% + $0.40) and With 5% Promoted Listings, or edit Final Value Fee (%) to match your exact eBay Store category rate.",
      "Enter Item Sale Price, Shipping Paid by Buyer, and estimated Buyer Sales Tax Collected (usually 0%–10% of the order subtotal depending on destination).",
      "Add your actual Product COGS and discounted carrier Shipping Label Cost (such as USPS Ground Advantage or Pirate Ship rates).",
      "Review both total eBay Fees and Net Profit Margin to decide how much room exists for Best Offer negotiations.",
    ],
    pitfallsAndTips: [
      "Forgetting to include buyer sales tax in the fee base can understate true eBay deductions by $0.70–$3.00+ per mid-ticket order.",
      "Heavy items sold with free shipping eat twice into margin: actual carrier dimensional weight jumps and eBay takes ~13.6% of the baked-in shipping allowance.",
      "eBay orders of $10 or less carry a $0.30 fixed per-order charge instead of $0.40; update the fixed fee input when modeling low-ticket collectibles.",
      "Opening an eBay Starter or Basic Store lowers Final Value Fee percentages in electronics, apparel, and collectibles once monthly volume crosses store fees.",
    ],
    extraFaqs: [
      {
        question: "Do eBay Store subscriptions eliminate the Final Value Fee?",
        answer:
          "No. An eBay Store reduces the Final Value Fee percentage by roughly 0.9%–5% depending on category and adds free monthly zero-insertion listings, while still charging FVF on every sale.",
      },
      {
        question: "Are Promoted Listings Standard fees charged on every sale?",
        answer:
          "Standard Promoted Listings only charge the ad percentage when a buyer clicks your promoted placement and purchases within eBay's 30-day attribution window.",
      },
    ],
  },
  "amazon-fba-calculator": {
    deepDive: [
      "Fulfillment by Amazon (FBA) simplifies customer trust and Prime delivery speed, yet unit economics require tracking five distinct cost buckets at once: Amazon's category referral fee (with a $0.30 minimum per-unit floor), FBA pick-and-pack fulfillment fee determined by size tier and shipping weight, monthly cubic-foot inventory storage, inbound freight from supplier to Amazon warehouses, and Sponsored Products PPC advertising.",
      "Because referral percentages apply to gross listing price while fulfillment fees stay fixed per unit regardless of price drops, lowering your listing price by $3 during a coupon push shrinks net dollar profit almost dollar for dollar. Modeling unit ROI alongside profit margin clarifies whether your capital turns fast enough to beat alternative SKUs.",
    ],
    howToUseSteps: [
      "Enter your planned Amazon Listing Price and category Referral Fee (%)—15% applies to most standard consumer categories, with 8% for select electronics.",
      "Pull the exact FBA Pick & Pack Fee and Monthly Storage Fee from Amazon's Revenue Calculator based on your packaged dimensions and weight.",
      "Add Inbound Freight per unit (sea/air shipping divided by batch size) and realistic Sponsored Products PPC Ad Cost per order.",
      "Compare Net Profit per Unit and Cost ROI to ensure your product clears at least a 25%–30% margin before launching ads.",
    ],
    pitfallsAndTips: [
      "Small packaging adjustments (shaving 0.3 inches off thickness) can drop an item from Large Standard into Small Standard tier and save $0.50–$1.20 per shipment.",
      "Avoid launching with 0% ACOS assumptions—initial ranking campaigns frequently spend 15%–35% of retail price per attributed conversion.",
      "Q4 (October–December) FBA storage fees roughly triple compared to off-peak months; model higher monthly storage per unit for seasonal inventory.",
      "Remember to divide fixed $39.99/month Professional Seller fees and return defect allowances by monthly units sold when forecasting net store profit.",
    ],
    extraFaqs: [
      {
        question: "What is a healthy profit margin for Amazon FBA private label?",
        answer:
          "Many experienced FBA sellers target 25%–35% net margin before brand-building overhead, or 100%+ landed-cost ROI, so storage spikes, returns, and PPC volatility stay manageable.",
      },
      {
        question: "How do customer returns impact Amazon FBA profit?",
        answer:
          "On non-apparel items, Amazon deducts a refund administration fee (typically 20% of the referral fee, up to $5) while keeping the original FBA outbound fulfillment fee.",
      },
    ],
  },
  "shopify-fee-calculator": {
    deepDive: [
      "Running your own direct-to-consumer Shopify store replaces marketplace referral commissions (6.5%–15%+) with predictable monthly SaaS subscriptions and lower card processing fees—shifting your main profit challenge from platform commissions to customer acquisition cost (paid ads) and monthly app stacks.",
      "Choosing the right Shopify plan comes down to pure break-even arithmetic. Upgrading from Basic ($39/mo, 2.9% + $0.30) to Grow ($105/mo, 2.7% + $0.30) adds $66/mo in fixed software cost while trimming 0.2% off Shopify Payments card fees. If you use a third-party gateway instead of Shopify Payments, those higher-tier plans also shrink Shopify's extra gateway penalty from 2.0% down to 1.0% or 0.6%.",
    ],
    howToUseSteps: [
      "Pick a plan preset (Basic, Grow, or Advanced) to load Shopify's US monthly subscription price, card processing rate, and third-party penalty.",
      "Enter your Average Order Value (AOV) and realistic Monthly Orders to project gross store revenue.",
      "Toggle Using Shopify Payments on or off depending on whether your checkout relies on external gateways without Shopify Payments.",
      "Add Product COGS, Net Shipping Subsidy per order, and Monthly Ad & App Spend to reveal net store profit and monthly break-even order volume.",
    ],
    pitfallsAndTips: [
      "Do not forget recurring paid Shopify apps (reviews, email SMS, upsells, subscriptions)—add their monthly total directly into Monthly Ad & App Spend.",
      "Increasing Average Order Value via bundles or tiered free-shipping thresholds drops fixed $0.30 processing and per-label shipping drag as a share of revenue.",
      "When evaluating Grow vs Basic purely on Shopify Payments savings, wait until monthly gross volume passes roughly $33,000 before upgrading for fee savings alone.",
      "Switching to annual Shopify billing reduces fixed monthly plan costs by roughly 25% once product-market fit is validated.",
    ],
    extraFaqs: [
      {
        question: "Does Shopify charge its card fee on shipping and tax collected?",
        answer:
          "Yes. Credit card processors, including Shopify Payments, apply their percentage rate across the total authorized order amount paid by the buyer.",
      },
      {
        question: "How much buffer should DTC stores leave after ad spend?",
        answer:
          "Strong direct-to-consumer brands aim for at least 55%–65% gross margin after COGS, shipping, and processing so paid acquisition at 2.5×–3.5× ROAS stays profitable.",
      },
    ],
  },
  "tiktok-shop-fee-calculator": {
    deepDive: [
      "TikTok Shop pairs social discovery directly with native checkout, charging a relatively low standard category referral commission (around 6% in US standard categories) while encouraging brands to fund viral reach through Creator Affiliate commissions (typically 10%–25%) and paid Spark Ads. When creators generate organic GMV, affiliate fees replace upfront marketing retainers with performance-only cost of sale.",
      "Because affiliate rates, platform coupons, and buyer shipping incentives overlap during flash promos, calculating net profit at the single-unit level is vital before setting a high affiliate percentage inside Seller Center. One 20% creator commission paired with free shipping and a 6% referral fee already consumes roughly 35%–45% of revenue before product cost.",
    ],
    howToUseSteps: [
      "Enter Product Sale Price and Buyer Shipping Charged (keep at $0 if testing Free Shipping threshold offers).",
      "Set TikTok Referral Fee (%) to your published Seller Center category percentage (6% default for most US categories).",
      "Input your Creator Affiliate Commission (%) offered in Open or Target Collaboration plans plus any TikTok Ads Cost per Order.",
      "Add Fulfillment & Shipping Cost and landed COGS to review unit margin and minimum profitable break-even retail price.",
    ],
    pitfallsAndTips: [
      "Offering 25%–30% affiliate commissions on low-margin items under $20 rarely leaves profit once shipping exceeds $4.50.",
      "Bundle two or three complementary items into a higher-ticket SKU ($35–$55) so postage consumes a much smaller fraction of checkout value.",
      "Keep 3%–5% reserve off-sheet for sample units shipped free to TikTok creators who post reviews.",
      "Verify whether TikTok Shop co-funds seasonal platform vouchers in Seller Center before counting discounts against your own net price.",
    ],
    extraFaqs: [
      {
        question: "Does TikTok Shop deduct referral fees on shipping?",
        answer:
          "In US Seller Center settlements, platform referral fees generally assess against buyer payment (item price plus buyer-paid shipping minus platform-funded subsidies), whereas creator affiliate commissions apply to the item net sale value.",
      },
      {
        question: "Is Fulfilled by TikTok (FBT) cheaper than self-shipping?",
        answer:
          "For fast-moving light parcels, FBT can lower pick-and-postage costs compared to residential retail rates; replace Fulfillment & Shipping Cost with your FBT quote to compare side by side.",
      },
    ],
  },
  "walmart-marketplace-calculator": {
    deepDive: [
      "Walmart Marketplace stands apart from competing US channels by charging $0 monthly account subscription fees, letting third-party brands list approved catalogs strictly on a pay-when-sold commission schedule. Referral percentages vary by category—ranging from 6%–8% on select consumer electronics and personal computers up to 15% across home goods, apparel, accessories, and beauty.",
      "Sellers utilizing Walmart Fulfillment Services (WFS) enjoy two-day delivery badges alongside streamlined returns handling, while incurring predictable unit pick-and-pack fees tied to item shipping weight. Pairing WFS charges with landed COGS and inbound carton freight shows whether Walmart retail price parity matches or beats Amazon FBA unit margins.",
    ],
    howToUseSteps: [
      "Input your Walmart listing Sale Price and Buyer Shipping Charged (keep $0 if offering free two-day shipping above Walmart's cart minimum).",
      "Adjust Category Referral Fee (%) to match Walmart Seller Center's published category table (8%–15% covers most physical goods).",
      "Enter your WFS Fulfillment Fee from Walmart's weight-based rate schedule—or leave at $0 if self-fulfilling and enter postage in Self-Ship Cost.",
      "Add Product COGS and Inbound Freight per unit to inspect net unit margin and break-even selling price.",
    ],
    pitfallsAndTips: [
      "Walmart enforces strict automated price-parity rules; do not list higher on Walmart than your own Shopify site or Amazon without matching coupons.",
      "Verify tiered referral categories (such as jewelry or patio items) where percentages drop above certain price thresholds.",
      "Include carton inbound freight to WFS fulfillment centers rather than treating factory-gate COGS as total landed cost.",
      "Factor in apparel or heavy-item return rates if selling size-dependent merchandise with free buyer return policies.",
    ],
    extraFaqs: [
      {
        question: "What does WFS charge compared to Amazon FBA?",
        answer:
          "Walmart Fulfillment Services typically prices competitively against FBA on standard small and mid-weight items without seasonal Q4 peak fulfillment spikes in many weight brackets.",
      },
      {
        question: "Can international sellers sell on Walmart Marketplace?",
        answer:
          "Yes, Walmart Marketplace welcomes vetted international sellers, though cross-border sellers must meet US return-address and delivery-speed compliance standards.",
      },
    ],
  },
  "depop-fee-calculator": {
    deepDive: [
      "Depop significantly improved seller take-home pay by removing its traditional 10% selling fee for domestic listings across the US, UK, and Australia, shifting marketplace economics toward Depop Payments card processing fees and optional Boosted Listing marketing fees. Note that Depop Payments calculates processing across the full transaction value paid at checkout—meaning item price, buyer-paid shipping, and buyer sales tax or VAT all factor into the card fee.",
      "Resellers testing Depop Boosted Listings (which add roughly 12% when a buyer clicks a boosted placement before buying) need to see how quickly 12% erodes thrift or vintage profit margins. Keeping Boosted Listings reserved for higher-margin pieces over $35 preserves healthy cash profit per parcel.",
    ],
    howToUseSteps: [
      "Choose your seller region preset—US (0% + 3.3% + $0.45), UK (0% + 2.9% + £0.30), Australia (0% + 2.6% + A$0.30), or International/Legacy (10%).",
      "Enter Item Sale Price, Shipping Charged to Buyer, and estimated Buyer Sales Tax / VAT.",
      "Toggle Sold via Boosted Listing if checking boosted campaign profitability, then enter Original Item Cost and Actual Shipping Cost.",
      "Inspect Net Payout vs Net Profit to confirm whether an incoming buyer bundle offer still meets your margin target.",
    ],
    pitfallsAndTips: [
      "Sourcing vintage clothing at $12–$15 and selling for $24 via Boosted Listings often leaves under $5 after processing and shipping.",
      "Verify Depop shipping label weight tiers carefully—underpaying postage can trigger carrier adjustments deducted later from your payout.",
      "Non-waived international markets still assess the 10% Depop selling fee alongside card processing; select the International preset if applicable.",
      "When buyers bundle multiple items, combined shipping spreads the fixed processing charge ($0.45 / £0.30) across higher revenue.",
    ],
    extraFaqs: [
      {
        question: "Do US and UK Depop sellers pay zero fees entirely?",
        answer:
          "No. While Depop removed the 10% marketplace selling commission for domestic listings in the US, UK, and Australia, Depop Payments payment processing fees still apply to every order.",
      },
      {
        question: "When is the Boosted Listing fee waived on a boosted item?",
        answer:
          "If a buyer finds your listing organically via profile browsing or non-boosted search and never clicks a boosted placement before checkout, the boosted attribution fee does not apply.",
      },
    ],
  },
  "poshmark-fee-calculator": {
    deepDive: [
      "Poshmark eliminates complex percentage tables with a straightforward binary threshold in the United States: listings sold under $15 incur a flat $2.95 commission, while sales of $15 and up incur a flat 20% commission. Buyers pay Poshmark's standard Priority Mail shipping label separately, making payout calculations simple unless the seller initiates an Offer to Likers or Closet Clear Out shipping discount.",
      "Understanding the exact $14.75 mathematical boundary helps Poshmark resellers avoid unprofitable counteroffers. Dropping a $15 listing to $14 changes the fee from $3.00 to $2.95, whereas discounting a $18 listing with a $4.99 shipping discount leaves barely $9.41 before inventory sourcing cost.",
    ],
    howToUseSteps: [
      "Enter your Accepted Listing Price in USD (or CAD if modeling Canadian closet margins with local threshold awareness).",
      "Add any Shipping Discount Offered by Seller (such as $2.00 reduced shipping or $4.99 Offer to Likers discount).",
      "Input your sourced Item Cost (COGS) and minor Packaging & Supplies expense (thank-you cards, poly mailers, tape).",
      "Review Poshmark Payout, effective commission percentage, and Net Profit before accepting buyer counteroffers.",
    ],
    pitfallsAndTips: [
      "Remember that Poshmark requires at least a 10% price drop plus a shipping discount when sending Offers to Likers—test both deductions together here first.",
      "Take advantage of free USPS Priority Mail Flat Rate and Regional boxes (excluding Express) rather than buying cardboard cartons out of pocket.",
      "Combine low-ticket items under $12 into bundles so the flat $2.95 minimum fee does not consume 25%–40% of gross sales.",
      "Check final payout carefully on $15–$17 items when attaching shipping discounts—frequently a $14 price with full buyer-paid shipping nets more than a $16 offer with a shipping discount.",
    ],
    extraFaqs: [
      {
        question: "Does Poshmark charge payment processing fees separately?",
        answer:
          "No. Credit card and PayPal processing costs are included inside Poshmark's $2.95 flat fee (under $15) or 20% commission ($15+).",
      },
      {
        question: "When are Poshmark earnings released for bank deposit?",
        answer:
          "Funds become redeemable once the buyer accepts the delivered package in the app or automatically 3 days (72 hours) after carrier delivery confirmation.",
      },
    ],
  },
  "mercari-fee-calculator": {
    deepDive: [
      "Mercari US applies a flat 10% selling fee calculated over the completed item sale price plus any buyer-paid shipping amount, while eliminating separate seller payment processing percentages on current US listings. When sellers keep shipping paid by the buyer through Mercari prepaid labels, only 10% of the gross shipping-included base applies cleanly—whereas offering Free Shipping means absorbing the full carrier postage out of your net payout.",
      "Bank payout timing also affects net cash on small collectibles: standard ACH direct deposits settle without transfer charges, whereas using Instant Pay trims a flat fee from each withdrawal. Modeling both commission and postage upfront prevents losing money on lightweight low-ASP items.",
    ],
    howToUseSteps: [
      "Enter Item Sale Price and Buyer-Paid Shipping Collected (enter $0 if your listing includes Free Shipping).",
      "Keep Mercari Seller Fee (%) at the standard 10% US rate or adjust if testing special seller promotions.",
      "Enter $0 for free ACH Direct Deposit or add the Instant Pay fee if transferring earnings immediately to a debit card.",
      "Input your Item Cost (COGS) and Seller-Paid Shipping Label Cost to check final net payout and profit margin.",
    ],
    pitfallsAndTips: [
      "Mercari labels require accurate total packaged weight including box and bubble wrap—underestimated ounces trigger expensive carrier surcharges deducted from your payout.",
      "Always leave $0 Buyer-Paid Shipping and put real postage cost in Seller-Paid Shipping when offering Free Shipping so gross profit isn't overstated.",
      "Batch small payouts until $10+ accumulates to avoid unnecessary withdrawal friction or instant transfer fees.",
      "Include buyer-paid shipping when checking the 10% fee because Mercari calculates its commission across item + buyer shipping.",
    ],
    extraFaqs: [
      {
        question: "Does Mercari charge a listing fee to post items?",
        answer:
          "No. Listing products on Mercari is free, and the 10% selling fee applies only when an item sells and the transaction completes.",
      },
      {
        question: "How long does a Mercari sale take to payout?",
        answer:
          "Once delivered, buyers have 3 days to inspect and rate the item before earnings release into your Mercari balance for withdrawal.",
      },
    ],
  },
  "woocommerce-profit-calculator": {
    deepDive: [
      "Building an online store on self-hosted WooCommerce gives merchants complete ownership of customer data and 0% marketplace or platform transaction commissions—your per-order variable fee consists solely of your chosen payment gateway (WooPayments, Stripe, or PayPal). At higher monthly order volumes, eliminating SaaS transaction surcharges turns into substantial retained annual profit.",
      "However, self-hosted economics substitute fixed WordPress infrastructure expenses for SaaS plans: managed hosting, CDN security, SSL, and paid premium extensions (subscriptions, shipping calculators, analytics) renew monthly or annually. Dividing those fixed hosting and extension costs cleanly across realistic order volume prevents underestimating overhead at low launch volume.",
    ],
    howToUseSteps: [
      "Enter your store's Average Order Value and Monthly Orders to set gross store revenue.",
      "Set Payment Gateway Fee (%) and Fixed Fee / Order to match WooPayments, Stripe (typically 2.9% + $0.30 US), or PayPal checkout rates.",
      "Amortize annual domain, managed WordPress hosting, CDN, and plugin extension costs into Monthly Hosting, CDN & Paid Plugins.",
      "Input COGS, Net Shipping Cost per order, and Monthly Ad Spend to find Monthly Net Profit and monthly break-even orders.",
    ],
    pitfallsAndTips: [
      "Never leave Hosting & Plugins at $0—convert annual SaaS and plugin renewals by dividing yearly receipts by 12.",
      "Audit plugin bloat regularly; redundant extensions slow checkout speed, hurt conversion rate, and add unnecessary license bills.",
      "Offer Stripe Link or Apple Pay/Google Pay express checkout through WooPayments to lift mobile conversion rates without raising gateway percentages.",
      "Monitor payment refund disputes carefully, as WooCommerce chargeback fees ($15–$25 per dispute) erode net margin directly.",
    ],
    extraFaqs: [
      {
        question: "Is WooCommerce truly cheaper than Shopify at scale?",
        answer:
          "At moderate-to-high volume with lean hosting and few paid extensions, WooCommerce eliminates higher-tier SaaS fees and external gateway penalties, though developer maintenance time should be weighed against hosted convenience.",
      },
      {
        question: "Which currency does WooCommerce report fees in?",
        answer:
          "Your gateway settles fees in your store's domestic settlement currency; switch CreatorCalc's currency selector to GBP, EUR, CAD, AUD, or INR and enter local gateway pricing.",
      },
    ],
  },
  "printify-profit-calculator": {
    deepDive: [
      "Printify connects your e-commerce storefront (Etsy, Shopify, WooCommerce, or TikTok Shop) to dozens of global print-on-demand partners without holding inventory. Because retail margins depend heavily on the spread between Printify's production base cost + shipping and your storefront's sales fees, calculating full channel deductions upfront ensures shirts, hoodies, and mugs don't earn pennies per order.",
      "A common question for growing print-on-demand stores is exactly when Printify Premium ($39/month, or $24.99/month billed yearly) pays for itself. Premium discounts most catalog base items by up to ~20%. Checking the built-in Premium Break-Even order count reveals the exact monthly sales threshold where membership discounts outweigh subscription cost.",
    ],
    howToUseSteps: [
      "Enter Storefront Retail Price and Buyer Shipping Charged (matching how your Etsy or Shopify listing is priced).",
      "Look up Printify Catalog Base Cost and Provider Shipping Fee for your top-selling print provider and size variant.",
      "Toggle Printify Premium Plan Active on or off to compare Free plan unit margins against discounted Premium base pricing.",
      "Input your storefront's Sales Channel Fee (%) and Fixed Fee (e.g., ~9.5% + $0.45 for Etsy, or 2.9% + $0.30 for Shopify Payments) and Monthly Units Sold.",
    ],
    pitfallsAndTips: [
      "Always verify XL–3XL plus-size base price jumps inside Printify—pricing all sizes at one retail price without checking 2XL costs can erase unit margin.",
      "When selling on Etsy with Offsite Ads risk, test a higher Sales Channel Fee (21.5%–24.5%) to ensure viral ad orders still stay in the black.",
      "Do not upgrade to Printify Premium before hitting ~17–20 monthly apparel orders unless yearly billing lowers the subscription break-even.",
      "Test actual garment sample orders from your chosen print provider first to minimize return and reprint refunds.",
    ],
    extraFaqs: [
      {
        question: "Does Printify Premium discount provider shipping costs too?",
        answer:
          "No. Printify Premium provides up to 20% off catalog product base prices, while provider shipping fees remain at standard carrier rates.",
      },
      {
        question: "Should I run Printify on Etsy or Shopify first?",
        answer:
          "Many beginners validate winning designs on Etsy's built-in search demand before expanding top sellers to Shopify where per-order channel fees drop sharply.",
      },
    ],
  },
  "printful-profit-calculator": {
    deepDive: [
      "Printful owns and operates its own global fulfillment facilities, offering consistent print calibration, custom inside neck labels, pack-in branding, and embroidery alongside higher base pricing than marketplace aggregators. That predictability lowers customer complaints while requiring sharper retail pricing—especially whenever custom designs use multiple print placements.",
      "Every back print, sleeve logo, or custom inside neck label adds an incremental placement fee per garment. Including those exact placement add-ons alongside Printful's shipping fee and your storefront's card fees ensures high-craft apparel brands price with sustainable unit profit.",
    ],
    howToUseSteps: [
      "Enter your storefront Retail Price and Buyer Shipping Charged to establish gross checkout revenue per garment.",
      "Input Printful Base Product Price, any Back/Sleeve/Neck Label Extra Placement Fees, and Printful Shipping Rate.",
      "Add Growth Plan / Volume Discounts (%) and Monthly Subscription cost if enrolled in Printful Growth.",
      "Set Storefront Card Fee (%) and Monthly Units Sold to verify per-garment profit and monthly net earnings.",
    ],
    pitfallsAndTips: [
      "Multiside DTG prints or embroidery setups quickly raise unit fulfillment above $24–$32; keep retail apparel pricing aligned with boutique positioning ($38–$65+).",
      "Bundle matching hats, totes, or stickers in multi-item orders because Printful's additional-item shipping rate drops sharply compared to the first item.",
      "Remember one-time embroidery digitization charges on low-volume custom hat or hoodie tests.",
      "Compare US vs EU vs UK local Printful warehouse routing so domestic buyers avoid international shipping rates and customs.",
    ],
    extraFaqs: [
      {
        question: "Why does Printful cost more than Printify on base blanks?",
        answer:
          "Printful fulfills directly in-house with standardized quality control, branding add-ons, and unified customer support rather than brokering third-party print shops.",
      },
      {
        question: "How can I save on Printful fulfillment without a paid plan?",
        answer:
          "Sticking to single-placement front prints, avoiding costly inside labels during early testing, and qualifying for Printful's automatic monthly volume discounts keeps margins intact.",
      },
    ],
  },
  "redbubble-margin-calculator": {
    deepDive: [
      "Redbubble handles printing, customer support, and organic marketplace traffic while allowing artists to set a custom percentage markup on top of Redbubble's base manufacturing price. However, two Redbubble fee mechanics heavily reshape real artist take-home pay: Account Tier Fees (50% on Standard, 20% on Premium, 0% on Pro) and an extra 50% Excess Markup deduction applied to earnings generated above the standard 20% markup threshold.",
      "Raising your artist markup blindly from 20% to 50% looks attractive at first glance, yet consumers face much higher sticker prices while Redbubble retains both tier cuts and excess-markup deductions. Testing different markup percentages across Standard, Premium, and Pro tiers reveals the sweet spot between checkout conversion rate and dollar profit per sticker or shirt.",
    ],
    howToUseSteps: [
      "Enter Redbubble's published Base Product Price for your chosen product category (stickers, classic tees, posters, hoodies).",
      "Adjust your Artist Markup (%)—defaults to Redbubble's baseline 20% markup—and note the calculated consumer Retail Price.",
      "Select your Redbubble Account Tier: Standard (50% fee), Premium (20% fee), or Pro (0% fee).",
      "Keep Apply 50% Excess Markup Fee checked to model Redbubble's actual payout behavior whenever artist markup exceeds 20%.",
    ],
    pitfallsAndTips: [
      "Pricing stickers at 100%+ markup on a Standard account yields smaller real net boosts than expected while sharply lowering multi-sticker cart volume.",
      "Focus on qualifying for Premium or Pro tiers via original high-converting designs, consistent portfolio hygiene, and self-driven traffic.",
      "Check individual product margins rather than leaving default global 20% across everything—canvas prints and phone cases tolerate different markups than t-shirts.",
      "Monitor Redbubble monthly payout thresholds ($20 minimum in USD equivalent) so small accounts don't carry unclaimed balances across months.",
    ],
    extraFaqs: [
      {
        question: "Are Redbubble account tier fees charged on the entire retail price?",
        answer:
          "No. Account tier fees are deducted from your artist earnings (your markup margin), not from Redbubble's base manufacturing price.",
      },
      {
        question: "Can raising markup above 20% ever still make sense?",
        answer:
          "Yes on niche, high-intent products or stickers where buyers accept slightly higher prices, because even half of excess margin still yields extra cents per sale when volume stays steady.",
      },
    ],
  },
  "gumroad-fee-calculator": {
    deepDive: [
      "Gumroad gives solo creators, software developers, and writers an effortless Merchant of Record storefront—meaning Gumroad handles EU/UK VAT, US sales tax collection, invoicing, and file hosting out of the box. In exchange, pricing splits strictly by how the buyer reaches checkout: Direct Links from your blog, YouTube, or X incur a 10% + $0.50 Gumroad fee plus card/PayPal processing, while customers arriving through Gumroad Discover search pay a flat 30% inclusive rate.",
      "Understanding that $0.50 fixed Gumroad charge plus ~$0.30 card fixed charge matters enormously on low-priced digital items. On a $5 ebook or Notion checklist sold via Direct Link, fixed fees alone ($0.80) consume 16% of revenue before percentages even start—making $19–$49 bundles vastly more profitable.",
    ],
    howToUseSteps: [
      "Enter your Digital Product Price and choose Checkout Channel: Direct Link or Gumroad Discover (30% flat).",
      "Keep default Direct Link rates (10% + $0.50 Gumroad + 2.9% + $0.30 processing) or adjust processing fees for PayPal/international buyers.",
      "Add Estimated Monthly Sales to forecast net creator deposits deposited to your bank account.",
      "Check Keep Rate % and reverse-pricing outputs to test bundling smaller templates into higher-value digital packages.",
    ],
    pitfallsAndTips: [
      "Avoid pricing core Gumroad digital products at $3–$5 when possible—fixed per-order fees punish micro-transactions harshly.",
      "Turning off Gumroad Discover if 100% of buyers arrive via your own email newsletter prevents accidentally attributing direct traffic at 30%.",
      "Use Gumroad's built-in Upsells and Purchasing Power Parity carefully so discounts don't clash with low-margin checkout tiers.",
      "Once direct monthly volume passes $2,000–$3,000/month, compare Gumroad's 10% fee against flat-fee Merchant of Record alternatives like Lemon Squeezy or Paddle.",
    ],
    extraFaqs: [
      {
        question: "Do I pay VAT or sales tax out of my net Gumroad payout?",
        answer:
          "No. Gumroad adds local sales tax or VAT on top of your listing price at checkout (or breaks it out cleanly where inclusive pricing is required) and remits it directly as Merchant of Record.",
      },
      {
        question: "Does Gumroad take 10% on Pay What You Want free products?",
        answer:
          "For $0 free downloads there are no Gumroad fees; percentages and fixed fees apply only when a buyer enters $1 or more.",
      },
    ],
  },
  "digital-product-profit-calculator": {
    deepDive: [
      "Unlike physical inventory businesses with ongoing manufacturing COGS, digital products—courses, SaaS starter kits, design systems, LUTs, or ebooks—scale with near-zero marginal distribution cost. That shifts real financial risk toward customer acquisition cost, refund losses (since card processors rarely return processing fees on refunded orders), monthly SaaS tool stack overhead, and recovering your upfront production hours.",
      "Modeling payback period in months answers the most practical question before building a new digital asset: how many sales at your chosen price and marketing budget are required simply to recoup your initial creation budget and turn truly net positive?",
    ],
    howToUseSteps: [
      "Enter Product Price and realistic Monthly Units Sold based on your current email list or organic audience traffic.",
      "Set Checkout Processing Fee (e.g., 2.9% + $0.30 for Stripe or 10% + processing if using marketplace platforms) and Estimated Refund Rate (%).",
      "Add Monthly Hosting & Email Tools alongside Monthly Paid Traffic / Ads.",
      "Input your Upfront Creation / Production Cost (designers, editors, tools, or hours valued at your hourly rate) to inspect Monthly Net Profit and Payback Months.",
    ],
    pitfallsAndTips: [
      "Underestimating refund rate on aggressive promo launches skews cash flow; always reserve 2%–5% for disputes and satisfaction guarantees.",
      "Validate demand with a pre-sale or minimum viable template before spending $3,000–$10,000 on production.",
      "Track net profit after hosting tools so an idle course doesn't silently lose money on a $99/month LMS subscription.",
      "Add order bumps ($15–$29 add-ons at checkout) to offset ad spend and shorten creation payback significantly.",
    ],
    extraFaqs: [
      {
        question: "Should I value my own time inside Upfront Creation Cost?",
        answer:
          "Yes. Assigning even a conservative hourly value to your creation hours prevents treating weeks of uncompensated work as 'free' when comparing digital products against client work.",
      },
      {
        question: "How can I reduce refund rates on digital downloads?",
        answer:
          "Include crystal-clear previews, exact software/version compatibility notes, and realistic before/after examples on the sales page so buyers know exactly what they receive.",
      },
    ],
  },
};
