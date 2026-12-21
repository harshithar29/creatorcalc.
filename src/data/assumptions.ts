import type { ExternalAssumption } from "@/lib/types";

export const VERIFIED_DATE = "2026-12-21";

export const ASSUMPTIONS: Record<string, ExternalAssumption> = {
  etsy: {
    id: "etsy",
    platform: "Etsy",
    region: "United States (default preset); editable for UK, EU, CA, AU, IN",
    effectiveDate: "2024–2026 Published Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Etsy Help Center — Fees & Payments Policy",
    sourceUrl: "https://www.etsy.com/legal/fees/",
    isEstimate: true,
    summary:
      "Default US schedule: $0.20 listing fee per item, 6.5% transaction fee on item + shipping + gift wrap, 3.0% + $0.25 Etsy Payments processing fee, optional 12% or 15% Offsite Ads fee.",
    caveat:
      "Etsy Payments processing percentages and fixed fees vary by seller bank country, and regulatory operating fees apply in select European countries. Adjust the rate fields to match your Etsy Seller Handbook country table.",
  },
  ebay: {
    id: "ebay",
    platform: "eBay",
    region: "United States (default preset); editable by category & store tier",
    effectiveDate: "2025–2026 Seller Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "eBay Seller Center — Selling Fees",
    sourceUrl: "https://www.ebay.com/help/selling/fees-credits/selling-fees?id=4364",
    isEstimate: true,
    summary:
      "Standard US non-store final value fee modeled around 13.6% + $0.30–$0.40 per order (varies by category, e.g., electronics vs apparel, and eBay Store subscription tier).",
    caveat:
      "Final value fees are charged on the total sale amount (item + buyer shipping + sales tax collected). Promoted Listings ad rates and category fee caps vary; verify your exact category percentage in Seller Hub.",
  },
  amazon_fba: {
    id: "amazon_fba",
    platform: "Amazon FBA",
    region: "United States (Amazon.com)",
    effectiveDate: "2025–2026 Selling on Amazon Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Amazon Seller Central — Referral & FBA Fees",
    sourceUrl: "https://sellercentral.amazon.com/help/hub/reference/G20336",
    isEstimate: true,
    summary:
      "Referral fees typically range from 8% to 15% ($0.30 minimum per unit), plus unit FBA pick-and-pack fulfillment fee, monthly storage cost, and optional $39.99/mo Professional selling plan.",
    caveat:
      "Exact FBA fulfillment and storage fees depend strictly on unit dimensions, shipping weight tier, peak vs non-peak season, and product category.",
  },
  shopify: {
    id: "shopify",
    platform: "Shopify",
    region: "Global / US Card Processing Defaults",
    effectiveDate: "2025–2026 Plan & Shopify Payments Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Shopify Pricing & Plans",
    sourceUrl: "https://www.shopify.com/pricing",
    isEstimate: true,
    summary:
      "Shopify Payments online card defaults: Basic 2.9% + $0.30, Grow 2.7% + $0.30, Advanced 2.5% + $0.30. Third-party gateways add an extra 2.0%, 1.0%, or 0.6% platform transaction fee depending on plan.",
    caveat:
      "Monthly subscription costs (~$39 Basic, ~$105 Grow, ~$399 Advanced monthly; lower annually) and regional Shopify Payments rates differ outside the US.",
  },
  tiktok_shop: {
    id: "tiktok_shop",
    platform: "TikTok Shop",
    region: "United States",
    effectiveDate: "2025–2026 Seller Referral Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "TikTok Shop Seller University",
    sourceUrl: "https://seller-us.tiktok.com/",
    isEstimate: true,
    summary:
      "Standard US referral commission modeled at 6% for most categories (select sub-categories around 5%), plus optional creator affiliate commission (typically 1%–30%+) and fulfillment/shipping costs.",
    caveat:
      "New-seller promotional fee discounts, FBT (Fulfilled by TikTok) storage/pick rates, and category exceptions vary by contract period and region.",
  },
  walmart_marketplace: {
    id: "walmart_marketplace",
    platform: "Walmart Marketplace",
    region: "United States",
    effectiveDate: "2025–2026 Referral Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Walmart Marketplace Pricing",
    sourceUrl: "https://marketplace.walmart.com/pricing/",
    isEstimate: true,
    summary:
      "Zero monthly subscription fee. Referral fees generally span 6%–15% by category (commonly 15% for apparel/home, 8% for consumer electronics, tiered brackets for certain categories).",
    caveat:
      "Category-specific tiered percentages and Walmart Fulfillment Services (WFS) dimensional weight charges should be confirmed against Walmart's current Referral Fee table.",
  },
  depop: {
    id: "depop",
    platform: "Depop",
    region: "US, UK, Australia & International",
    effectiveDate: "2024–2026 Market Fee Update",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Depop Help — Selling Fees",
    sourceUrl: "https://depophelp.zendesk.com/hc/en-gb/articles/360001791127-Depop-Fees-and-Charges",
    isEstimate: true,
    summary:
      "0% selling commission for US, UK, and Australia domestic listings; payment processing applies (US 3.3% + $0.45, UK 2.9% + £0.30, AU 2.6% + A$0.30). International regions may retain 10% commission. Optional Boosted Listings add ~12%.",
    caveat:
      "Payment processing applies to the full transaction including shipping and buyer taxes. Legacy listings or non-waived markets may follow different terms.",
  },
  poshmark: {
    id: "poshmark",
    platform: "Poshmark",
    region: "United States (tiered threshold schedule)",
    effectiveDate: "Current Published Commission Policy",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Poshmark Support — Selling Fees",
    sourceUrl: "https://support.poshmark.com/s/article/838239420",
    isEstimate: false,
    summary:
      "No listing fee. For US sales under $15, flat $2.95 commission; for US sales of $15 and above, flat 20% commission.",
    caveat:
      "Canadian and regional Poshmark thresholds differ slightly in local currency (e.g., CA$3.95 under CA$20 or 20% at CA$20+). Shipping label discounts offered by the seller reduce net payout.",
  },
  mercari: {
    id: "mercari",
    platform: "Mercari",
    region: "United States",
    effectiveDate: "2025–2026 Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Mercari Help Center — Seller Fees",
    sourceUrl: "https://www.mercari.com/us/help_center/article/169/",
    isEstimate: true,
    summary:
      "10% flat seller fee on completed item price plus buyer-paid shipping; $0 separate seller payment processing fee on current US listings. Standard ACH direct deposit is $0; instant pay carries a flat transfer fee.",
    caveat:
      "Mercari has updated fee splits multiple times; verify active listing fee terms inside your Mercari seller dashboard before listing high-value inventory.",
  },
  woocommerce: {
    id: "woocommerce",
    platform: "WooCommerce",
    region: "Self-Hosted Global",
    effectiveDate: "Open-Source Core + Gateway Dependent",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "WooCommerce Payments & Stripe Documentation",
    sourceUrl: "https://woocommerce.com/payments/",
    isEstimate: true,
    summary:
      "WooCommerce core software charges 0% platform commission. Total cost depends on your chosen payment gateway (e.g. Stripe/WooPayments ~2.9% + $0.30 US), hosting, extensions, and shipping/COGS.",
    caveat:
      "Fixed monthly hosting, SSL, and plugin renewal costs should be amortized across monthly order volume for accurate net profit.",
  },
  printify: {
    id: "printify",
    platform: "Printify",
    region: "Global Print Network",
    effectiveDate: "2025–2026 Plan Structure",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Printify Pricing",
    sourceUrl: "https://printify.com/pricing/",
    isEstimate: true,
    summary:
      "Free plan ($0/mo) at standard catalog base prices; Premium plan ($39/mo monthly or $24.99/mo billed annually) provides up to ~20% discount off catalog base prices. Storefront channel fees apply separately.",
    caveat:
      "Actual catalog discount percentage and shipping rates vary by specific print provider and destination country.",
  },
  printful: {
    id: "printful",
    platform: "Printful",
    region: "Global Fulfillment Centers",
    effectiveDate: "2025–2026 Plan Structure",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Printful Pricing",
    sourceUrl: "https://www.printful.com/pricing",
    isEstimate: true,
    summary:
      "Free plan ($0/mo) with pay-as-you-go fulfillment base price + shipping; optional Growth plan ($24.99/mo) unlocks catalog discounts and branding perks. Storefront/payment fees apply separately.",
    caveat:
      "Extra print placements (back/sleeve), embroidery digitization fees, and pack-in inserts increase unit fulfillment cost.",
  },
  redbubble: {
    id: "redbubble",
    platform: "Redbubble",
    region: "Global Marketplace",
    effectiveDate: "2024–2026 Account Tier Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Redbubble Help — Artist Margins & Account Tiers",
    sourceUrl: "https://help.redbubble.com/hc/en-us/articles/202270679-How-does-artist-margin-work",
    isEstimate: true,
    summary:
      "Retail Price = Base Price × (1 + Artist Markup%). Standard tier deducts a 50% account fee on monthly earnings (Premium: 20%, Pro: 0%), plus an additional 50% excess markup fee on earnings generated from markups above 20%.",
    caveat:
      "Redbubble also caps monthly account fees in select scenarios and evaluates tier status periodically; always confirm your current tier in your Redbubble account dashboard.",
  },
  gumroad: {
    id: "gumroad",
    platform: "Gumroad",
    region: "Global (Merchant of Record)",
    effectiveDate: "2025–2026 Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Gumroad Pricing",
    sourceUrl: "https://gumroad.com/pricing",
    isEstimate: true,
    summary:
      "Direct sales: 10% + $0.50 Gumroad fee per transaction plus applicable payment processing fees (e.g. ~2.9% + $0.30). Gumroad Discover marketplace sales: 30% flat (processing included).",
    caveat:
      "Because Gumroad acts as Merchant of Record, sales tax / VAT is added and remitted automatically on top of or separate from your base net calculation.",
  },
  stripe: {
    id: "stripe",
    platform: "Stripe",
    region: "US, UK, EEA, Canada, Australia, India",
    effectiveDate: "2025–2026 Standard Card Pricing",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Stripe Official Pricing",
    sourceUrl: "https://stripe.com/pricing",
    isEstimate: true,
    summary:
      "Published regional standard domestic card defaults: US 2.9% + $0.30; UK 1.5% + £0.20; EEA 1.5% + €0.25; Canada 2.9% + CA$0.30; Australia 1.65% + A$0.30; India 2.0% + ₹0. International cards and FX conversion add separate published surcharges.",
    caveat:
      "Corporate/premium cards, AMEX, Link, and cross-border presentment carry different rates. India Stripe onboarding may be invite-only and subject to GST on Stripe fees.",
  },
  paypal: {
    id: "paypal",
    platform: "PayPal Business",
    region: "US (default) & Global Regions",
    effectiveDate: "2025–2026 Merchant Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "PayPal Merchant Commercial Transaction Fees",
    sourceUrl: "https://www.paypal.com/us/webapps/mpp/merchant-fees",
    isEstimate: true,
    summary:
      "Standard US PayPal Checkout / invoicing commonly runs 3.49% + $0.49 (or 2.99% + $0.49 for standard online credit/debit card integrations), plus ~1.5% international fee and ~3%–4% currency conversion spread when applicable.",
    caveat:
      "PayPal fees vary substantially by checkout integration, merchant country, micropayments eligibility, and cross-border corridor.",
  },
  wise: {
    id: "wise",
    platform: "Wise",
    region: "Multi-Currency Global Corridors",
    effectiveDate: "Transparent Mid-Market + Corridor Fee Model",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Wise Pricing",
    sourceUrl: "https://wise.com/pricing",
    isEstimate: true,
    summary:
      "Uses mid-market FX rate (0% exchange rate markup) plus a transparent variable percentage fee (commonly ~0.33%–1.5% by corridor and payment method) and small fixed fee.",
    caveat:
      "Exact Wise fees depend on funding method (ACH, wire, card), currency corridor, and transfer volume; enter your exact Wise quote rate for precision.",
  },
  payoneer: {
    id: "payoneer",
    platform: "Payoneer",
    region: "Global Freelancer & Marketplace Payouts",
    effectiveDate: "2025–2026 Standard Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Payoneer Pricing & Fees",
    sourceUrl: "https://www.payoneer.com/about/pricing/",
    isEstimate: true,
    summary:
      "Receiving bank/card payments often incurs 0%–3% depending on sender type; withdrawing to a local bank in local currency commonly includes up to ~2% currency conversion markup above mid-market or a flat fee (e.g., ~$1.50 same-currency).",
    caveat:
      "Payoneer pricing varies by country, annual account volume, and whether funds arrive via Global Payment Service vs marketplace mass payout.",
  },
  upwork: {
    id: "upwork",
    platform: "Upwork",
    region: "Global Freelancer Marketplace",
    effectiveDate: "Variable Freelancer Service Fee Schedule",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Upwork Freelancer Service Fees",
    sourceUrl: "https://support.upwork.com/hc/en-us/articles/211062538-Freelancer-Service-Fees",
    isEstimate: true,
    summary:
      "Upwork applies a variable 0%–15% Freelancer Service Fee per contract (commonly 10% baseline, locked per contract when submitting a proposal). Connects cost $0.15 each.",
    caveat:
      "Enter the exact contract fee percentage displayed on your Upwork offer or proposal screen, plus any withdrawal fee.",
  },
  fiverr: {
    id: "fiverr",
    platform: "Fiverr",
    region: "Global Seller Commission",
    effectiveDate: "Current Published Seller Terms",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Fiverr Terms of Service — Payment Terms",
    sourceUrl: "https://www.fiverr.com/legal-portal/legal/terms-of-service",
    isEstimate: false,
    summary:
      "Fiverr deducts a flat 20% seller commission from completed orders, gig extras, custom offers, and tips. Seller Plus or Promoted Gigs ad spend is separate.",
    caveat:
      "Withdrawal processor fees (PayPal, Payoneer, direct deposit) depend on your payout destination country and currency.",
  },
  twitch: {
    id: "twitch",
    platform: "Twitch",
    region: "Global Affiliate & Partner Program",
    effectiveDate: "2025–2026 Bits & Subscription Split",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Twitch Help — Monetization & Bits",
    sourceUrl: "https://help.twitch.tv/s/article/partner-program-overview",
    isEstimate: true,
    summary:
      "Standard Affiliate/Partner subscription split is 50/50 of net subscription revenue (Partner Plus can reach 60/40 or 70/30). Bits pay $0.01 per Bit to the streamer (after buyer pays upfront checkout fees).",
    caveat:
      "Regional subscription pricing, app store fees (iOS/Android), payment processing deductions, and local tax withholding reduce gross sub payouts before the split.",
  },
  youtube: {
    id: "youtube",
    platform: "YouTube Partner Program",
    region: "Global AdSense for YouTube",
    effectiveDate: "Standard Revenue Share Policy",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "YouTube Help — Partner Program Revenue Share",
    sourceUrl: "https://support.google.com/youtube/answer/72857",
    isEstimate: true,
    summary:
      "Long-form Watch Page ads pay creators 55% of net ad revenue (modeled directly via user-entered RPM). YouTube Shorts allocate 45% of pooled creator revenue after music licensing deductions.",
    caveat:
      "RPM varies dramatically by viewer geography, niche, seasonality (Q4 vs Q1), watch time, and ad blockers. All revenue figures are planning estimates, not guaranteed earnings.",
  },
  creator_benchmarks: {
    id: "creator_benchmarks",
    platform: "Creator Sponsorships, UGC, Podcast & Newsletter Benchmarks",
    region: "Global / US-UK Creator Economy Benchmarks",
    effectiveDate: "Industry Estimate Framework",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Creator Economy Benchmark Methodology",
    sourceUrl: "https://www.iab.com/",
    isEstimate: true,
    summary:
      "Sponsorship, UGC, TikTok, Instagram engagement, affiliate, podcast CPM, and newsletter valuations are customizable business planning models—not fixed platform rate cards.",
    caveat:
      "All rates are adjustable assumptions and estimates. Real deal pricing depends on audience buying power, conversion history, exclusivity, and usage rights.",
  },
  openai_api: {
    id: "openai_api",
    platform: "OpenAI API",
    region: "Global USD Billing",
    effectiveDate: "2026 Reference Tier Schedule (Editable)",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "OpenAI API Pricing",
    sourceUrl: "https://openai.com/api/pricing/",
    isEstimate: true,
    summary:
      "Token-based billing per 1M tokens in USD across GPT-6 Luna ($0.10 in / $0.50 out), GPT-6.2/6.1 Sol ($2.00 in / $10.00 out), and GPT-6 Astra ($10.00 in / $50.00 out), with 90%–95% cached input discounts and 50% Batch API discounts.",
    caveat:
      "Model lineups and per-1M token prices update frequently. Always verify exact model slugs on OpenAI's official pricing page or override the rates directly in the inputs.",
  },
  gemini_api: {
    id: "gemini_api",
    platform: "Google Gemini API",
    region: "Global USD Billing",
    effectiveDate: "2026 Reference Tier Schedule (Editable)",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Google AI for Developers — Gemini API Pricing",
    sourceUrl: "https://ai.google.dev/gemini-api/docs/pricing",
    isEstimate: true,
    summary:
      "Token-based billing per 1M tokens in USD across Gemini 3.5 Flash-Lite ($0.30 in / $2.50 out), Flash 3.6–3.8 intro ($0.75 in / $3.75 out through Dec 31, 2026; $1.50/$7.50 standard Jan 1, 2027) & Helium ($1.50 in / $7.50 out), Gemini 4 Neon ($3.00 in / $15.00 out), and Gemini 4 Carbon ($4.00 in / $20.00 out), plus context caching and 50% Batch discounts.",
    caveat:
      "Long-context tiers (>200k tokens), thinking tokens, and grounding features can change effective rates. Verify exact pricing on Google AI's official docs.",
  },
  claude_api: {
    id: "claude_api",
    platform: "Anthropic Claude API",
    region: "Global USD Billing",
    effectiveDate: "2026 Reference Tier Schedule (Editable)",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Anthropic Pricing",
    sourceUrl: "https://www.anthropic.com/pricing",
    isEstimate: true,
    summary:
      "Token-based billing per 1M tokens in USD across Claude Haiku 5.5 <=100k ($0.10 in / $0.50 out), Sonnet 5.5 ($2.00 in / $10.00 out), Opus 5.5 ($4.00 in / $20.00 out), and Fable 5.2 ($8.00 in / $40.00 out), plus prompt caching and 50% Batch discounts.",
    caveat:
      "Long-context prompts (>100k–200k tokens) and extended thinking output tokens affect billing; override input/output rates anytime to match your contract tier.",
  },
  image_api: {
    id: "image_api",
    platform: "AI Image Generation APIs (OpenAI / Imagen / Flux)",
    region: "Global USD Billing",
    effectiveDate: "2026 Reference Image Pricing (Editable)",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Black Forest Labs / Google Vertex AI / OpenAI Docs",
    sourceUrl: "https://bfl.ai/pricing",
    isEstimate: true,
    summary:
      "Reference per-image cost presets spanning Flux Economy (~$0.004/img), Flux Dev / Imagen Fast (~$0.02/img), Imagen Standard (~$0.04/img), and OpenAI GPT Image / Flux Pro High-Res (~$0.08–$0.20/img).",
    caveat:
      "Token-billed image generators vary by resolution, aspect ratio, and quality tier. Enter your exact provider per-image cost for strict budgeting.",
  },
  tax_rates: {
    id: "tax_rates",
    platform: "Sales Tax, VAT, GST & Freelance Tax Benchmarks",
    region: "US, UK, EU, Canada, Australia, India",
    effectiveDate: "Standard Headline Statutory Presets",
    lastVerifiedDate: VERIFIED_DATE,
    sourceLabel: "Official Tax Authorities (UK GOV / CBIC India / ATO / CRA)",
    sourceUrl: "https://www.gov.uk/vat-rates",
    isEstimate: true,
    summary:
      "Reference statutory headline presets: UK VAT 20%, Germany VAT 19%, India GST 18% standard slab (plus 5%, 12%, 28%), Australia GST 10%, Canada Federal GST 5%.",
    caveat:
      "Tax rates depend on product classification, nexus, state/provincial rules, exemptions, and filing status. Calculator outputs are informational arithmetic estimates only—not professional tax, legal, or accounting advice.",
  },
};
