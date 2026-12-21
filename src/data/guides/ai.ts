import type { CalculatorGuide } from "@/lib/types";

export const AI_GUIDES: Record<string, CalculatorGuide> = {
  "openai-api-cost-calculator": {
    deepDive: [
      "Forecasting production OpenAI API bills accurately requires looking past basic input-token counts. Modern LLM applications encounter two quiet cost multipliers: large recurring system prompts and tool schemas (often 1,500–8,000 input tokens sent on every turn) alongside reasoning/output token multipliers—where output tokens typically cost 5× as much per million as uncached input tokens, including internal reasoning tokens generated before visible text streams.",
      "Two built-in OpenAI platform features cut monthly spend substantially when architected properly. Prompt Caching discounts repeated static prefix tokens (system prompts, repository context, JSON tool schemas) by roughly 90%–95%, while the asynchronous Batch API cuts both input and output rates cleanly in half (50% discount) for background classification, evals, and bulk extraction.",
    ],
    howToUseSteps: [
      "Select a reference OpenAI model preset—GPT-6 Luna (Budget), GPT-6.2 Sol (Balanced), or GPT-6 Astra (Flagship)—or type exact per-1M token prices from OpenAI's pricing sheet.",
      "Enter daily API Requests / Day, Average Input Tokens / Request, and Cached Input Token Share (%) based on static prefix reuse.",
      "Input Average Output Tokens / Request (including internal reasoning/thinking tokens on reasoning-capable models).",
      "Toggle Use Asynchronous Batch API (50% Discount) for non-real-time workloads to compare daily, monthly, and annual USD bills.",
    ],
    pitfallsAndTips: [
      "Never place volatile timestamps or per-user IDs at the very top of your system prompt—put static instructions and few-shot examples first so prompt caching hits consistently.",
      "Remember that streaming tool calls and reasoning chains generate hidden output tokens billed at the higher output rate ($10–$50/1M).",
      "Route classification, spam filtering, and formatting jobs to budget tiers ($0.10/$0.50) rather than flagship models ($10/$50) to reduce token spend up to 100×.",
      "Verify ultra-long context thresholds (such as requests exceeding long-context tier limits) directly on OpenAI's rate card if ingesting full multi-hour transcripts.",
    ],
    extraFaqs: [
      {
        question: "How much does prompt caching actually save in multi-turn chat?",
        answer:
          "With a consistent static system prompt and growing conversation prefix, 60%–85% cache hit shares can cut total input token bills by over half.",
      },
      {
        question: "Is there a minimum wait time for OpenAI's 50% Batch API?",
        answer:
          "Batch jobs execute asynchronously with a 24-hour completion target (often finishing much sooner), making them ideal for overnight analytics rather than live chat UIs.",
      },
    ],
  },
  "gemini-api-cost-calculator": {
    deepDive: [
      "Google Gemini API combines massive context windows with tiered pricing tailored to high-volume production workflows—spanning ultra-lightweight Gemini 3.5 Flash-Lite ($0.30 in / $2.50 out), high-speed Flash models, and Gemini 4 Neon / Carbon reasoning models ($3–$4 in / $15–$20 out). Because long PDFs, codebase snapshots, and video/audio inputs consume tens of thousands of input tokens per job, choosing the right tier makes a multi-thousand-dollar difference monthly.",
      "Paying attention to schedule dates matters here too: introductory Flash 3.6–3.8 pricing ($0.75 in / $3.75 out) runs through December 31, 2026 before standardizing to $1.50 in / $7.50 out on January 1, 2027 (matching Helium tier). Switching between the Flash Intro and 2027 Flash Standard presets lets engineering teams budget safely for next quarter.",
    ],
    howToUseSteps: [
      "Pick a Gemini tier preset: Flash-Lite ($0.30/$2.50), Flash 3.8 Intro ($0.75/$3.75 through Dec 31), Helium / 2027 Flash Std ($1.50/$7.50), Gemini 4 Neon ($3/$15), or Gemini 4 Carbon ($4/$20).",
      "Enter daily Requests / Day, Average Input Tokens / Request, and expected Context Caching Share (%).",
      "Include estimated thinking tokens inside Average Output + Thinking Tokens / Req, since thinking tokens bill at the output rate.",
      "Toggle Batch API (50% Discount) for offline document extraction or evaluation pipelines to view updated monthly and annual budgets.",
    ],
    pitfallsAndTips: [
      "Budget ahead for the January 1, 2027 Flash standard rate change ($0.75/$3.75 transitioning to $1.50/$7.50) if running large Flash 3.6–3.8 extraction jobs into the new year.",
      "On Gemini reasoning models, internal chain-of-thought thinking tokens count toward Output billing—cap thinking budgets on simple extraction routes.",
      "Keep context prompts cleanly ordered so recurring reference PDFs or RAG knowledge bases take advantage of Paid Tier context caching discounts.",
      "Remember Google AI Studio offers a rate-limited Free Tier for early development before billing switches to Pay-as-you-go.",
    ],
    extraFaqs: [
      {
        question: "Are Gemini thinking tokens billed at input rates or output rates?",
        answer:
          "On Gemini models with internal reasoning, generated thinking tokens are billed at the model's paid output token rate alongside final visible response tokens.",
      },
      {
        question: "Should startups budget using 2026 Flash Intro or 2027 Standard rates?",
        answer:
          "Use the Flash Intro preset for December 2026 invoices and toggle the Helium / 2027 Flash Standard ($1.50 / $7.50) preset when projecting Q1 2027 margins.",
      },
    ],
  },
  "claude-api-cost-calculator": {
    deepDive: [
      "Anthropic's Claude API lineup scales across distinct capability bands: Claude Haiku 5.5 ($0.10 in / $0.50 out for prompts up to 100k tokens) for high-speed sub-second tasks, Claude Sonnet 5.5 ($2.00 in / $10.00 out) as the everyday coding and agent workhorse, Claude Opus 5.5 ($4.00 in / $20.00 out), and Claude Fable 5.2 ($8.00 in / $40.00 out) for maximum reasoning depth.",
      "In multi-turn coding agents and repository search tools where 4,000–50,000 context tokens repeat on every agent tool step, Anthropic prompt caching dramatically transforms economics—cutting cache-read input costs to roughly 5%–10% of standard uncached rates. Paired with 50% Message Batches discounts for offline evals, careful caching keeps agentic workflows commercially viable.",
    ],
    howToUseSteps: [
      "Select a Claude preset—Haiku 5.5, Sonnet 5.5, Opus 5.5, or Fable 5.2—or edit per-million rates for long-context (>100k) or US-only data residency multipliers.",
      "Enter daily Requests / Day (for coding agents, count individual LLM turns rather than user sessions).",
      "Input Average Input Tokens / Request and your Prompt Cache Hit Rate (%) (often 65%–90% in long-lived coding sessions).",
      "Add Average Output Tokens / Request and toggle Message Batches API (50% Discount) if running asynchronous pipelines.",
    ],
    pitfallsAndTips: [
      "Agent loops amplify costs rapidly: a 12-turn coding task sending 10,000 tokens per turn hits 120,000 input tokens unless prompt caching hits on turns 2–12.",
      "Note Haiku 5.5 pricing steps up above 100k prompt context ($0.10/$0.50 <= 100k vs $0.50/$2.50 > 100k)—adjust input rates manually for ultra-long Haiku prompts.",
      "If using US-only inference (`inference_geo`) on applicable first-party runs, multiply input and output rates by 1.1× to reflect geographic residency surcharges.",
      "Keep cache-write overhead in mind when prompts change constantly on every request by testing lower cache hit ratios (20%–35%).",
    ],
    extraFaqs: [
      {
        question: "Why does Claude prompt caching help coding assistants more than one-shot bots?",
        answer:
          "Coding assistants repeatedly send the same large tool schemas, codebase index, and conversation prefix across dozens of sequential tool calls—achieving 75%–90%+ cache hit ratios.",
      },
      {
        question: "Can I combine Batch API discounts with Haiku or Sonnet?",
        answer:
          "Yes. Anthropic's Message Batches API cuts 50% off standard input and output token rates across supported Claude models for asynchronous 24-hour workloads.",
      },
    ],
  },
  "token-cost-calculator": {
    deepDive: [
      "SaaS founders and AI product managers speak in user-facing concepts—'summarize a 1,500-word article' or 'draft a 400-word email'—while LLM providers meter API invoices strictly in tokens. In standard English prose, 1,000 tokens correspond roughly to 750 words (~1.33 tokens per word), though structured JSON outputs, source code, and non-Latin scripts require significantly more tokens per word.",
      "Beyond translating document length into raw inference bills, profitable AI SaaS pricing requires building healthy gross margin headroom. Setting a 3×–5× markup above raw API cost ensures Stripe processing fees, vector database hosting, prompt retries, and heavy free-trial users do not wipe out subscription profitability.",
    ],
    howToUseSteps: [
      "Choose Input Measurement Unit: Words (auto-converted via editable ratio) or Exact Tokens if you already measured output via a tokenizer.",
      "Enter Input Length and Output Length per request, adjusting Tokens Per Word Ratio (1.33 for English prose; ~1.8–2.5 for code/JSON).",
      "Input Total Requests in your monthly batch along with your model's Input and Output Price per 1M Tokens.",
      "Set a SaaS Resale Markup Multiplier (for example 4× yields a 75% raw gross margin) to calculate suggested customer pricing and net margin dollars.",
    ],
    pitfallsAndTips: [
      "Never price unlimited AI SaaS tiers using average user token consumption—power users at the 95th percentile routinely spend 10×–30× more tokens than median users.",
      "Multilingual non-English apps (especially Japanese, Korean, Thai, or Hindi scripts) consume 2×–4× more tokens per word than English; test real strings in your tokenizer.",
      "Include failed JSON retries, fallback model escalations, and moderation API calls inside Total Requests when budgeting true monthly usage.",
      "Remember a 4× markup generates 75% gross margin *before* Stripe fees (2.9% + $0.30) and cloud database hosting.",
    ],
    extraFaqs: [
      {
        question: "Why is Output Price per 1M tokens usually 4×–5× higher than Input Price?",
        answer:
          "Generating tokens autoregressively one step at a time is memory-bandwidth bound on GPUs, whereas reading prompt tokens runs largely in parallel prefill.",
      },
      {
        question: "How many tokens is a typical 500-word blog post?",
        answer:
          "At ~1.33 tokens per English word, a 500-word article converts to roughly 665 tokens (plus formatting or markdown overhead).",
      },
    ],
  },
  "image-generation-cost-calculator": {
    deepDive: [
      "AI design studios, e-commerce mockup generators, and avatar apps regularly underbudget image API spend by multiplying final saved assets instead of *total generated previews*. When each user request renders 2 to 4 candidate variations—or triggers automated upscaling and background removal passes—true monthly API generation volume is 2×–5× higher than exported finals.",
      "Model selection gives huge leverage over unit economics. Running fast drafts on economy Flux tiers (~$0.004/image) or Imagen Fast (~$0.02/image) for layout iteration while reserving Imagen Standard ($0.04/image), OpenAI GPT Image (~$0.08/image), or Flux Pro High-Res (~$0.15/image) for the user's final selected winner dramatically lowers blended SaaS COGS.",
    ],
    howToUseSteps: [
      "Select a reference provider preset (Flux Economy, Imagen Fast, Imagen Standard, OpenAI GPT Image, or Flux Pro) or enter your custom per-image API price.",
      "Enter Final Accepted Images / Day and Generated Variations / Retries Per Final Image (for example, 4 if generating a 2×2 grid per prompt).",
      "Add any Volume / Batch Discount (%) negotiated with your provider.",
      "Enter SaaS Revenue Per Accepted Image ($) to compute monthly API bill, blended gross profit, and unit margin.",
    ],
    pitfallsAndTips: [
      "Watch token-billed multimodal image generators carefully: 4K or 'High Quality' portrait/landscape outputs consume substantially more output tokens than standard 1024×1024 previews.",
      "Protect subscription plans against unlimited batch scripts by enforcing per-minute rate limits and clear monthly credit quotas.",
      "Implement a two-stage pipeline—draft at $0.004–$0.02/image, upscale/refine only chosen renders at $0.04–$0.15—to cut monthly bills by 50%–75%.",
      "Include failed safety-filter retries or automated prompt-rewriting LLM calls when pricing aggressive $0.10–$0.25 per-credit bundles.",
    ],
    extraFaqs: [
      {
        question: "Do providers charge for rejected preview grids?",
        answer:
          "Yes. Image APIs bill per generated image or output token rendered, regardless of whether the end user downloads or discards the preview.",
      },
      {
        question: "What per-image API margin should an AI design SaaS target?",
        answer:
          "Healthy image SaaS products generally aim for 70%–85%+ gross margin over raw inference so GPU retries, storage CDN bandwidth, and Stripe fees remain covered.",
      },
    ],
  },
};
