import type { CalculatorDefinition } from "@/lib/types";

export const CREATOR_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: "youtube-rpm-calculator",
    name: "YouTube RPM & Ad Revenue Calculator",
    shortName: "YouTube RPM",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Forecast daily, monthly, and annual YouTube AdSense earnings from views and RPM alongside sponsorships and memberships.",
    seoTitle: "YouTube RPM & Earnings Calculator — AdSense + Sponsorships",
    metaDescription:
      "Calculate daily, monthly, and annual YouTube revenue from views and RPM plus sponsorships, memberships, and reverse view goals.",
    popular: true,
    recentlyUpdated: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Enter RPM directly in your selected YouTube Studio payout currency. All AdSense earnings depend on niche, viewer country, and seasonality.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "RPM Assumption Model",
    assumptionIds: ["youtube"],
    presets: [
      { id: "yt-entertainment", label: "Entertainment / Vlogs ($2.50 RPM)", values: { estimatedRpm: 2.5 } },
      { id: "yt-tech", label: "Tech / Tutorials ($6.50 RPM)", values: { estimatedRpm: 6.5 } },
      { id: "yt-finance", label: "Finance / B2B SaaS ($14.00 RPM)", values: { estimatedRpm: 14.0 } },
    ],
    fields: [
      { id: "dailyViews", label: "Daily Long-Form Views", type: "number", defaultValue: 15000, min: 0, step: "100" },
      { id: "estimatedRpm", label: "Estimated Channel RPM (per 1k views)", type: "currency", defaultValue: 4.5, min: 0, step: "0.1" },
      { id: "sponsorMonthlyIncome", label: "Monthly Brand Sponsorships", type: "currency", defaultValue: 500, min: 0, step: "50" },
      { id: "membershipMonthlyIncome", label: "Gross Monthly Channel Memberships", type: "currency", defaultValue: 150, min: 0, step: "10" },
      { id: "membershipFeePercent", label: "YouTube Membership Cut (%)", type: "percent", defaultValue: 30, min: 0, max: 50, step: "1" },
      { id: "monthlyTargetEarnings", label: "Target Monthly Ad Revenue (for Reverse Views)", type: "currency", defaultValue: 3000, min: 0, step: "100" },
    ],
    overview:
      "RPM (Revenue Per Mille) measures what you actually earn per 1,000 total video views after YouTube retains its 45% Watch Page share. Because finance or software channels can earn 5×–10× the RPM of general entertainment, pairing RPM with sponsorships reveals realistic channel income.",
    formulaExplanation:
      "Daily Ad Revenue = (Daily Views / 1,000) × RPM. Monthly Total = (Daily Ad Revenue × 30) + Sponsorships + Memberships × (1 - Cut%).",
    workedExample: {
      title: "Mid-Sized Tech Tutorial Channel",
      scenario: "15,000 daily views at $4.50 RPM + $500 monthly sponsorship + $150 gross memberships (30% YouTube cut).",
      inputsSummary: ["Daily Views: 15,000", "RPM: $4.50", "Sponsors: $500", "Memberships Net: $105"],
      outcomeSummary: "AdSense: $2,025/mo ($24,637.50/yr) | Total Monthly: $2,630 | Views for $3k AdSense: 22,223/day",
      explanation: "450,000 monthly views at $4.50 RPM produce $2,025 in ad revenue, rising to $2,630/month with sponsors and memberships.",
    },
    faqs: [
      {
        question: "What is the difference between CPM and RPM on YouTube?",
        answer: "CPM is what advertisers pay per 1,000 monetized ad impressions before YouTube's share. RPM is your net take-home across all video views (including non-monetized views) after YouTube's 45% Watch Page cut.",
      },
      {
        question: "Why can't the calculator guarantee my RPM?",
        answer: "Actual RPM fluctuates by viewer geography (US/UK vs emerging markets), video length (mid-roll eligibility at 8+ minutes), niche advertiser demand, and Q4 vs Q1 seasonality.",
      },
    ],
    relatedSlugs: ["youtube-shorts-revenue-calculator", "sponsorship-rate-calculator", "tiktok-earnings-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "youtube-shorts-revenue-calculator",
    name: "YouTube Shorts Monetization & Earnings Calculator",
    shortName: "YouTube Shorts",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Estimate YouTube Shorts Creator Pool earnings, per-million view payout, and views required to hit monthly income goals.",
    seoTitle: "YouTube Shorts Revenue & RPM Calculator",
    metaDescription:
      "Calculate estimated YouTube Shorts monthly payouts from engaged views and Shorts RPM plus views needed per income milestone.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "YouTube Shorts typically yield significantly lower RPM ($0.03–$0.12 typical ranges) than long-form Watch Page videos. Adjust Shorts RPM to match your YouTube Studio Analytics.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Shorts Pool Estimate",
    assumptionIds: ["youtube"],
    fields: [
      { id: "monthlyShortsViews", label: "Monthly Engaged Shorts Views", type: "number", defaultValue: 5000000, min: 0, step: "10000" },
      { id: "shortsRpm", label: "Estimated Shorts RPM (per 1k views)", type: "currency", defaultValue: 0.06, min: 0, step: "0.01", helpText: "Typical Shorts RPMs vary widely (~$0.03–$0.12 depending on viewer region)." },
      { id: "usesLicensedMusic", label: "Uses Licensed Commercial Music Tracks", type: "checkbox", defaultValue: true },
      { id: "targetMonthlyPayout", label: "Target Monthly Payout (Reverse Goal)", type: "currency", defaultValue: 1000, min: 0, step: "50" },
    ],
    overview:
      "YouTube pools Shorts feed ad revenue monthly, deducts music publishing costs based on licensed tracks used, and allocates 45% of the remaining creator pool by view share. As a result, Shorts require high multi-million monthly view volume compared to long-form videos.",
    formulaExplanation:
      "Monthly Shorts Payout = (Monthly Shorts Views / 1,000) × Shorts RPM. Views Required = (Target Payout / Shorts RPM) × 1,000.",
    workedExample: {
      title: "5 Million Monthly Engaged Shorts Views",
      scenario: "5,000,000 monthly views at $0.06 Shorts RPM.",
      inputsSummary: ["Monthly Views: 5,000,000", "Shorts RPM: $0.06"],
      outcomeSummary: "Monthly Payout: $300.00 ($60 per 1M views) | Views for $1,000/mo: 16,666,667",
      explanation: "At $0.06 per 1,000 views ($60 per million), hitting $1,000/month from Shorts ads alone takes roughly 16.67 million views.",
    },
    faqs: [
      {
        question: "Why is YouTube Shorts RPM much lower than long-form RPM?",
        answer: "Ads play between Shorts in a shared feed rather than pre-roll/mid-roll on individual videos, and revenue is pooled after music licensing deductions before applying the 45% creator split.",
      },
      {
        question: "Does using 1 vs 2 licensed tracks change my split?",
        answer: "In YouTube's Shorts Creator Pool accounting, licensed music deductions reduce the pool share allocated to creators before the 45% split applies.",
      },
    ],
    relatedSlugs: ["youtube-rpm-calculator", "tiktok-earnings-calculator", "sponsorship-rate-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "sponsorship-rate-calculator",
    name: "Creator Sponsorship Rate & CPM Pricing Calculator",
    shortName: "Sponsorship Rate",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Price YouTube, TikTok, and Instagram brand integrations fairly using expected views, CPM benchmarks, paid usage rights, and exclusivity.",
    seoTitle: "Creator Sponsorship Rate & CPM Calculator — Brand Deal Pricing",
    metaDescription:
      "Calculate brand sponsorship quotes from expected views, niche CPM, integration format, ad usage rights, and category exclusivity.",
    popular: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Industry planning framework working natively in USD, GBP, CAD, AUD, EUR, or INR. Adjust CPM to match your niche conversion value.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Negotiation Benchmark Model",
    assumptionIds: ["creator_benchmarks"],
    fields: [
      { id: "expectedViews", label: "Expected Views (Last 10 Videos Median)", type: "number", defaultValue: 40000, min: 0, step: "500" },
      { id: "baseCpm", label: "Niche Base CPM Rate (per 1k views)", type: "currency", defaultValue: 25, min: 0, step: "1" },
      {
        id: "integrationType",
        label: "Integration Format",
        type: "radio",
        defaultValue: "dedicated60s",
        options: [
          { value: "mention", label: "Brief Mention (0.7×)" },
          { value: "dedicated60s", label: "60–90s Integration (1.0×)" },
          { value: "fullVideo", label: "Full Dedicated Video (2.0×)" },
        ],
      },
      { id: "engagementMultiplier", label: "Audience Loyalty / Niche Multiplier", type: "number", defaultValue: 1.1, min: 0.5, max: 3, step: "0.05" },
      { id: "usageRightsPercent", label: "Paid Ad Usage Rights Add-On (%)", type: "percent", defaultValue: 30, min: 0, max: 200, step: "5" },
      { id: "exclusivityPercent", label: "Category Exclusivity Add-On (%)", type: "percent", defaultValue: 25, min: 0, max: 200, step: "5" },
    ],
    overview:
      "Brands price sponsorships on expected reach (median views of your last 10 uploads—not follower count) multiplied by niche CPM. Underpricing paid ad usage rights and category exclusivity is the most common mistake creators make when quoting deals.",
    formulaExplanation:
      "Base Rate = (Expected Views / 1,000) × Base CPM × Format Factor × Loyalty Multiplier. Total Quote = Base Rate × (1 + Usage Rights% + Exclusivity%).",
    workedExample: {
      title: "40k-View Creator Quoting a 60s Integration + Rights",
      scenario: "40,000 expected views, $25 CPM, 1.0× 60s integration, 1.1× loyalty, +30% usage rights, +25% exclusivity.",
      inputsSummary: ["Base Rate: $1,100", "Usage (+30%): $330", "Exclusivity (+25%): $275"],
      outcomeSummary: "Suggested Quote: $1,705 | Floor: $1,364 | Opening Anchor: $2,131.25",
      explanation: "Base integration value is $1,100; licensing paid usage and blocking competing sponsors raises the fair package quote to $1,705.",
    },
    faqs: [
      {
        question: "Why price sponsorships on median views instead of follower count?",
        answer: "Follower counts include inactive accounts, whereas recent median views measure actual delivered impressions brands evaluate for ROI.",
      },
      {
        question: "Should usage rights have an expiration date?",
        answer: "Yes. Always specify a fixed window (such as 30 or 90 days) rather than perpetual worldwide rights unless compensated accordingly.",
      },
    ],
    relatedSlugs: ["ugc-pricing-calculator", "youtube-rpm-calculator", "instagram-engagement-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "ugc-pricing-calculator",
    name: "UGC Creator Pricing & Usage Rights Calculator",
    shortName: "UGC Pricing",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Itemize User-Generated Content (UGC) video production, extra hook variations, raw footage buyouts, whitelisting, and monthly ad usage licensing.",
    seoTitle: "UGC Creator Pricing Calculator — Hooks, Raw Files & Usage Rights",
    metaDescription:
      "Build itemized UGC brand quotes covering base deliverables, hook variations, raw footage buyout, whitelisting, and monthly paid usage rights.",
    recentlyUpdated: true,
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Calculates itemized creative production and commercial licensing rates natively in your chosen currency.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Commercial Quote Framework",
    assumptionIds: ["creator_benchmarks"],
    fields: [
      { id: "baseRatePerVideo", label: "Base Production Rate / Video", type: "currency", defaultValue: 200, min: 0, step: "10" },
      { id: "videoCount", label: "Core Concept Videos", type: "number", defaultValue: 3, min: 1, step: "1", allowZero: false },
      { id: "hookVariationsCount", label: "Extra Hook / CTA Variations", type: "number", defaultValue: 3, min: 0, step: "1" },
      { id: "hookVariationPrice", label: "Price Per Hook Variation", type: "currency", defaultValue: 50, min: 0, step: "5" },
      { id: "rawFootagePercent", label: "Raw Footage Buyout (% of production)", type: "percent", defaultValue: 30, min: 0, max: 100, step: "5" },
      { id: "paidUsageMonths", label: "Paid Ad Usage License Duration (Months)", type: "number", defaultValue: 3, min: 0, step: "1" },
      { id: "monthlyUsagePercent", label: "Monthly Paid Usage Fee (% / month)", type: "percent", defaultValue: 25, min: 0, max: 100, step: "5" },
      { id: "whitelistingPercent", label: "Whitelisting / Spark Ads Fee (%)", type: "percent", defaultValue: 20, min: 0, max: 100, step: "5" },
    ],
    overview:
      "Unlike influencer sponsorships, UGC creators are paid for creative performance assets rather than posting to their own audience. Separating production fees, modular A/B hook variations, raw files, and monthly ad licensing lets brands customize budgets cleanly.",
    formulaExplanation:
      "Production Subtotal = (Base × Videos) + (Hooks × Hook Price). Licensing Add-Ons = Production × (Raw% + [Months × Monthly Usage%] + Whitelisting%). Total Quote = Production + Licensing.",
    workedExample: {
      title: "3 Core Ad Concepts + 3 Hooks + 3-Month Usage",
      scenario: "3 videos @ $200 + 3 hooks @ $50 ($750 production), +30% raw files, +75% (3 mo × 25%) usage, +20% whitelisting.",
      inputsSummary: ["Production: $750", "Raw Footage (30%): $225", "3-Mo Usage (75%): $562.50", "Whitelisting (20%): $150"],
      outcomeSummary: "Total Package Quote: $1,687.50 ($281.25 avg per deliverable)",
      explanation: "Adding structured licensing onto a $750 production core turns a modest shoot into a $1,687.50 commercial package.",
    },
    faqs: [
      {
        question: "Why charge separately for hook variations?",
        answer: "Performance marketers rely on 3-second opening hooks for Meta and TikTok A/B tests—recording alternate intros multiplies ad value for minimal shoot time.",
      },
      {
        question: "What is Spark Ads / Whitelisting?",
        answer: "Whitelisting grants a brand paid ad access to run promotions through your creator handle rather than only their own brand account.",
      },
    ],
    relatedSlugs: ["sponsorship-rate-calculator", "tiktok-shop-fee-calculator", "freelance-hourly-rate-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "instagram-engagement-calculator",
    name: "Instagram Engagement Rate & Reach Benchmark Calculator",
    shortName: "Instagram Engagement",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Measure total Instagram engagement rate across likes, comments, saves, and shares by both follower count and reach.",
    seoTitle: "Instagram Engagement Rate Calculator — Followers vs Reach",
    metaDescription:
      "Calculate Instagram engagement rate by followers and by reach including saves and shares, with creator tier benchmarks.",
    supportsCurrencySelector: false,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Engagement rate is a unitless percentage metric independent of currency.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Social Benchmark Guide",
    assumptionIds: ["creator_benchmarks"],
    fields: [
      { id: "followers", label: "Total Followers", type: "number", defaultValue: 25000, min: 1, step: "100", allowZero: false },
      { id: "avgLikes", label: "Average Likes / Post", type: "number", defaultValue: 680, min: 0, step: "10" },
      { id: "avgComments", label: "Average Comments / Post", type: "number", defaultValue: 42, min: 0, step: "1" },
      { id: "avgSaves", label: "Average Saves / Post", type: "number", defaultValue: 115, min: 0, step: "5" },
      { id: "avgShares", label: "Average Shares / Post", type: "number", defaultValue: 63, min: 0, step: "5" },
      { id: "avgReach", label: "Average Post Reach (Optional)", type: "number", defaultValue: 18000, min: 0, step: "100" },
    ],
    overview:
      "Classic Instagram calculators look solely at likes and comments, overlooking saves and shares—which signal high buying intent and algorithmic distribution on Reels and carousels. Calculating Engagement Rate by both Followers (ERF) and Reach (ERR) equips you for brand media kits.",
    formulaExplanation:
      "Total Interactions = Likes + Comments + Saves + Shares. ER by Followers = (Total Interactions / Followers) × 100. ER by Reach = (Total Interactions / Reach) × 100.",
    workedExample: {
      title: "25,000-Follower Educational Account",
      scenario: "25k followers averaging 680 likes, 42 comments, 115 saves, 63 shares (900 total) and 18k reach.",
      inputsSummary: ["Followers: 25,000", "Total Interactions: 900", "Reach: 18,000"],
      outcomeSummary: "Engagement Rate: 3.60% (Strong) | Likes+Comments ER: 2.89% | ER by Reach: 5.00%",
      explanation: "900 interactions divided by 25,000 followers produces a strong 3.60% follower engagement rate and 5.00% reach engagement.",
    },
    faqs: [
      {
        question: "Why include saves and shares in engagement rate?",
        answer: "Saves and DM shares indicate high reader utility and conversion potential—making them key metrics brands check in Instagram Insights screenshots.",
      },
      {
        question: "What counts as a good Instagram engagement rate?",
        answer: "As a rough guide, 1%–3% is typical for mid-sized accounts, 3%–6% is strong, and 6%+ is exceptional (though smaller accounts under 10k naturally average higher percentages).",
      },
    ],
    relatedSlugs: ["sponsorship-rate-calculator", "tiktok-earnings-calculator", "affiliate-commission-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "tiktok-earnings-calculator",
    name: "TikTok Creator Rewards & Payout Estimator",
    shortName: "TikTok Earnings",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Estimate TikTok Creator Rewards payouts from qualified view ratio and RPM alongside LIVE gifts and brand deals.",
    seoTitle: "TikTok Earnings & Creator Rewards Calculator",
    metaDescription:
      "Estimate monthly TikTok Creator Rewards income using total views, qualified view percentage, RPM rate, LIVE gifts, and brand deals.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Creator Rewards eligibility and RPM vary significantly by country, video length (1+ minute required), and qualified 5-second For You feed views.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Qualified-View Estimate",
    assumptionIds: ["creator_benchmarks"],
    fields: [
      { id: "monthlyTotalViews", label: "Total Monthly Views", type: "number", defaultValue: 2000000, min: 0, step: "10000" },
      { id: "qualifiedViewRatioPercent", label: "Qualified Views Ratio (%)", type: "percent", defaultValue: 45, min: 0, max: 100, step: "1", helpText: "Only 5+ second For You feed views on eligible 1+ minute original videos qualify." },
      { id: "rpmRate", label: "Estimated Qualified RPM (per 1k)", type: "currency", defaultValue: 0.65, min: 0, step: "0.05" },
      { id: "liveGiftsMonthly", label: "Monthly Net LIVE Gifts", type: "currency", defaultValue: 120, min: 0, step: "10" },
      { id: "brandDealsMonthly", label: "Monthly Brand / Shop Earnings", type: "currency", defaultValue: 800, min: 0, step: "50" },
    ],
    overview:
      "TikTok's Creator Rewards program pays per 1,000 *qualified* views (not total views)—specifically unique 5+ second For You feed views on original videos over one minute long. Modeling your qualified ratio keeps earnings forecasts grounded.",
    formulaExplanation:
      "Qualified Views = Total Views × Qualified Ratio%. Creator Rewards Payout = (Qualified Views / 1,000) × RPM. Total Monthly Revenue = Rewards Payout + LIVE Gifts + Brand Deals.",
    workedExample: {
      title: "2 Million Monthly Views with 45% Qualified Ratio",
      scenario: "2,000,000 views, 45% qualified (900,000), $0.65 RPM, $120 LIVE gifts, $800 brand deals.",
      inputsSummary: ["Total Views: 2,000,000", "Qualified: 900,000", "RPM: $0.65", "Gifts + Deals: $920"],
      outcomeSummary: "Creator Rewards: $585.00 | Total Monthly: $1,505.00 (Blend RPM: $0.29)",
      explanation: "900k qualified views at $0.65 RPM yield $585, bringing total monthly TikTok income to $1,505.",
    },
    faqs: [
      {
        question: "Why don't all TikTok views earn RPM payouts?",
        answer: "Videos under 1 minute, views from profile/following tabs, or viewers watching under 5 seconds are excluded from qualified view counts.",
      },
      {
        question: "What makes TikTok RPM higher?",
        answer: "Higher watch completion, search engagement, original high-retention storytelling, and Tier-1 viewer demographics generally increase Creator Rewards RPM.",
      },
    ],
    relatedSlugs: ["tiktok-shop-fee-calculator", "youtube-shorts-revenue-calculator", "sponsorship-rate-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "twitch-payout-calculator",
    name: "Twitch Subscription, Bits & Ad Payout Calculator",
    shortName: "Twitch Payout",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Calculate Twitch Tier 1/2/3 sub payouts (50/50 vs Partner Plus 60/40 & 70/30 splits), Bits ($0.01/Bit), ads, and payout thresholds.",
    seoTitle: "Twitch Payout Calculator — Subs, Bits & Partner Plus Splits",
    metaDescription:
      "Estimate monthly Twitch payouts across Tier 1, 2, and 3 subscriptions, 50/50 to 70/30 revenue splits, Bits cheers, and ad revenue.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Twitch settles payouts in USD with a $50 ACH/PayPal threshold ($100 for wire). Bits consistently pay $0.01 per Bit to Affiliates and Partners.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Sub Split & Bits Schedule",
    assumptionIds: ["twitch"],
    fields: [
      { id: "tier1Subs", label: "Tier 1 Paid & Prime Subs", type: "number", defaultValue: 180, min: 0, step: "1" },
      { id: "tier2Subs", label: "Tier 2 Subs", type: "number", defaultValue: 12, min: 0, step: "1" },
      { id: "tier3Subs", label: "Tier 3 Subs", type: "number", defaultValue: 4, min: 0, step: "1" },
      { id: "subPriceTier1", label: "Tier 1 Sub Price (Editable Regional)", type: "currency", defaultValue: 5.99, min: 0, step: "0.01" },
      { id: "subPriceTier2", label: "Tier 2 Sub Price", type: "currency", defaultValue: 9.99, min: 0, step: "0.01" },
      { id: "subPriceTier3", label: "Tier 3 Sub Price", type: "currency", defaultValue: 24.99, min: 0, step: "0.01" },
      { id: "storeDeductionPercent", label: "Est. Tax / Payment / App Store Cut (%)", type: "percent", defaultValue: 15, min: 0, max: 45, step: "1", helpText: "Twitch deducts VAT/payment/mobile app store fees prior to applying your 50%–70% sub split." },
      {
        id: "streamerSplit",
        label: "Subscription Revenue Split",
        type: "radio",
        defaultValue: "50",
        options: [
          { value: "50", label: "Standard (50/50)" },
          { value: "60", label: "Partner Plus (60/40)" },
          { value: "70", label: "Partner Plus (70/30)" },
        ],
      },
      { id: "monthlyBits", label: "Monthly Bits Cheered", type: "number", defaultValue: 25000, min: 0, step: "500" },
      { id: "adRevenueMonthly", label: "Monthly Twitch Ad Revenue", type: "currency", defaultValue: 140, min: 0, step: "5" },
    ],
    overview:
      "Twitch splits net subscription revenue (after regional VAT, payment processing, and iOS/Android app store fees) at 50/50 for standard Affiliates/Partners—or 60/40 and 70/30 for qualifying Partner Plus streamers—while Bits pay creators $0.01 per Bit directly.",
    formulaExplanation:
      "Net Sub Pool = Gross Subs × (1 - Payment/App Cut%). Streamer Sub Payout = Net Sub Pool × Split%. Total Payout = Sub Payout + (Bits × $0.01) + Ad Revenue.",
    workedExample: {
      title: "Partner Streamer with 196 Subscribers & 25k Bits",
      scenario: "180 Tier 1 ($5.99), 12 Tier 2 ($9.99), 4 Tier 3 ($24.99), 15% store/tax cut, 50/50 split, 25,000 Bits ($250), $140 ads.",
      inputsSummary: ["Gross Subs: $1,298.04", "Net Pool (-15%): $1,103.33", "50% Split: $551.67", "Bits + Ads: $390"],
      outcomeSummary: "Estimated Monthly Payout: $941.67 (Meets $50 ACH threshold)",
      explanation: "After deductions and the 50/50 split, subs pay $551.67, plus $250 from Bits and $140 from ads.",
    },
    faqs: [
      {
        question: "Why does a $5.99 sub not pay $3.00 exactly?",
        answer: "Twitch splits *net* subscription revenue after deducting regional VAT/sales tax, payment processing fees, and ~30% mobile app store commissions on mobile subscriptions.",
      },
      {
        question: "Do Affiliates earn $0.01 per Bit?",
        answer: "Yes. Both Twitch Affiliates and Partners earn $0.01 per Bit cheered in chat because Twitch collects its margin upfront when viewers purchase Bits.",
      },
    ],
    relatedSlugs: ["youtube-rpm-calculator", "sponsorship-rate-calculator", "gumroad-fee-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "affiliate-commission-calculator",
    name: "Affiliate Marketing Commission & EPC Calculator",
    shortName: "Affiliate Commission",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Project monthly affiliate income, Earnings Per Click (EPC), refund clawbacks, and traffic required for your revenue goal.",
    seoTitle: "Affiliate Commission & EPC Calculator — Clicks to Revenue",
    metaDescription:
      "Calculate affiliate marketing earnings, Earnings Per Click (EPC), return deductions, and monthly clicks needed to reach your income target.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Runs natively across USD, GBP, CAD, AUD, EUR, and INR.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Funnel Projection Model",
    assumptionIds: ["creator_benchmarks"],
    fields: [
      { id: "monthlyClicks", label: "Monthly Outbound Affiliate Clicks", type: "number", defaultValue: 8000, min: 0, step: "100" },
      { id: "conversionRatePercent", label: "Merchant Conversion Rate (%)", type: "percent", defaultValue: 3.0, min: 0, max: 50, step: "0.1" },
      { id: "averageOrderValue", label: "Average Order Value (AOV)", type: "currency", defaultValue: 85, min: 0, step: "1" },
      { id: "commissionRatePercent", label: "Affiliate Commission Rate (%)", type: "percent", defaultValue: 12, min: 0, max: 80, step: "0.5" },
      { id: "refundReturnRatePercent", label: "Refund / Canceled Order Rate (%)", type: "percent", defaultValue: 5, min: 0, max: 50, step: "0.5" },
      { id: "targetMonthlyIncome", label: "Target Monthly Affiliate Income", type: "currency", defaultValue: 2000, min: 0, step: "50" },
    ],
    overview:
      "Comparing affiliate offers solely on headline percentage is misleading: a 30% commission on a 0.5% converting page earns less per click than a 10% SaaS or high-intent e-commerce link converting at 4%. Modeling Earnings Per Click (EPC) makes program comparisons effortless.",
    formulaExplanation:
      "Orders = Clicks × Conversion%. Net Commission = Orders × AOV × Commission% × (1 - Refund%). EPC = Net Commission / Clicks.",
    workedExample: {
      title: "8,000 Monthly Review Blog / YouTube Clicks",
      scenario: "8,000 clicks, 3% conversion (240 orders), $85 AOV, 12% commission, 5% return clawback.",
      inputsSummary: ["Gross Partner Sales: $20,400", "Gross Commission (12%): $2,448", "Refund Clawback (5%): -$122.40"],
      outcomeSummary: "Net Commission: $2,325.60/mo | EPC: $0.29 | Clicks for $2k: 6,880/mo",
      explanation: "At $0.2907 EPC, 8,000 monthly clicks generate $2,325.60 net affiliate income.",
    },
    faqs: [
      {
        question: "What is EPC (Earnings Per Click) and why does it matter?",
        answer: "EPC measures how much revenue each outbound affiliate click produces on average. Knowing your EPC lets you compare different partner programs or evaluate paid traffic profitability.",
      },
      {
        question: "How long is a typical affiliate attribution cookie?",
        answer: "Amazon Associates uses a 24-hour cookie window, whereas SaaS and direct Shopify affiliate programs commonly offer 30- to 90-day attribution.",
      },
    ],
    relatedSlugs: ["tiktok-shop-fee-calculator", "youtube-rpm-calculator", "newsletter-revenue-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "podcast-sponsorship-calculator",
    name: "Podcast Sponsorship Ad Revenue Calculator",
    shortName: "Podcast Sponsorship",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Calculate episode and monthly podcast ad revenue across pre-roll, mid-roll, and post-roll CPM slots minus network commissions.",
    seoTitle: "Podcast Sponsorship Revenue Calculator — Pre, Mid & Post-Roll CPM",
    metaDescription:
      "Calculate per-episode and monthly podcast sponsorship income from downloads, pre-roll/mid-roll/post-roll CPMs, and network agency fees.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Podcast CPM defaults ($18 pre-roll, $25 mid-roll, $12 post-roll) are customizable industry benchmarks.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "IAB Download CPM Model",
    assumptionIds: ["creator_benchmarks"],
    fields: [
      { id: "downloadsPerEpisode", label: "30-Day Downloads Per Episode", type: "number", defaultValue: 12000, min: 0, step: "250" },
      { id: "episodesPerMonth", label: "Episodes Published / Month", type: "number", defaultValue: 4, min: 1, max: 31, step: "1", allowZero: false },
      { id: "preRollCpm", label: "Pre-Roll CPM", type: "currency", defaultValue: 18, min: 0, step: "1" },
      { id: "preRollSlots", label: "Pre-Roll Slots / Episode", type: "number", defaultValue: 1, min: 0, max: 5, step: "1" },
      { id: "midRollCpm", label: "Mid-Roll CPM", type: "currency", defaultValue: 25, min: 0, step: "1" },
      { id: "midRollSlots", label: "Mid-Roll Slots / Episode", type: "number", defaultValue: 2, min: 0, max: 5, step: "1" },
      { id: "postRollCpm", label: "Post-Roll CPM", type: "currency", defaultValue: 12, min: 0, step: "1" },
      { id: "postRollSlots", label: "Post-Roll Slots / Episode", type: "number", defaultValue: 0, min: 0, max: 5, step: "1" },
      { id: "agencyCommissionPercent", label: "Ad Network / Agency Cut (%)", type: "percent", defaultValue: 20, min: 0, max: 60, step: "1" },
    ],
    overview:
      "Podcast sponsors typically buy ad inventory based on IAB-certified 30-day downloads per episode. Mid-roll host-read placements earn higher CPMs than pre-roll or post-roll spots because listener engagement peaks mid-show.",
    formulaExplanation:
      "Episode Gross = (Downloads / 1,000) × (Pre CPM × Pre Slots + Mid CPM × Mid Slots + Post CPM × Post Slots). Monthly Net = Episode Gross × Episodes × (1 - Agency%).",
    workedExample: {
      title: "Weekly Show Averaging 12,000 Downloads/Episode",
      scenario: "12k downloads, 4 episodes/mo, 1 pre-roll ($18), 2 mid-rolls ($25), 20% ad network fee.",
      inputsSummary: ["Per Ep Gross: 12 × ($18 + $50) = $816", "Monthly Gross: $3,264", "Network (20%): -$652.80"],
      outcomeSummary: "Net Monthly Podcast Revenue: $2,611.20 ($652.80 net/episode)",
      explanation: "Selling 1 pre-roll and 2 mid-rolls totals $816 gross per episode, or $2,611.20/month net after a 20% ad sales network cut.",
    },
    faqs: [
      {
        question: "Do video podcasts earn extra beyond audio CPMs?",
        answer: "Yes. Shows with strong YouTube video views often bundle YouTube watch views separately or negotiate blended multi-platform sponsorship packages.",
      },
      {
        question: "What is a typical podcast ad agency commission?",
        answer: "Podcast ad networks and booking agencies commonly take 15%–30% commission in exchange for sourcing and contracting sponsors.",
      },
    ],
    relatedSlugs: ["sponsorship-rate-calculator", "newsletter-revenue-calculator", "youtube-rpm-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "newsletter-revenue-calculator",
    name: "Newsletter Paid Subscription & Sponsor Revenue Calculator",
    shortName: "Newsletter Revenue",
    category: "creator-economy",
    categoryLabel: "Creator Economy",
    tagline:
      "Combine paid reader subscriptions (after platform & Stripe fees) with open-rate sponsorship revenue for Substack, Beehiiv, and Kit creators.",
    seoTitle: "Newsletter Revenue Calculator — Paid Subs & Sponsor CPM",
    metaDescription:
      "Calculate monthly newsletter earnings from paid subscriptions (net of platform and card fees) plus issue sponsorships based on open rate.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Default 10% platform fee + 2.9% + $0.30 processing models Substack-style paid subscriptions (set Platform Fee to 0% for flat-fee SaaS tools like Beehiiv or Kit).",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Subs + Sponsor Model",
    assumptionIds: ["creator_benchmarks", "stripe"],
    fields: [
      { id: "totalSubscribers", label: "Total Email Subscribers", type: "number", defaultValue: 25000, min: 0, step: "250" },
      { id: "paidConversionPercent", label: "Paid Subscriber Conversion (%)", type: "percent", defaultValue: 2.0, min: 0, max: 50, step: "0.1" },
      { id: "monthlySubPrice", label: "Monthly Paid Subscription Price", type: "currency", defaultValue: 8, min: 0, step: "0.5" },
      { id: "platformFeePercent", label: "Newsletter Platform Revenue Share (%)", type: "percent", defaultValue: 10, min: 0, max: 30, step: "1", helpText: "E.g., 10% for Substack; enter 0% if using flat-fee software." },
      { id: "paymentFeePercent", label: "Payment Processing (%)", type: "percent", defaultValue: 2.9, min: 0, max: 15, step: "0.1" },
      { id: "paymentFixedPerSub", label: "Processing Fixed Fee / Sub", type: "currency", defaultValue: 0.3, min: 0, step: "0.01" },
      { id: "openRatePercent", label: "Average Unique Open Rate (%)", type: "percent", defaultValue: 42, min: 0, max: 100, step: "1" },
      { id: "sponsorsPerMonth", label: "Sponsored Sends / Month", type: "number", defaultValue: 4, min: 0, max: 31, step: "1" },
      { id: "sponsorCpm", label: "Sponsor CPM (per 1,000 opens)", type: "currency", defaultValue: 35, min: 0, step: "1" },
    ],
    overview:
      "Modern newsletters monetize through two compounding engines: high-retention paid memberships and native sponsorships priced on verified unique opens. Modeling platform percentages alongside Stripe fixed fees reveals true recurring margin.",
    formulaExplanation:
      "Paid Subs = Subscribers × Paid%. Net Subs = Gross Subs - Platform Fee - Processing Fees. Sponsor Revenue = (Subscribers × Open% / 1,000) × Sponsor CPM × Sends/Mo.",
    workedExample: {
      title: "25,000-Subscriber Industry Newsletter",
      scenario: "25k readers, 2% paid (500 subs @ $8), 10% platform + (2.9% + $0.30) Stripe, 42% open rate (10.5k opens), 4 sponsors @ $35 open CPM.",
      inputsSummary: ["Paid Gross: $4,000", "Sub Fees: $666", "Net Subs: $3,334", "4 Sponsors: $1,470"],
      outcomeSummary: "Total Net Monthly Newsletter Revenue: $4,804.00 ($57,648/yr)",
      explanation: "500 paid subscribers net $3,334 after platform and card fees, and 4 weekly sponsor placements add $1,470.",
    },
    faqs: [
      {
        question: "How much difference does a 10% platform revenue share make?",
        answer: "At $4,000/month in paid subscriptions, a 10% platform cut costs $400/month ($4,800/year)—making flat-fee platforms attractive once paid volume scales.",
      },
      {
        question: "Do sponsors price on total list size or unique opens?",
        answer: "B2B and creator sponsorships increasingly price on unique opens ($25–$60+ CPM per 1k opens) rather than raw list counts.",
      },
    ],
    relatedSlugs: ["recurring-revenue-calculator", "gumroad-fee-calculator", "podcast-sponsorship-calculator"],
    lastUpdated: "2026-12-16",
  },
];
