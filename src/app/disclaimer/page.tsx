import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Financial, Tax & Estimate Disclaimer",
  description: `Important disclosures on fee assumptions, tax estimates, creator revenue projections, and non-affiliation for ${SITE_NAME}.`,
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--text-secondary)]">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[var(--accent)] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[var(--text-primary)]">
            Disclaimer
          </li>
        </ol>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Financial, Tax &amp; Estimate Disclaimer
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">Last Updated: 2026-12-16</p>
      </header>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <section className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Not Professional Tax, Legal, or Financial Advice
          </h2>
          <p>
            All calculators on {SITE_NAME}—including Sales Tax, VAT, GST, and Freelance Tax Buffer
            tools—perform mathematical modeling based solely on percentages and figures entered by
            you or drawn from general public headline rates. They are{" "}
            <strong>not professional tax, accounting, legal, or investment advice</strong>. Always
            consult a qualified CPA, chartered accountant, or tax attorney regarding filing duties,
            nexus, deductions, and compliance.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Estimates &amp; Editable Assumptions
          </h2>
          <p>
            Marketplace commissions, payment processor surcharges, creator monetization RPMs, and AI
            API token rates vary by region, account tier, product category, and seasonal advertiser
            demand. Creator revenue numbers (YouTube RPM, Shorts, TikTok, Twitch, Podcast, and
            Newsletter) are scenario estimates and never income guarantees.
          </p>
        </section>

        <section className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            Non-Affiliation &amp; Advertising Disclosure
          </h2>
          <p>
            {SITE_NAME} is an independent tool platform and is not affiliated with, sponsored by, or
            endorsed by Etsy, eBay, Amazon, Shopify, TikTok, Walmart, Depop, Poshmark, Mercari,
            Stripe, PayPal, Wise, Payoneer, Upwork, Fiverr, YouTube, Twitch, OpenAI, Google, or
            Anthropic. When Google AdSense is enabled, advertisements displayed in designated slots
            are served independently from calculator logic and do not constitute endorsements.
          </p>
        </section>

        <p className="text-xs text-[var(--text-secondary)]">
          <strong>[OWNER REVIEW REQUIRED]</strong>: Confirm operator disclosure details in{" "}
          <Link href="/about" className="font-medium text-[var(--accent)] hover:underline">
            About Us
          </Link>{" "}
          and{" "}
          <Link href="/contact" className="font-medium text-[var(--accent)] hover:underline">
            Contact Us
          </Link>{" "}
          before going live.
        </p>
      </div>
    </article>
  );
}
