export type CurrencyCode = "USD" | "GBP" | "CAD" | "AUD" | "EUR" | "INR";

export type CategorySlug =
  | "ecommerce"
  | "freelancing-payments"
  | "creator-economy"
  | "ai-technology"
  | "business-profit";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  name: string;
  locale: string;
  decimals: number;
}

export interface ExternalAssumption {
  id: string;
  platform: string;
  region: string;
  effectiveDate: string;
  lastVerifiedDate: string;
  sourceLabel: string;
  sourceUrl: string;
  isEstimate: boolean;
  summary: string;
  caveat: string;
}

export interface CalculatorPreset {
  id: string;
  label: string;
  description?: string;
  currency?: CurrencyCode;
  values: Record<string, string | number | boolean>;
}

export type FieldType = "currency" | "percent" | "number" | "select" | "radio" | "checkbox";

export interface FieldOption {
  value: string;
  label: string;
}

export interface CalculatorField {
  id: string;
  label: string;
  type: FieldType;
  defaultValue: string | number | boolean;
  min?: number;
  max?: number;
  step?: string;
  unit?: string;
  helpText?: string;
  placeholder?: string;
  options?: FieldOption[];
  allowZero?: boolean;
  required?: boolean;
}

export interface BreakdownLine {
  label: string;
  value: string;
  type?: "credit" | "debit" | "neutral" | "total";
  note?: string;
}

export interface SecondaryMetric {
  label: string;
  value: string;
  sublabel?: string;
}

export interface ReverseResult {
  label: string;
  value: string;
  description: string;
}

export interface CalculationResult {
  valid: boolean;
  errors: Record<string, string>;
  primaryLabel: string;
  primaryValue: string;
  primarySubtext?: string;
  isEstimate: boolean;
  secondaryMetrics: SecondaryMetric[];
  breakdown: BreakdownLine[];
  reverseCalculation?: ReverseResult;
  notes: string[];
}

export interface WorkedExample {
  title: string;
  scenario: string;
  inputsSummary: string[];
  outcomeSummary: string;
  explanation: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CalculatorGuide {
  deepDive: string[];
  howToUseSteps: string[];
  pitfallsAndTips: string[];
  extraFaqs: FaqItem[];
}

export interface CalculatorDefinition {
  slug: string;
  name: string;
  shortName: string;
  category: CategorySlug;
  categoryLabel: string;
  tagline: string;
  seoTitle: string;
  metaDescription: string;
  popular?: boolean;
  recentlyUpdated?: boolean;
  supportsCurrencySelector: boolean;
  defaultCurrency: CurrencyCode;
  allowedCurrencies?: CurrencyCode[];
  currencyPolicyNote: string;
  isEstimateHeavy: boolean;
  isTaxRelated?: boolean;
  estimateBadgeLabel: string;
  assumptionIds: string[];
  presets?: CalculatorPreset[];
  fields: CalculatorField[];
  overview: string;
  formulaExplanation: string;
  workedExample: WorkedExample;
  faqs: FaqItem[];
  relatedSlugs: string[];
  lastUpdated: string;
}

export type CalculatorValues = Record<string, string | number | boolean>;

export type CalculatorComputeFn = (
  values: CalculatorValues,
  currency: CurrencyCode
) => CalculationResult;
