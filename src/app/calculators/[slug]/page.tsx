import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/AdSlot";
import { CalculatorCard } from "@/components/CalculatorCard";
import { CalculatorWorkbench } from "@/components/CalculatorWorkbench";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ASSUMPTIONS } from "@/data/assumptions";
import { getCalculatorGuide } from "@/data/guides";
import { ALL_CALCULATORS, getCalculatorBySlug } from "@/lib/calculators";
import { getSiteUrl, SITE_NAME } from "@/lib/site";

interface CalculatorPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return ALL_CALCULATORS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CalculatorPageProps): Promise<Metadata> {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) return {};

  const canonicalPath = `/calculators/${calc.slug}`;
  const fullUrl = `${getSiteUrl()}${canonicalPath}`;

  return {
    title: calc.seoTitle,
    description: calc.metaDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      title: `${calc.seoTitle} | ${SITE_NAME}`,
      description: calc.metaDescription,
      url: fullUrl,
    },
  };
}

export default async function CalculatorPage({ params }: CalculatorPageProps) {
  const { slug } = await params;
  const calc = getCalculatorBySlug(slug);
  if (!calc) notFound();

  const siteUrl = getSiteUrl();
  const pageUrl = `${siteUrl}/calculators/${calc.slug}`;

  const assumptions = calc.assumptionIds
    .map((id) => ASSUMPTIONS[id])
    .filter(Boolean);

  const guide = getCalculatorGuide(calc.slug);
  const allFaqs = [...calc.faqs, ...(guide?.extraFaqs ?? [])];

  const relatedCalculators = calc.relatedSlugs
    .map((relSlug) => getCalculatorBySlug(relSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: calc.name,
        url: pageUrl,
        applicationCategory: "FinanceApplication",
        operatingSystem: "Any",
        description: calc.metaDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: calc.categoryLabel,
            item: `${siteUrl}/category/${calc.category}`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: calc.name,
            item: pageUrl,
          },
        ],
      },
      ...(allFaqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: allFaqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.answer,
                },
              })),
            },
          ]
        : []),
    ],
  };

  return (
    <article className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--text-secondary)]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[var(--accent)] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link
              href={`/category/${calc.category}`}
              className="hover:text-[var(--accent)] hover:underline"
            >
              {calc.categoryLabel}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[var(--text-primary)]">
            {calc.name}
          </li>
        </ol>
      </nav>

      {/* Page Header */}
      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/category/${calc.category}`}
            className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)] hover:underline"
          >
            {calc.categoryLabel}
          </Link>
          <span className="text-xs text-[var(--text-secondary)]">
            Last verified {calc.lastUpdated}
          </span>
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {calc.name}
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
          {calc.tagline}
        </p>
      </header>

      {/* Interactive Calculator Workbench */}
      <CalculatorWorkbench slug={calc.slug} />

      {/* Guide & Methodology */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              How {calc.shortName} Calculations Work
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {calc.overview}
            </p>
            {guide?.deepDive.map((paragraph, index) => (
              <p
                key={index}
                className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Mathematical Formula
            </h2>
            <p className="mt-3 rounded-xl bg-[var(--bg-subtle)] p-4 font-mono text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
              {calc.formulaExplanation}
            </p>
          </div>
        </div>

        {/* Worked Example Card */}
        <div className="lg:col-span-5">
          <div className="h-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              Realistic Worked Example
            </p>
            <h2 className="mt-1 text-lg font-bold text-[var(--text-primary)]">
              {calc.workedExample.title}
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              {calc.workedExample.scenario}
            </p>

            <div className="mt-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Sample Inputs
              </p>
              <ul className="space-y-1.5 text-sm text-[var(--text-primary)]">
                {calc.workedExample.inputsSummary.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg bg-[var(--bg-subtle)]/70 px-3 py-1.5 font-mono text-xs"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent-soft)]/40 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                Expected Output
              </p>
              <p className="tabular-nums mt-1 text-sm font-bold text-[var(--text-primary)]">
                {calc.workedExample.outcomeSummary}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                {calc.workedExample.explanation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Practical Guide & Mistakes to Avoid */}
      {guide && (
        <section
          aria-label={`${calc.shortName} practical guide`}
          className="grid gap-8 lg:grid-cols-2"
        >
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              How to Use This {calc.shortName} Calculator
            </h2>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {guide.howToUseSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
            <h2 className="text-xl font-bold text-[var(--text-primary)]">
              Common Mistakes &amp; Optimization Tips
            </h2>
            <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {guide.pitfallsAndTips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* External Pricing Assumptions & Source Links */}
      {assumptions.length > 0 && (
        <section aria-labelledby="assumptions-heading" className="space-y-4">
          <div>
            <h2 id="assumptions-heading" className="text-xl font-bold text-[var(--text-primary)]">
              Pricing Assumptions, Region & Source Verification
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              External fee defaults are maintained separately from our calculation formulas so you
              can verify official documentation and customize any rate.
            </p>
          </div>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="assumptions-heading"
            className="table-wrapper responsive-cards"
          >
            <table className="text-sm">
              <thead>
                <tr>
                  <th scope="col">Platform / Authority</th>
                  <th scope="col">Region & Schedule</th>
                  <th scope="col">Last Verified</th>
                  <th scope="col">Official Reference</th>
                </tr>
              </thead>
              <tbody>
                {assumptions.map((item) => (
                  <tr key={item.id}>
                    <th scope="row" className="font-semibold text-[var(--text-primary)]">
                      {item.platform}
                    </th>
                    <td data-label="Region & Schedule" className="text-[var(--text-secondary)]">
                      <p className="font-medium text-[var(--text-primary)]">
                        {item.region} ({item.effectiveDate})
                      </p>
                      <p className="mt-1 text-xs">{item.summary}</p>
                      <p className="mt-1 text-xs italic">{item.caveat}</p>
                    </td>
                    <td data-label="Last Verified" className="whitespace-nowrap font-mono text-xs text-[var(--text-primary)]">
                      {item.lastVerifiedDate}
                    </td>
                    <td data-label="Official Reference">
                      <a
                        href={item.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-medium text-[var(--accent)] hover:underline"
                      >
                        <span>{item.sourceLabel}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <AdSlot slotName="in-content" format="horizontal" />

      {/* Calculator FAQs */}
      <FaqAccordion
        headingId="calc-faq-heading"
        headingText={`${calc.shortName} Frequently Asked Questions`}
        faqs={allFaqs}
      />

      {/* Related Calculators (Internal Links) */}
      {relatedCalculators.length > 0 && (
        <section aria-labelledby="related-heading" className="space-y-4 border-t border-[var(--border-subtle)] pt-8">
          <h2 id="related-heading" className="text-xl font-bold text-[var(--text-primary)]">
            Related Calculators
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedCalculators.map((rel) => (
              <CalculatorCard key={rel.slug} calculator={rel} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
