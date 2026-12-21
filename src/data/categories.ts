import type { CategorySlug } from "@/lib/types";

export interface CategoryMeta {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  iconName: "ShoppingBag" | "Briefcase" | "Clapperboard" | "Cpu" | "TrendingUp";
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "ecommerce",
    name: "E-commerce & Marketplaces",
    shortName: "E-commerce",
    description:
      "Calculate marketplace commissions, payment processing, print-on-demand costs, fulfillment fees, and real net profit margins.",
    iconName: "ShoppingBag",
  },
  {
    slug: "freelancing-payments",
    name: "Freelancing & Global Payments",
    shortName: "Freelancing & Payments",
    description:
      "Compare processor fees, FX conversion spreads, platform service cuts, invoice gross-ups, hourly rates, and tax buffers.",
    iconName: "Briefcase",
  },
  {
    slug: "creator-economy",
    name: "Creator Economy & Media",
    shortName: "Creator Economy",
    description:
      "Estimate YouTube RPM, Shorts pools, TikTok rewards, Twitch splits, sponsorships, UGC licensing, podcasts, and newsletters.",
    iconName: "Clapperboard",
  },
  {
    slug: "ai-technology",
    name: "AI & Technology APIs",
    shortName: "AI & Tech",
    description:
      "Model LLM token inference costs, prompt caching discounts, batch API savings, and image generation API unit economics.",
    iconName: "Cpu",
  },
  {
    slug: "business-profit",
    name: "Business, Tax & Profit",
    shortName: "Business & Profit",
    description:
      "Analyze gross and net margins, markup, break-even volume, sales tax, VAT, GST, stacked discounts, CAC, and recurring revenue.",
    iconName: "TrendingUp",
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.slug, c])
) as Record<CategorySlug, CategoryMeta>;
