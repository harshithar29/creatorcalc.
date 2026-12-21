import type { CalculatorGuide } from "@/lib/types";

export const CREATOR_GUIDES: Record<string, CalculatorGuide> = {
  "youtube-rpm-calculator": {
    deepDive: [
      "YouTube monetization hinges on Revenue Per Mille (RPM)—the actual cash a channel keeps per 1,000 total video views after YouTube retains its 45% Watch Page share and counts non-monetized playback alongside ad impressions. Because advertiser bids vary dramatically across verticals, an educational software tutorial or B2B personal-finance channel can easily earn $10–$20+ RPM while broad entertainment vlogs average $1.50–$3.50 RPM for the exact same view count.",
      "Combining AdSense estimates with brand integrations and channel memberships (where YouTube retains roughly 30% on web purchases) paints a realistic multi-stream P&L. Using the Reverse Daily Views output also lets creators translate monthly revenue goals directly into concrete publishing and CTR targets.",
    ],
    howToUseSteps: [
      "Click a niche benchmark preset (Entertainment, Tech, or Finance/B2B) or enter your exact historical RPM from YouTube Studio Analytics.",
      "Enter your channel's Daily Long-Form Views alongside expected Monthly Brand Sponsorships and Gross Channel Memberships.",
      "Adjust YouTube Membership Cut (%) (30% standard web cut, though iOS app purchases also deduct Apple fees first) if memberships form a large share.",
      "Review Monthly Total Income alongside the Reverse Views Goal required to generate your target AdSense payout alone.",
    ],
    pitfallsAndTips: [
      "Never mistake CPM (what advertisers pay per 1,000 monetized ad views) for RPM (your net payout per 1,000 total views)—RPM is always noticeably lower.",
      "Long-form videos exceeding 8 minutes unlock mid-roll ad placement slots, frequently increasing video RPM by 35%–80% without harming watch time when placed cleanly.",
      "Expect sharp Q1 (January–February) RPM dips of 30%–50% compared to Q4 holiday advertiser spending; plan annual savings around seasonal swings.",
      "Audience country mix drives payout gaps—US, UK, Canadian, and Australian viewers consistently generate multi-fold higher RPMs than developing ad markets.",
    ],
    extraFaqs: [
      {
        question: "Do YouTube Premium watch-time payouts count inside RPM?",
        answer:
          "Yes. YouTube Studio's reported RPM combines Watch Page ad share plus YouTube Premium member watch-time revenue divided by total views.",
      },
      {
        question: "Are YouTube earnings paid in USD or local currency?",
        answer:
          "YouTube reports analytics in your selected display currency while AdSense settles payments via wire or EFT according to your AdSense account country settings.",
      },
    ],
  },
  "youtube-shorts-revenue-calculator": {
    deepDive: [
      "YouTube Shorts monetization splits pooled feed advertising differently from traditional long-form Watch Page ads. Rather than attaching pre-roll ads to an individual creator's video, YouTube pools Shorts feed ad dollars across regions monthly, deducts music publishing costs proportional to licensed audio tracks used, and allocates 45% of the remaining creator pool by each channel's share of total engaged Shorts views.",
      "Because commercial revenue is pooled across short vertical clips, Shorts RPM frequently sits in the $0.03–$0.12 range per 1,000 engaged views. Modeling exact volume targets makes clear why Shorts excel at top-of-funnel subscriber growth and brand sponsorships rather than relying solely on direct ad payouts.",
    ],
    howToUseSteps: [
      "Enter your channel's Monthly Engaged Shorts Views from YouTube Studio (note: YouTube counts engaged Shorts views for Creator Pool splits).",
      "Input your observed Shorts RPM per 1,000 views (adjusting from $0.06 default to match your exact analytics dashboard).",
      "Toggle Uses Licensed Commercial Music Tracks so you keep pool music deduction impacts in mind when comparing original audio vs licensed hits.",
      "Enter your Target Monthly Payout to compute how many monthly Shorts views that goal requires from ads alone.",
    ],
    pitfallsAndTips: [
      "Avoid projecting long-form Watch Page RPM ($3–$15) onto Shorts views—overestimating Shorts RPM by 20× is the most common creator forecast mistake.",
      "Using original audio, sound effects, or license-free music tracks avoids unnecessary pool music publishing deductions when commercial songs aren't essential.",
      "Bridge high-reach Shorts viewers into 8+ minute long-form uploads via Related Video links so views compound at higher Watch Page RPMs.",
      "Track viewer country demographics; US/UK Shorts audiences pay substantially more per million views than global meme compilations.",
    ],
    extraFaqs: [
      {
        question: "How much does 10 million YouTube Shorts views typically pay?",
        answer:
          "At an illustrative $0.06 Shorts RPM, 10 million engaged Shorts views yields roughly $600 ($60 per million), though actual payouts vary widely by audience geography.",
      },
      {
        question: "Do Shorts views count toward YouTube Partner Program eligibility?",
        answer:
          "Yes—channels can qualify for YPP with 1,000 subscribers and 10 million valid public Shorts views in 90 days (or 4,000 long-form watch hours in 12 months).",
      },
    ],
  },
  "sponsorship-rate-calculator": {
    deepDive: [
      "Experienced brand partnerships managers rarely quote creator integrations purely from vanity subscriber or follower counts, because inactive accounts and shifting algorithms break the link between subscribers and actual impressions. Instead, brands price YouTube, TikTok, and Instagram integrations around expected views (commonly the median of your last 10 non-viral uploads) multiplied by niche CPM.",
      "Beyond the base 60–90 second mention or dedicated video rate, two commercial clauses heavily drive true deal value: Paid Ad Usage Rights (allowing the sponsor to boost your video as a paid ad across Meta, TikTok, or YouTube) and Category Exclusivity (blocking you from partnering with rival brands for 30–180 days). Pricing each add-on cleanly protects your earning potential.",
    ],
    howToUseSteps: [
      "Compute the median views across your last 10 organic uploads (excluding massive outliers) and enter that into Expected Views.",
      "Set Niche Base CPM Rate ($15–$25 general lifestyle; $30–$60+ finance, software, B2B, or SaaS) and select Integration Format (Mention, 60–90s Integration, or Full Video).",
      "Adjust Audience Loyalty Multiplier based on link-click conversion history, comment depth, and audience purchasing power.",
      "Add Paid Ad Usage Rights (%) and Category Exclusivity (%) to view Suggested Quote, Floor Minimum, and Opening Negotiation Anchor.",
    ],
    pitfallsAndTips: [
      "Never grant 'perpetual worldwide paid usage rights' inside a base sponsorship fee—time-box paid usage strictly to 30, 60, or 90 days.",
      "Always quote roughly 20%–25% above your true floor rate so brand agency procurement teams have room to negotiate without undercutting your minimum.",
      "Define Category Exclusivity narrowly (for instance, 'no competing VPN brands for 30 days' rather than 'no software companies').",
      "Check agency payment net terms (Net-30 or Net-60) and invoice via bank transfer or Wise where possible to keep 2.9%–3.5% card fees off $2,000+ sponsorships.",
    ],
    extraFaqs: [
      {
        question: "Should nano or micro-creators charge purely by CPM?",
        answer:
          "Smaller creators with highly targeted 5,000–15,000 view niches often set a flat production minimum floor ($300–$800+) because filming, editing, and revisions still require fixed hours.",
      },
      {
        question: "Should affiliates or promo code bonuses replace flat fees?",
        answer:
          "In most B2C integrations, keep a guaranteed flat base fee covering production and media value, treating affiliate commissions strictly as performance upside.",
      },
    ],
  },
  "ugc-pricing-calculator": {
    deepDive: [
      "User-Generated Content (UGC) is creative ad production rather than influencer audience rental—meaning brands pay you to shoot, script, and edit high-converting direct-response videos they run from their own ad accounts. Even creators with tiny personal followings earn strong retainers when deliverables are structured professionally like a boutique creative studio.",
      "Bundling three modular components—Base Video Concepts, alternate 3-second Opening Hook Variations (which performance media buyers test constantly on Meta and TikTok), and commercial licensing terms (Raw Footage Buyout, Monthly Ad Usage Rights, and Creator Handle Whitelisting/Spark Ads)—turns $150 single videos into $1,200–$2,500 commercial packages.",
    ],
    howToUseSteps: [
      "Enter your Base Production Rate per core concept video and the number of Core Concept Videos in the client brief.",
      "Add Extra Hook / CTA Variations and Price Per Hook Variation—recording 3 opening hooks takes minutes on set while giving the brand 3× testable ad creatives.",
      "Set Raw Footage Buyout (%) if the client wants unedited B-roll clips to remix internally.",
      "Input Paid Ad Usage License Duration (Months), Monthly Usage Fee (%), and Whitelisting / Spark Ads Fee (%) to generate an itemized quote.",
    ],
    pitfallsAndTips: [
      "Never deliver raw unwatermarked footage or project source files for free—raw footage lets an agency cut dozens of future ads without booking you again.",
      "Always include one round of reasonable revision edits (such as text timing or caption tweaks) in writing, billing full reshoots separately unless you missed the approved script.",
      "Separate organic posting rights from paid ad spending rights; organic-only UGC usage costs much less than licensing creative for $50,000/month Meta ad campaigns.",
      "Request 50% upfront payment prior to filming and 50% upon watermarked approval before delivering final 4K clean exports.",
    ],
    extraFaqs: [
      {
        question: "How much should a beginner UGC creator charge per video?",
        answer:
          "Many entry-level creators start around $150–$250 per standalone concept video, raising rates as they document ROAS, hook retention rates, and portfolio proof.",
      },
      {
        question: "What is the difference between Whitelisting and Paid Usage Rights?",
        answer:
          "Paid Usage lets the brand run your video from their own brand ad handle; Whitelisting (Spark Ads / Partnership Ads) links your personal creator profile handle to run ads with social proof.",
      },
    ],
  },
  "instagram-engagement-calculator": {
    deepDive: [
      "Basic social analytics calculators sum only likes and comments, overlooking the two signals modern Instagram algorithms and performance sponsors care most about: Saves and DM Shares. When users bookmark an infographic carousel or DM a tutorial Reel to a colleague, conversion intent far exceeds passive double-tap scrolling.",
      "Evaluating Engagement Rate by Followers (ERF) alongside Engagement Rate by Reach (ERR) creates a much fairer brand media-kit story—especially as Reels frequently reach non-followers well beyond your current follower count or conversely experience temporary follower-feed throttling.",
    ],
    howToUseSteps: [
      "Enter your current Total Followers from your Instagram profile.",
      "Average your Likes, Comments, Saves, and Shares across your last 9–12 non-pinned posts from Instagram Professional Dashboard Insights.",
      "Enter your Average Post Reach (if tracking Reels or non-follower discovery) to compute Reach-based engagement separately.",
      "Inspect Total Engagement Rate, Likes+Comments-only comparison rate, and Engagement Rate by Reach for sponsor reporting.",
    ],
    pitfallsAndTips: [
      "Exclude one outlier viral Reel (e.g., 50× normal reach) when reporting typical campaign performance to sponsors, or quote median metrics honestly.",
      "Accounts under 10,000 followers typically show higher engagement percentages (4%–8%+) than mega accounts (0.8%–2.5%), so benchmark strictly inside your follower bracket.",
      "Low engagement rate paired with high Reach often signals broad non-converting entertainment reach rather than niche buyer trust.",
      "Pair screenshots of Saves per post inside your sponsor media kit whenever selling SaaS, templates, or educational offers.",
    ],
    extraFaqs: [
      {
        question: "Is Engagement Rate by Followers or by Reach better for sponsors?",
        answer:
          "Both serve different roles: ER by Followers benchmarks community health on your page, while ER by Reach evaluates creative resonance among everyone who actually saw the post.",
      },
      {
        question: "Should Instagram Stories views be included in this calculation?",
        answer:
          "No—keep feed Reels and Carousels separate from Story link-tap/reply rates so metrics match industry-standard media-kit reporting.",
      },
    ],
  },
  "tiktok-earnings-calculator": {
    deepDive: [
      "TikTok's Creator Rewards program replaced the older low-paying Creator Fund with higher RPM rates tied strictly to original videos longer than one minute—but with a crucial qualifier most beginners overlook. TikTok pays strictly on *qualified views*: unique For You feed plays lasting at least five seconds, filtering out short replays, Following-tab views, and quick swipes.",
      "Because qualified view ratios typically hover between 35% and 65% of headline profile views, modeling both Qualified View Ratio and Qualified RPM alongside LIVE creator gifts and TikTok Shop or brand sponsorships turns viral view numbers into grounded cash expectations.",
    ],
    howToUseSteps: [
      "Input your channel's Total Monthly Views across eligible 1+ minute original videos.",
      "Pull your exact Qualified Views percentage from TikTok Studio Creator Rewards analytics (45% is a realistic starting baseline).",
      "Enter your observed Qualified RPM (typically $0.35–$1.20+ depending on audience geography and topic retention).",
      "Add Monthly Net LIVE Gifts and Brand Deal / TikTok Shop affiliate income to view blended total monthly TikTok revenue.",
    ],
    pitfallsAndTips: [
      "Videos shorter than 60 seconds earn $0 in Creator Rewards directly—reserve sub-30-second clips for TikTok Shop tags or top-of-funnel audience building.",
      "Never assume 2 million total profile views equal 2 million paid RPM views; verify your qualified ratio inside Creator Rewards analytics.",
      "Focus on the first 5 seconds of retention and completion rates, since TikTok weighs search value, originality, and watch duration heavily when computing RPM.",
      "Pair TikTok content with off-platform revenue (email newsletter, YouTube migration, digital downloads) so algorithm shifts don't wipe out income overnight.",
    ],
    extraFaqs: [
      {
        question: "Do replays by the same viewer count as multiple qualified views?",
        answer:
          "No. Under Creator Rewards rules, qualified views count unique For You feed views lasting 5+ seconds rather than looped repeat plays from the same viewer.",
      },
      {
        question: "Why does TikTok LIVE Gift income appear smaller than coin value?",
        answer:
          "TikTok retains a substantial platform share when viewers send virtual gifts/diamonds, so enter only your expected *net* cash-out value into Monthly Net LIVE Gifts.",
      },
    ],
  },
  "twitch-payout-calculator": {
    deepDive: [
      "Twitch Affiliate and Partner payouts frequently confuse new streamers because a $5.99 Tier 1 subscription does not turn into a clean $3.00 bank payout. Twitch applies its 50/50 standard revenue split (or 60/40 and 70/30 for eligible Partner Plus broadcasters) strictly to *net* subscription revenue after deducting regional sales tax/VAT, payment processor fees, and up to ~30% Apple/Google app store commissions on mobile app subscriptions.",
      "Bits Cheers work much more predictably: because Twitch collects its margin upfront when viewers buy Bit bundles, every Bit cheered in stream chat reliably pays the broadcaster $0.01 ($10 per 1,000 Bits). Checking combined sub, Bits, and pre-roll/mid-roll ad totals confirms whether you clear Twitch's monthly payout minimum cleanly.",
    ],
    howToUseSteps: [
      "Enter your active Tier 1, Tier 2, and Tier 3 paid and Prime subscriber counts along with your regional sub prices.",
      "Adjust Est. Tax / Payment / App Store Cut (%) (15% models a realistic mix of desktop web and iOS/Android mobile app subscriptions).",
      "Select your Subscription Revenue Split: Standard (50/50), Partner Plus (60/40), or Partner Plus (70/30).",
      "Add Monthly Bits Cheered ($0.01/Bit) and Monthly Twitch Ad Revenue to inspect total estimated monthly payout against Twitch's $50 ACH/PayPal threshold.",
    ],
    pitfallsAndTips: [
      "Encourage viewers during live calls-to-action to subscribe via desktop web browser rather than mobile iOS/Android apps so 30% app store cuts don't shrink net sub revenue.",
      "Remember Prime Gaming subscriptions count toward Tier 1 payouts without incurring mobile app store cuts in most regions.",
      "Partner Plus 60/40 and 70/30 splits depend on maintaining consecutive monthly Plus Point thresholds from recurring paid subscriptions (excluding Prime and gift subs where rules dictate).",
      "Verify international tax treaty documentation (W-8BEN / tax interview) inside Twitch Onboarding so default 30% US backup tax withholding isn't triggered.",
    ],
    extraFaqs: [
      {
        question: "How much do streamers make from 10,000 Bits on Twitch?",
        answer:
          "At $0.01 per Bit paid to the streamer, 10,000 Bits cheered in chat equals exactly $100.00 before your personal income taxes.",
      },
      {
        question: "What is Twitch's minimum payout threshold?",
        answer:
          "For most supported countries using ACH direct deposit, PayPal, or local bank transfer, Twitch pays out once accrued balance reaches $50 ($100 for wire transfers).",
      },
    ],
  },
  "affiliate-commission-calculator": {
    deepDive: [
      "Headline affiliate commission percentages—such as '40% recurring commission!' vs '8% product bounty'—mean nothing on their own without knowing merchant conversion rate, Average Order Value (AOV), and refund clawbacks. An affiliate offer paying 40% on a poorly converting $20 landing page earns far less per visitor than a 10% software recommendation converting 4% of qualified clicks at a $150 cart value.",
      "Converting any affiliate funnel into Earnings Per Click (EPC) gives creators, bloggers, and YouTube reviewers an apples-to-apples efficiency yardstick across Amazon Associates, SaaS partner networks, and Impact/PartnerStack programs—and shows the exact monthly click volume needed to hit income targets.",
    ],
    howToUseSteps: [
      "Input your Monthly Outbound Affiliate Clicks (from Bitly, Pretty Links, or your affiliate network click report).",
      "Enter the Merchant Conversion Rate (%) (typically 1.5%–5% for high-intent 'best X vs Y' reviews) and Average Order Value (AOV).",
      "Set the Affiliate Commission Rate (%) and expected Refund / Canceled Order Rate (%) (commonly 3%–8% in retail).",
      "Review Net Monthly Commission, Earnings Per Click (EPC), and Monthly Clicks Needed to achieve your target affiliate revenue.",
    ],
    pitfallsAndTips: [
      "Do not test affiliate programs with short 24-hour cookies on high-consideration B2B purchases that take buyers 2 weeks to approve.",
      "Always track outbound click CTR from tutorial pages and video descriptions; improving link placement and callouts often doubles revenue faster than chasing 2× more views.",
      "Watch out for affiliate terms capping single-item bounties or disqualifying coupon-extension hijacked checkouts.",
      "Negotiate higher private commission tiers (e.g., jumping from 10% to 18%–25%) directly with partner managers once you consistently drive 30+ monthly sales.",
    ],
    extraFaqs: [
      {
        question: "What counts as a strong affiliate Earnings Per Click (EPC)?",
        answer:
          "Broad retail programs often see $0.08–$0.25 EPC, while targeted B2B SaaS, hosting, or financial review links frequently clear $0.50–$2.50+ EPC.",
      },
      {
        question: "Why do my confirmed commissions look lower than clicks × conversion?",
        answer:
          "Canceled orders, returned merchandise, out-of-cookie-window checkouts, and ad-blocker cookie stripping all cause clawbacks between pending and locked payouts.",
      },
    ],
  },
  "podcast-sponsorship-calculator": {
    deepDive: [
      "Podcast advertisers price host-read integrations almost universally using IAB-verified 30-day downloads per episode rather than raw RSS subscriber totals or legacy hit counts. Placements vary in buyer attention and pricing power: a 60-second host-read Mid-Roll ad embedded cleanly in the core episode narrative commands higher CPMs ($22–$40+) than brief Pre-Roll mentions ($15–$22) or end-of-show Post-Roll tags ($10–$15).",
      "When monetizing through podcast networks or ad sales agencies that sell your inventory, deducting their typical 15%–30% commission shows realistic take-home earnings per episode and per month—helping independent podcasters evaluate direct brand outreach vs agency representation.",
    ],
    howToUseSteps: [
      "Enter your verified 30-Day Downloads Per Episode from your podcast host (Buzzsprout, Transistor, Megaphone, Spotify for Podcasters) and Episodes Published / Month.",
      "Set CPM rates and ad slot counts across Pre-Roll, Mid-Roll, and Post-Roll placements.",
      "Enter your Ad Network / Booking Agency Cut (%) (set to 0% if you close sponsors directly, or 15%–30% if represented by a network).",
      "Inspect Gross Episode Inventory, Agency Fee deduction, and Net Monthly Podcast Revenue.",
    ],
    pitfallsAndTips: [
      "Never stack 4–5 ad reads inside a 20-minute episode; excessive ad density causes immediate skip behavior and undermines sponsor renewal rates.",
      "Host-read endorsements consistently command 30%–60% higher CPMs than programmatic dynamically inserted pre-recorded voiceovers.",
      "For high-trust B2B niche podcasts with 1,500–4,000 downloads/episode, flat episode sponsorship packages ($400–$1,000/episode) beat standard $25 CPM rates.",
      "Always track unique vanity URLs or promo codes for your first few sponsors so retention data justifies raising CPMs on renewal.",
    ],
    extraFaqs: [
      {
        question: "How many downloads do you need before podcast sponsors pay well?",
        answer:
          "Dynamic programmatic CPM networks typically look for 5,000–10,000+ downloads per episode, whereas direct-sold B2B niche shows often monetize cleanly around 1,000–2,500 loyal downloads.",
      },
      {
        question: "Why use 30-day downloads instead of lifetime downloads?",
        answer:
          "Most direct-response podcast insertion orders benchmark pricing strictly on downloads accrued within the first 30 days after episode release.",
      },
    ],
  },
  "newsletter-revenue-calculator": {
    deepDive: [
      "Email newsletters represent one of the most resilient digital assets because subscriber relationships sit outside social algorithm swings. Successful creators routinely stack two complementary monetization models: high-margin recurring Paid Subscriptions and issue-based Native Sponsorships priced on verified unique opens.",
      "Platform fee structure makes a major financial difference once paid subscriber revenue scales. All-in-one networks charging a 10% platform revenue share (Substack-style) cost very little at 20 subscribers, yet subtract $400/month ($4,800/year) on $4,000 monthly subscriptions—often making flat-fee email SaaS platforms far more profitable at scale.",
    ],
    howToUseSteps: [
      "Enter Total Email Subscribers and your realistic Paid Subscriber Conversion Rate (%) (1%–5% is typical for niche publications) alongside Monthly Sub Price.",
      "Set Newsletter Platform Revenue Share (%) (10% for Substack-style models or 0% for flat-fee SaaS ESPs like Beehiiv or Kit) and Stripe processing fees.",
      "Add your Average Unique Open Rate (%), Sponsored Sends / Month, and Sponsor CPM (per 1,000 unique opens).",
      "Review combined Net Monthly Revenue from both recurring paid memberships and issue sponsorships.",
    ],
    pitfallsAndTips: [
      "Double-check open rate hygiene after Apple Mail Privacy Protection (MPP) pre-fetches pixels—sponsors increasingly evaluate verified click counts alongside open rates.",
      "Pricing paid tiers at $8–$15/month (or $80–$120/year) shrinks fixed $0.30 Stripe processing drag compared to $3–$4 micro-subscriptions.",
      "Remember annual billing plans accelerate upfront cash flow while reducing monthly churn compared to month-to-month billing.",
      "Add secondary monetization rows like affiliate picks, job boards, or digital workshops directly into your long-term issue calendar.",
    ],
    extraFaqs: [
      {
        question: "Do newsletter sponsors pay per total subscriber or per unique open?",
        answer:
          "Most experienced newsletter sponsors price placements per 1,000 verified unique opens (typically $25–$60+ CPM depending on B2B vs consumer audience) rather than raw list size.",
      },
      {
        question: "When should a paid newsletter switch from a 10% share to a flat-fee ESP?",
        answer:
          "Compare 10% of your monthly paid revenue directly against flat ESP SaaS pricing; once monthly platform cuts pass ~$100–$150/month, flat-fee plans usually save money.",
      },
    ],
  },
};
