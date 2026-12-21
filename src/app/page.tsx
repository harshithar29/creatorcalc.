import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { AdSlot } from "@/components/AdSlot";
import { CalculatorCard } from "@/components/CalculatorCard";
import { CalculatorDirectory } from "@/components/CalculatorDirectory";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CATEGORIES } from "@/data/categories";
import { ALL_CALCULATORS, getCalculatorsByCategory } from "@/lib/calculators";
import { getSiteUrl, SITE_NAME } from "@/lib/site";
import type { FaqItem } from "@/lib/types";

export const metadata: Metadata = {
  title: `${SITE_NAME} — 50 Financial, Creator, E-Commerce & AI Calculators`,
  description:
    "Run accurate fee, payout, tax, AI API token cost, and profit margin calculations across 50 specialized global calculators for creators, sellers, and freelancers.",
  alternates: {
    canonical: "/",
  },
};

const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: "Are CreatorCalc fee schedules and tax calculations guaranteed exact?",
    answer:
      "Calculations use published formulas and documented default assumptions (with source links and verification dates on every calculator page). Because platform categories, payment tiers, and tax nexus vary by account and jurisdiction, every rate field is editable and outputs are labeled clearly as estimates—not professional tax or legal advice.",
  },
  {
    question: "Does switching currency convert dollar amounts automatically?",
    answer:
      "No. CreatorCalc separates currency formatting from FX exchange conversion so platform-specific rules aren't distorted by hidden exchange rates. Where platforms publish local schedules (such as Stripe USD vs GBP vs EUR vs INR) or when estimating international transfers (Wise, Payoneer), regional schedules or explicit editable exchange rates are clearly shown.",
  },
  {
    question: "Do I need an account or API key to use all 50 calculators?",
    answer:
      "No. All 50 calculators run completely client-side in your browser with zero paywalls, sign-ups, or external paid APIs.",
  },
  {
    question: "How often are external platform pricing assumptions checked?",
    answer:
      "All external marketplace commissions, payment gateway rates, and AI model token prices live in a dedicated assumptions registry with source links, regions, effective schedules, and verification timestamps (last verified 2026-12-16).",
  },
];

export default function HomePage() {
  const siteUrl = getSiteUrl();
  const popularCalcs = ALL_CALCULATORS.filter((c) => c.popular).slice(0, 9);
  const recentlyUpdatedCalcs = ALL_CALCULATORS.filter((c) => c.recentlyUpdated).slice(0, 6);

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_NAME,
        url: siteUrl,
        description:
          "50 specialized calculators for e-commerce sellers, freelancers, content creators, AI developers, and SaaS businesses.",
      },
      {
        "@type": "FAQPage",
        mainEntity: HOMEPAGE_FAQS.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="space-y-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Hero Section */}
      <section className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-10 shadow-sm sm:px-10 sm:py-14">
        <div className="max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>50 Production Financial Calculators · 6 Global Currencies</span>
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl sm:leading-tight">
            Transparent unit economics for creators, sellers, and online businesses.
          </h1>

          <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Calculate marketplace commissions, cross-border payment deductions, creator payouts,
            LLM API bills, and business margins with editable rate assumptions, reverse gross-ups,
            and verifiable official documentation links.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#directory"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              <span>Browse all 50 calculators</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/calculators/stripe-fee-calculator"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
            >
              <span>Try Stripe Fee Calculator</span>
            </Link>
          </div>
        </div>

        <dl className="mt-10 grid gap-4 border-t border-[var(--border-subtle)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl bg-[var(--bg-subtle)]/60 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Specialized Tools
            </dt>
            <dd className="tabular-nums mt-1 text-2xl font-bold text-[var(--text-primary)]">
              50 Calculators
            </dd>
          </div>
          <div className="rounded-xl bg-[var(--bg-subtle)]/60 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Supported Currencies
            </dt>
            <dd className="mt-1 text-2xl font-bold text-[var(--text-primary)]">
              USD · GBP · CAD · AUD · EUR · INR
            </dd>
          </div>
          <div className="rounded-xl bg-[var(--bg-subtle)]/60 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Formula Accuracy
            </dt>
            <dd className="mt-1 text-2xl font-bold text-[var(--text-primary)]">
              Reverse + Breakdown
            </dd>
          </div>
          <div className="rounded-xl bg-[var(--bg-subtle)]/60 p-4">
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
              Pricing Transparency
            </dt>
            <dd className="mt-1 text-2xl font-bold text-[var(--text-primary)]">
              Source-Cited Rates
            </dd>
          </div>
        </dl>
      </section>

      {/* Popular Calculators */}
      <section aria-labelledby="popular-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="popular-heading" className="text-2xl font-bold text-[var(--text-primary)]">
              Popular Calculators
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              High-frequency fee, payout, API budget, and profit calculators.
            </p>
          </div>
          <Link
            href="/calculators"
            className="text-sm font-semibold text-[var(--accent)] hover:underline"
          >
            View full directory →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {popularCalcs.map((calc) => (
            <CalculatorCard key={calc.slug} calculator={calc} />
          ))}
        </div>
      </section>

      {/* Category Overview Cards */}
      <section aria-labelledby="categories-heading">
        <div className="mb-6">
          <h2 id="categories-heading" className="text-2xl font-bold text-[var(--text-primary)]">
            Browse by Category
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Explore dedicated tools across five financial and digital creator domains.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const count = getCalculatorsByCategory(category.slug).length;
            return (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 transition-all hover:border-[var(--accent)] hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                      {count} Calculators
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {category.description}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)]">
                  Explore category <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <AdSlot slotName="homepage-content" format="horizontal" />

      {/* Main Search + Complete 50 Calculator Directory */}
      <section id="directory" aria-labelledby="directory-heading" className="scroll-mt-24">
        <div className="mb-6">
          <h2 id="directory-heading" className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Complete 50-Calculator Directory
          </h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Search by platform, fee type, or financial formula across every calculator on CreatorCalc.
          </p>
        </div>

        <CalculatorDirectory showCategorySectionsWhenUnfiltered />
      </section>

      {/* Recently Updated Calculators */}
      <section aria-labelledby="recent-heading" className="deferred-section">
        <div className="mb-6 flex items-center gap-2.5">
          <Clock className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
          <h2 id="recent-heading" className="text-2xl font-bold text-[var(--text-primary)]">
            Recently Verified & Updated Schedules
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recentlyUpdatedCalcs.map((calc) => (
            <div
              key={calc.slug}
              className="flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div>
                <div className="mb-2 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--accent)]">{calc.categoryLabel}</span>
                  <span>Verified {calc.lastUpdated}</span>
                </div>
                <Link
                  href={`/calculators/${calc.slug}`}
                  className="text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent)] hover:underline"
                >
                  {calc.name}
                </Link>
                <p className="mt-2 text-sm text-[var(--text-secondary)]">{calc.tagline}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Use CreatorCalc */}
      <section
        aria-labelledby="why-heading"
        className="deferred-section rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10"
      >
        <h2 id="why-heading" className="text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Why Use CreatorCalc
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
          Built with strict financial calculation engineering rather than opaque estimates.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="space-y-2">
            <ShieldCheck className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              Separated Assumptions & Citations
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              External fees, tax slabs, and API rates are stored separately from math formulas with
              region context, effective schedules, and official documentation links.
            </p>
          </div>
          <div className="space-y-2">
            <Globe2 className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              Honest Multi-Currency Handling
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Supports USD, GBP, CAD, AUD, EUR, and INR natively without pretending naive exchange
              rates equal local payment-gateway fee schedules.
            </p>
          </div>
          <div className="space-y-2">
            <CheckCircle2 className="h-6 w-6 text-[var(--accent)]" aria-hidden="true" />
            <h3 className="text-base font-bold text-[var(--text-primary)]">
              Reverse Gross-Ups & Worked Examples
            </h3>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Every tool validates negative/extreme inputs cleanly and computes break-even prices or
              reverse invoice amounts alongside step-by-step worked examples.
            </p>
          </div>
        </div>
      </section>

      {/* Homepage FAQs */}
      <FaqAccordion
        headingId="homepage-faq-heading"
        headingText="Frequently Asked Questions"
        faqs={HOMEPAGE_FAQS}
      />
    </div>
  );
}
