import { AI_MODEL_PRESETS } from "@/data/pricing-config";
import type { CalculatorDefinition } from "@/lib/types";

export const AI_CALCULATORS: CalculatorDefinition[] = [
  {
    slug: "openai-api-cost-calculator",
    name: "OpenAI API Token & Batch Cost Calculator",
    shortName: "OpenAI API Cost",
    category: "ai-technology",
    categoryLabel: "AI & Technology",
    tagline:
      "Calculate daily, monthly, and annual OpenAI API costs including cached input tokens, reasoning/output tokens, and 50% Batch API discounts.",
    seoTitle: "OpenAI API Cost Calculator — Input, Cached & Batch Pricing",
    metaDescription:
      "Estimate OpenAI API daily and monthly expenses across Budget, Balanced, and Flagship model tiers with prompt caching and 50% Batch API savings.",
    popular: true,
    recentlyUpdated: true,
    supportsCurrencySelector: false,
    defaultCurrency: "USD",
    allowedCurrencies: ["USD"],
    currencyPolicyNote:
      "OpenAI bills strictly in USD per 1 million tokens. Presets reflect 2026 reference tiers and all token prices remain directly editable.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "USD Token Schedule (Editable)",
    assumptionIds: ["openai_api"],
    presets: [
      {
        id: "openai-budget",
        label: "GPT-6 Luna / Budget ($0.10 in / $0.50 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.openai.budget.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.openai.budget.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.openai.budget.outputPerMillion,
        },
      },
      {
        id: "openai-balanced",
        label: "GPT-6.2 Sol / Balanced ($2.00 in / $10.00 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.openai.balanced.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.openai.balanced.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.openai.balanced.outputPerMillion,
        },
      },
      {
        id: "openai-flagship",
        label: "GPT-6 Astra / Flagship ($10.00 in / $50.00 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.openai.flagship.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.openai.flagship.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.openai.flagship.outputPerMillion,
        },
      },
    ],
    fields: [
      { id: "requestsPerDay", label: "API Requests / Day", type: "number", defaultValue: 5000, min: 0, step: "100" },
      { id: "avgInputTokens", label: "Average Input Tokens / Request", type: "number", defaultValue: 1800, min: 0, step: "50" },
      { id: "cachedSharePercent", label: "Cached Input Token Share (%)", type: "percent", defaultValue: 40, min: 0, max: 100, step: "5" },
      { id: "avgOutputTokens", label: "Average Output (incl. Reasoning) Tokens / Req", type: "number", defaultValue: 450, min: 0, step: "25" },
      { id: "inputCostPerMillion", label: "Input Rate ($ / 1M tokens)", type: "currency", defaultValue: 2.0, min: 0, step: "0.01" },
      { id: "cachedInputCostPerMillion", label: "Cached Input Rate ($ / 1M tokens)", type: "currency", defaultValue: 0.1, min: 0, step: "0.005" },
      { id: "outputCostPerMillion", label: "Output Rate ($ / 1M tokens)", type: "currency", defaultValue: 10.0, min: 0, step: "0.01" },
      { id: "useBatchApi", label: "Use Asynchronous Batch API (50% Discount)", type: "checkbox", defaultValue: false },
    ],
    overview:
      "Production LLM spending is frequently driven by two hidden multipliers: long repetitive system prompts (where prompt caching cuts input bills by 90%–95%) and internal reasoning tokens billed at the higher output token rate.",
    formulaExplanation:
      "Daily Cost = [(Uncached Input / 1M × Input Rate) + (Cached Input / 1M × Cached Rate) + (Output / 1M × Output Rate)] × (0.5 if Batch API else 1.0). Monthly = Daily × 30.",
    workedExample: {
      title: "5,000 Daily Support Copilot Calls (Balanced Tier)",
      scenario: "5,000 calls/day, 1,800 input tokens (40% cached), 450 output tokens, $2.00 in / $0.10 cached / $10.00 out.",
      inputsSummary: ["Uncached In: 5.4M/day ($10.80)", "Cached In: 3.6M/day ($0.36)", "Output: 2.25M/day ($22.50)"],
      outcomeSummary: "Daily: $33.66 | Monthly (30d): $1,009.80 ($0.00673/req)",
      explanation: "Output tokens generate $22.50/day of the $33.66 daily total, while 40% prompt caching trims input spend significantly.",
    },
    faqs: [
      {
        question: "Do reasoning tokens count toward output token costs?",
        answer: "Yes. On reasoning models, hidden thinking/reasoning tokens produced before the final reply are billed at the output token rate.",
      },
      {
        question: "When should I enable the 50% Batch API option?",
        answer: "Batch API works for non-real-time workloads such as nightly evaluations, document indexing, or bulk dataset enrichment where 24-hour turnaround is acceptable.",
      },
    ],
    relatedSlugs: ["gemini-api-cost-calculator", "claude-api-cost-calculator", "token-cost-calculator"],
    lastUpdated: "2026-12-21",
  },
  {
    slug: "gemini-api-cost-calculator",
    name: "Google Gemini API Cost Estimator",
    shortName: "Gemini API Cost",
    category: "ai-technology",
    categoryLabel: "AI & Technology",
    tagline:
      "Estimate Google Gemini API costs across Flash-Lite, Flash, and Pro Reasoning tiers with context caching and 50% Batch discounts.",
    seoTitle: "Gemini API Cost Calculator — Flash, Flash-Lite & Pro Pricing",
    metaDescription:
      "Calculate Google Gemini API token expenses per day, month, and year with context caching and Batch API savings.",
    recentlyUpdated: true,
    supportsCurrencySelector: false,
    defaultCurrency: "USD",
    allowedCurrencies: ["USD"],
    currencyPolicyNote:
      "Google Gemini API bills in USD per 1 million tokens. Flash 3.6–3.8 intro rates ($0.75 / $3.75) run through Dec 31, 2026 before standardizing to $1.50 / $7.50 on Jan 1, 2027.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "USD Token Schedule (Editable)",
    assumptionIds: ["gemini_api"],
    presets: [
      {
        id: "gemini-flash-lite",
        label: "Gemini 3.5 Flash-Lite ($0.30 in / $2.50 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.gemini.flashLite.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.gemini.flashLite.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.gemini.flashLite.outputPerMillion,
        },
      },
      {
        id: "gemini-flash",
        label: "Gemini 3.8 Flash Intro ($0.75 in / $3.75 out, ends Dec 31)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.gemini.flash.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.gemini.flash.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.gemini.flash.outputPerMillion,
        },
      },
      {
        id: "gemini-helium",
        label: "Gemini Helium / 2027 Flash Std ($1.50 in / $7.50 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.gemini.helium.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.gemini.helium.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.gemini.helium.outputPerMillion,
        },
      },
      {
        id: "gemini-pro",
        label: "Gemini 4 Neon ($3.00 in / $15.00 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.gemini.pro.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.gemini.pro.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.gemini.pro.outputPerMillion,
        },
      },
      {
        id: "gemini-carbon",
        label: "Gemini 4 Carbon ($4.00 in / $20.00 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.gemini.carbon.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.gemini.carbon.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.gemini.carbon.outputPerMillion,
        },
      },
    ],
    fields: [
      { id: "requestsPerDay", label: "API Requests / Day", type: "number", defaultValue: 10000, min: 0, step: "100" },
      { id: "avgInputTokens", label: "Average Input Tokens / Request", type: "number", defaultValue: 2500, min: 0, step: "50" },
      { id: "cachedSharePercent", label: "Context Caching Share (%)", type: "percent", defaultValue: 50, min: 0, max: 100, step: "5" },
      { id: "avgOutputTokens", label: "Average Output + Thinking Tokens / Req", type: "number", defaultValue: 500, min: 0, step: "25" },
      { id: "inputCostPerMillion", label: "Input Rate ($ / 1M tokens)", type: "currency", defaultValue: 0.75, min: 0, step: "0.01" },
      { id: "cachedInputCostPerMillion", label: "Cached Input Rate ($ / 1M tokens)", type: "currency", defaultValue: 0.075, min: 0, step: "0.005" },
      { id: "outputCostPerMillion", label: "Output Rate ($ / 1M tokens)", type: "currency", defaultValue: 3.75, min: 0, step: "0.01" },
      { id: "useBatchApi", label: "Use Batch API (50% Discount)", type: "checkbox", defaultValue: false },
    ],
    overview:
      "Gemini's massive context windows and Flash tiers enable processing full codebases, PDFs, and transcripts cheaply. Pairing Gemini context caching for recurring system instructions with Flash routing cuts production API spend dramatically.",
    formulaExplanation:
      "Daily Cost = [(Uncached Input / 1M × Input Rate) + (Cached Input / 1M × Cached Rate) + (Output / 1M × Output Rate)] × Batch Factor. Monthly = Daily × 30.",
    workedExample: {
      title: "10,000 Daily Document Extraction Calls on Balanced Flash",
      scenario: "10,000 calls/day, 2,500 input tokens (50% cached), 500 output tokens at $0.75 / $0.075 / $3.75.",
      inputsSummary: ["Uncached In: 12.5M ($9.38)", "Cached In: 12.5M ($0.94)", "Output: 5M ($18.75)"],
      outcomeSummary: "Daily: $29.06 | Monthly (30d): $871.88 ($0.00291/req)",
      explanation: "With 50% context caching on 2,500 input tokens, 300,000 monthly extractions cost $871.88/month.",
    },
    faqs: [
      {
        question: "Do prompts over 200k tokens cost more on Gemini Pro?",
        answer: "On flagship Pro reasoning tiers, requests exceeding 200k context tokens carry higher per-million input/output pricing; adjust the rates above to model ultra-long context calls.",
      },
      {
        question: "Does Gemini include a free tier for development?",
        answer: "Google AI Studio offers rate-limited free-tier experimentation for eligible models before switching to Pay-as-you-go billing.",
      },
    ],
    relatedSlugs: ["openai-api-cost-calculator", "claude-api-cost-calculator", "image-generation-cost-calculator"],
    lastUpdated: "2026-12-21",
  },
  {
    slug: "claude-api-cost-calculator",
    name: "Anthropic Claude API Cost Estimator",
    shortName: "Claude API Cost",
    category: "ai-technology",
    categoryLabel: "AI & Technology",
    tagline:
      "Forecast Anthropic Claude API costs across Haiku, Sonnet, Opus, and Flagship models with prompt caching and 50% Batch discounts.",
    seoTitle: "Claude API Cost Calculator — Haiku, Sonnet & Opus Pricing",
    metaDescription:
      "Estimate daily and monthly Anthropic Claude API expenses across Haiku, Sonnet, and Opus tiers with prompt caching and Batch API savings.",
    supportsCurrencySelector: false,
    defaultCurrency: "USD",
    allowedCurrencies: ["USD"],
    currencyPolicyNote:
      "Anthropic bills Claude API usage in USD per million tokens. Cached input prices exclude one-time cache write premiums—adjust rates as needed.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "USD Token Schedule (Editable)",
    assumptionIds: ["claude_api"],
    presets: [
      {
        id: "claude-haiku",
        label: "Claude Haiku 5.5 ($0.10 in / $0.50 out, <=100k)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.claude.haiku.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.claude.haiku.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.claude.haiku.outputPerMillion,
        },
      },
      {
        id: "claude-sonnet",
        label: "Claude Sonnet 5.5 ($2.00 in / $10.00 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.claude.sonnet.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.claude.sonnet.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.claude.sonnet.outputPerMillion,
        },
      },
      {
        id: "claude-opus",
        label: "Claude Opus 5.5 ($4.00 in / $20.00 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.claude.opus.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.claude.opus.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.claude.opus.outputPerMillion,
        },
      },
      {
        id: "claude-flagship",
        label: "Claude Fable 5.2 ($8.00 in / $40.00 out)",
        values: {
          inputCostPerMillion: AI_MODEL_PRESETS.claude.flagship.inputPerMillion,
          cachedInputCostPerMillion: AI_MODEL_PRESETS.claude.flagship.cachedInputPerMillion,
          outputCostPerMillion: AI_MODEL_PRESETS.claude.flagship.outputPerMillion,
        },
      },
    ],
    fields: [
      { id: "requestsPerDay", label: "API Requests / Day", type: "number", defaultValue: 3000, min: 0, step: "100" },
      { id: "avgInputTokens", label: "Average Input Tokens / Request", type: "number", defaultValue: 4000, min: 0, step: "100" },
      { id: "cachedSharePercent", label: "Prompt Cache Hit Rate (%)", type: "percent", defaultValue: 75, min: 0, max: 100, step: "5" },
      { id: "avgOutputTokens", label: "Average Output Tokens / Request", type: "number", defaultValue: 600, min: 0, step: "25" },
      { id: "inputCostPerMillion", label: "Input Rate ($ / 1M tokens)", type: "currency", defaultValue: 2.0, min: 0, step: "0.01" },
      { id: "cachedInputCostPerMillion", label: "Cached Read Rate ($ / 1M tokens)", type: "currency", defaultValue: 0.1, min: 0, step: "0.005" },
      { id: "outputCostPerMillion", label: "Output Rate ($ / 1M tokens)", type: "currency", defaultValue: 10.0, min: 0, step: "0.01" },
      { id: "useBatchApi", label: "Use Message Batches API (50% Discount)", type: "checkbox", defaultValue: false },
    ],
    overview:
      "Anthropic's prompt caching delivers massive cost savings for coding agents and RAG chatbots that resend large system instructions or repository contexts on every turn. Routing lightweight classification to Haiku and heavy coding to Sonnet optimizes unit margins.",
    formulaExplanation:
      "Daily Cost = [(Uncached Input / 1M × Input Rate) + (Cached Input / 1M × Cache Read Rate) + (Output / 1M × Output Rate)] × Batch Factor.",
    workedExample: {
      title: "3,000 Daily Coding Assistant Turns on Sonnet (75% Cached)",
      scenario: "3,000 calls/day, 4,000 input tokens (75% cache hits), 600 output tokens at $2.00 / $0.10 / $10.00.",
      inputsSummary: ["Uncached In: 3M ($6.00)", "Cached In: 9M ($0.90)", "Output: 1.8M ($18.00)"],
      outcomeSummary: "Daily: $24.90 | Monthly (30d): $747.00 ($0.0083/req)",
      explanation: "Without prompt caching, 12M input tokens/day would cost $24.00 alone; 75% cache hits cut input spend down to $6.90/day.",
    },
    faqs: [
      {
        question: "How much does Claude prompt caching reduce input spend?",
        answer: "Anthropic cache reads typically cost around 90%–95% less than standard uncached input tokens once the cached prefix is written.",
      },
      {
        question: "Should I account for cache-write fees?",
        answer: "If prompts turn over frequently (low cache hit ratio), slightly bump the Input Rate by ~5%–10% to approximate cache write overhead.",
      },
    ],
    relatedSlugs: ["openai-api-cost-calculator", "gemini-api-cost-calculator", "token-cost-calculator"],
    lastUpdated: "2026-12-21",
  },
  {
    slug: "token-cost-calculator",
    name: "Universal LLM Token & Context Cost Calculator",
    shortName: "Token Cost",
    category: "ai-technology",
    categoryLabel: "AI & Technology",
    tagline:
      "Convert word counts or token counts into exact LLM inference bills and calculate SaaS customer resale margins.",
    seoTitle: "LLM Token Cost & SaaS AI Margin Calculator",
    metaDescription:
      "Convert words to tokens, compute raw LLM API costs at custom per-million rates, and model SaaS AI wrapper resale gross margins.",
    supportsCurrencySelector: true,
    defaultCurrency: "USD",
    currencyPolicyNote:
      "Enter per-1M token costs in your selected currency (most major LLM providers bill in USD).",
    isEstimateHeavy: true,
    estimateBadgeLabel: "Custom Rate & SaaS Margin",
    assumptionIds: ["openai_api", "claude_api"],
    fields: [
      {
        id: "unitMode",
        label: "Input Measurement Unit",
        type: "radio",
        defaultValue: "words",
        options: [
          { value: "words", label: "Words (converted via ratio)" },
          { value: "tokens", label: "Exact Tokens" },
        ],
      },
      { id: "inputAmount", label: "Input Length per Request", type: "number", defaultValue: 1500, min: 0, step: "50" },
      { id: "outputAmount", label: "Output Length per Request", type: "number", defaultValue: 400, min: 0, step: "25" },
      { id: "tokensPerWord", label: "Tokens Per Word Ratio (if Words)", type: "number", defaultValue: 1.33, min: 0.5, max: 5, step: "0.01" },
      { id: "totalRequests", label: "Total Requests in Batch / Month", type: "number", defaultValue: 25000, min: 0, step: "500" },
      { id: "inputCostPer1M", label: "Input Price per 1M Tokens", type: "currency", defaultValue: 1.5, min: 0, step: "0.05" },
      { id: "outputCostPer1M", label: "Output Price per 1M Tokens", type: "currency", defaultValue: 6.0, min: 0, step: "0.05" },
      { id: "saasMarkupMultiplier", label: "SaaS Resale Markup Multiplier", type: "number", defaultValue: 4.0, min: 1, max: 50, step: "0.5", helpText: "E.g., 4× markup yields a 75% SaaS gross margin before hosting and Stripe fees." },
    ],
    overview:
      "AI SaaS builders need to translate user-facing document sizes (words) into metered API tokens and ensure subscription pricing comfortably covers heavy power users. This universal calculator bridges word-to-token estimation with SaaS markup economics.",
    formulaExplanation:
      "Tokens = Amount × (Tokens/Word if Words mode else 1). Raw Cost = (Input Tokens / 1M × In Rate) + (Output Tokens / 1M × Out Rate). Gross Margin% = (Markup - 1) / Markup.",
    workedExample: {
      title: "AI Summarizer Serving 25,000 Monthly Jobs",
      scenario: "1,500-word input (~1,995 tokens), 400-word output (~532 tokens), 25k jobs, $1.50 in / $6.00 out, 4× SaaS markup.",
      inputsSummary: ["Total In Tokens: 49.88M", "Total Out Tokens: 13.30M", "Raw API Bill: $154.61"],
      outcomeSummary: "Raw Cost: $154.61 | Customer Charge (4×): $618.45 (75.00% gross margin)",
      explanation: "Raw inference costs $154.61 across 25k jobs (~$0.00618/job); billing customers 4× clears 75% gross margin before card fees.",
    },
    faqs: [
      {
        question: "How accurate is 1.33 tokens per English word?",
        answer: "1,000 tokens typically maps to ~750 English words (~1.33 tokens/word). Structured JSON, code snippets, and non-Latin languages can require 1.8–3+ tokens per word.",
      },
      {
        question: "Why use a 3×–5× markup on AI SaaS usage?",
        answer: "Raw inference is only part of SaaS COGS—payment processing, vector databases, retries, and free-trial users eat into margins without healthy headroom.",
      },
    ],
    relatedSlugs: ["openai-api-cost-calculator", "gemini-api-cost-calculator", "profit-margin-calculator"],
    lastUpdated: "2026-12-16",
  },
  {
    slug: "image-generation-cost-calculator",
    name: "AI Image Generation Cost & Volume Calculator",
    shortName: "Image Gen Cost",
    category: "ai-technology",
    categoryLabel: "AI & Technology",
    tagline:
      "Model daily and monthly AI image generation API bills across Flux, Google Imagen, and OpenAI image tiers including variation retries.",
    seoTitle: "AI Image Generation Cost Calculator — Flux, Imagen & GPT Image",
    metaDescription:
      "Calculate monthly AI image generation API costs across Flux, Google Imagen, and OpenAI image tiers including variation retries and resale margins.",
    supportsCurrencySelector: false,
    defaultCurrency: "USD",
    allowedCurrencies: ["USD"],
    currencyPolicyNote:
      "Image generation API providers bill in USD; preset rates reflect 2026 reference per-image equivalents and are fully editable.",
    isEstimateHeavy: true,
    estimateBadgeLabel: "USD Per-Image Presets",
    assumptionIds: ["image_api"],
    presets: [
      { id: "img-flux-eco", label: "Flux Economy / Draft (~$0.004/img)", values: { costPerImage: AI_MODEL_PRESETS.image.fluxEconomy.costPerImage } },
      { id: "img-imagen-fast", label: "Imagen Fast / Flux Dev (~$0.02/img)", values: { costPerImage: AI_MODEL_PRESETS.image.imagenFast.costPerImage } },
      { id: "img-imagen-std", label: "Imagen Standard (~$0.04/img)", values: { costPerImage: AI_MODEL_PRESETS.image.imagenStandard.costPerImage } },
      { id: "img-gpt-std", label: "OpenAI GPT Image (~$0.08/img)", values: { costPerImage: AI_MODEL_PRESETS.image.gptImageStandard.costPerImage } },
      { id: "img-flux-pro", label: "Flux Pro 2K/4K (~$0.15/img)", values: { costPerImage: AI_MODEL_PRESETS.image.fluxProHighRes.costPerImage } },
    ],
    fields: [
      { id: "imagesPerDay", label: "Final Accepted Images / Day", type: "number", defaultValue: 500, min: 0, step: "25" },
      { id: "variationsPerPrompt", label: "Generated Variations / Retries Per Final Image", type: "number", defaultValue: 2, min: 1, max: 16, step: "1", allowZero: false, helpText: "If users generate 4 previews and pick 1, enter 4." },
      { id: "costPerImage", label: "Provider Cost Per Generated Image ($)", type: "currency", defaultValue: 0.04, min: 0, step: "0.001" },
      { id: "batchDiscountPercent", label: "Batch / Volume Discount (%)", type: "percent", defaultValue: 0, min: 0, max: 80, step: "5" },
      { id: "resalePricePerFinalImage", label: "SaaS Revenue Per Accepted Image ($)", type: "currency", defaultValue: 0.2, min: 0, step: "0.01" },
    ],
    overview:
      "AI image apps frequently miscalculate unit economics by multiplying final saved images instead of *total generated variations*. Generating 2–4 candidates per user prompt multiplies true API spend immediately.",
    formulaExplanation:
      "Monthly Generations = Images/Day × Variations × 30. Monthly API Cost = Monthly Generations × Cost/Image × (1 - Batch Discount%). Resale Profit = (Images/Day × 30 × Resale Price) - Monthly API Cost.",
    workedExample: {
      title: "500 Daily Product Mockups with 2 Variations Each",
      scenario: "500 final images/day, 2 variations per prompt (1,000 generations/day), $0.04/image, $0.20 charged per final image.",
      inputsSummary: ["Generations/mo: 30,000", "Rate: $0.04/gen", "Final Sold: 15,000 @ $0.20"],
      outcomeSummary: "Monthly API Cost: $1,200.00 | Resale Revenue: $3,000 | Gross Profit: $1,800.00",
      explanation: "Producing 2 variants per final image doubles API cost from $600 to $1,200/month—leaving $1,800 gross profit at $0.20 per deliverable.",
    },
    faqs: [
      {
        question: "Why do token-billed image models vary in per-image cost?",
        answer: "Providers like OpenAI bill image generation via input text/image tokens plus output image tokens, so higher resolutions and quality tiers consume significantly more tokens per picture.",
      },
      {
        question: "How can I cut AI image API bills?",
        answer: "Generate fast drafts on economy models (~$0.004/img) for layout selection, then run final upscaling or Pro renders only on the user's chosen candidate.",
      },
    ],
    relatedSlugs: ["openai-api-cost-calculator", "gemini-api-cost-calculator", "customer-acquisition-cost-calculator"],
    lastUpdated: "2026-12-16",
  },
];
