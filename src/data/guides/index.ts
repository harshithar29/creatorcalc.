import type { CalculatorGuide } from "@/lib/types";
import { AI_GUIDES } from "./ai";
import { BUSINESS_GUIDES } from "./business";
import { CREATOR_GUIDES } from "./creator";
import { ECOMMERCE_GUIDES } from "./ecommerce";
import { FREELANCE_GUIDES } from "./freelance";

export const ALL_CALCULATOR_GUIDES: Record<string, CalculatorGuide> = {
  ...ECOMMERCE_GUIDES,
  ...FREELANCE_GUIDES,
  ...CREATOR_GUIDES,
  ...AI_GUIDES,
  ...BUSINESS_GUIDES,
};

export function getCalculatorGuide(slug: string): CalculatorGuide | undefined {
  return ALL_CALCULATOR_GUIDES[slug];
}
