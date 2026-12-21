# CreatorCalc — Complete Global Calculator Platform

**CreatorCalc** is a production-ready Next.js App Router + TypeScript + Tailwind CSS platform featuring **50 working financial, marketplace, freelance payment, creator economy, AI API, and business profit calculators** with separated external fee assumptions, automated unit tests, SEO routes, and Google AdSense integration readiness.

---

## Highlights

- **50 Interactive Calculators across 5 Categories:**
  - **E-commerce (15):** Etsy, eBay, Amazon FBA, Shopify, TikTok Shop, Walmart Marketplace, Depop, Poshmark, Mercari, WooCommerce, Printify, Printful, Redbubble, Gumroad, Digital Product Profit.
  - **Freelancing & Payments (10):** Stripe, PayPal, Wise, Payoneer, Upwork, Fiverr, Freelance Hourly Rate, Reverse Payment Fee, International Transfer, Freelance Tax Buffer.
  - **Creator Economy (10):** YouTube RPM, YouTube Shorts, Sponsorship Rate, UGC Pricing, Instagram Engagement, TikTok Earnings, Twitch Payout, Affiliate Commission, Podcast Sponsorship, Newsletter Revenue.
  - **AI & Technology (5):** OpenAI API Cost, Gemini API Cost, Claude API Cost, Token Cost, Image Generation Cost.
  - **Business & Profit (10):** Profit Margin, Markup, Break-even, Sales Tax, VAT, GST, Discount, Revenue Forecast, Customer Acquisition Cost, Recurring Revenue.
- **Global Currencies (`USD`, `GBP`, `CAD`, `AUD`, `EUR`, `INR`):** Formats natively with `Intl.NumberFormat` without silently applying unverified currency conversion rates to platform fees.
- **Separated Pricing Assumptions (`src/data/assumptions.ts` & `src/data/pricing-config.ts`):** Every external fee assumption includes region context, effective schedule, verification date, and direct official documentation link.
- **Full SEO & Structured Data:** Unique titles, meta descriptions, canonical URLs, Open Graph tags, `WebApplication` / `BreadcrumbList` / `FAQPage` JSON-LD, `/sitemap.xml`, and `/robots.txt`.
- **Light & Dark Themes:** System-default `color-scheme` support with FOUC prevention and accessible header override toggle.

---

## Local Development

### Prerequisites
- **Node.js 20+** (tested with Node 24)
- **npm 10+**

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Local Environment Variables (Optional)
Copy `.env.example` to `.env.local` if you want to customize `NEXT_PUBLIC_SITE_URL` locally:
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### 4. Run Automated Tests, TypeScript Check & Production Build
```bash
npm test
npm run typecheck
npm run lint
npm run build
```

---

## Environment Variables

| Variable | Required | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Recommended in production | Canonical domain used in `sitemap.xml`, `robots.txt`, canonical links, and JSON-LD (e.g. `https://yourdomain.com`). |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` | After AdSense approval | Your verified Google AdSense publisher ID (`ca-pub-xxxxxxxxxxxxxxxx`). Leave empty before approval. |
| `NEXT_PUBLIC_ADSENSE_SLOT_ABOVE` | Optional | AdSense responsive ad unit ID for the placement above each calculator. |
| `NEXT_PUBLIC_ADSENSE_SLOT_BELOW_RESULT` | Optional | AdSense responsive ad unit ID below the calculator result card. |
| `NEXT_PUBLIC_ADSENSE_SLOT_CONTENT` | Optional | AdSense responsive ad unit ID for in-content / homepage placements. |

---

## Deployment to GitHub & Vercel

1. **Review Owner Information Pages Before Deploying:**
   - Update `[OWNER REVIEW REQUIRED]` sections in:
     - `src/app/about/page.tsx`
     - `src/app/contact/page.tsx`
     - `src/app/privacy-policy/page.tsx`
     - `src/app/terms/page.tsx`
     - `src/app/disclaimer/page.tsx`
2. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial CreatorCalc 50-calculator production release"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/creatorcalc.git
   git push -u origin main
   ```
3. **Deploy on Vercel:**
   - Log in to [Vercel](https://vercel.com/) → **Add New Project** → import your GitHub repository.
   - Framework preset is auto-detected as **Next.js**.
   - Add `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in **Project Settings → Environment Variables**.
   - Click **Deploy**, then attach your custom `.com` domain under **Project Settings → Domains**.

---

## Google Search Console Setup

1. Open [Google Search Console](https://search.google.com/search-console) and add a **Domain** or **URL Prefix** property for your production domain.
2. Verify domain ownership via the DNS TXT record provided by Google at your domain registrar.
3. Navigate to **Indexing → Sitemaps** and submit:
   ```
   https://yourdomain.com/sitemap.xml
   ```
4. Verify that `/robots.txt` is reachable and allows crawling, and monitor **Pages** indexing coverage over the following weeks.

---

## Google AdSense Preparation & Integration

CreatorCalc keeps all ad slot components (`src/components/AdSlot.tsx`) visually separated from calculator controls and never renders fake ads or misleading prompts.

**Important:** Submitting a site does not guarantee Google AdSense approval. Ensure all placeholder legal/contact disclosures are completed with real verified details and your custom domain is live, indexed, and receiving organic visitors before applying.

### Steps After Approval:
1. Log in to [Google AdSense](https://www.google.com/adsense/), add your custom domain, and copy your publisher ID (`ca-pub-xxxxxxxxxxxxxxxx`).
2. Create up to 3 responsive **Display Ad** units inside AdSense and note their numeric slot IDs.
3. Add these environment variables in Vercel (**Settings → Environment Variables**):
   - `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID=ca-pub-xxxxxxxxxxxxxxxx`
   - `NEXT_PUBLIC_ADSENSE_SLOT_ABOVE=1234567890`
   - `NEXT_PUBLIC_ADSENSE_SLOT_BELOW_RESULT=2345678901`
   - `NEXT_PUBLIC_ADSENSE_SLOT_CONTENT=3456789012`
4. Optional (`ads.txt`): Create `public/ads.txt` containing the exact `google.com, pub-xxxxxxxxxxxxxxxx, DIRECT, f08c47fec0942fa0` line provided by your AdSense dashboard.
5. Redeploy on Vercel so `src/app/layout.tsx` loads the verified AdSense script and `AdSlot` components activate.
