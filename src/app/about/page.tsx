import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Methodology",
  description: `Learn how ${SITE_NAME} builds transparent financial, marketplace, creator, AI API, and business calculators with separated source-verified fee assumptions.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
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
            About Us
          </li>
        </ol>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          About {SITE_NAME}
        </h1>
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">
          {SITE_NAME} is an independent suite of 50 specialized calculators built for e-commerce
          merchants, freelancers, content creators, AI engineers, and small online businesses.
        </p>
      </header>

      <section className="space-y-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
        <h2 className="text-xl font-bold text-[var(--text-primary)]">Our Calculation Principles</h2>
        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          <li>
            <strong>Separated Assumptions:</strong> External platform percentages, fixed transaction
            fees, tax slabs, and API token rates are maintained separately from mathematical formulas
            and remain editable by the user.
          </li>
          <li>
            <strong>Source Attribution:</strong> Every platform-specific model lists its region,
            schedule version, verification date, and direct reference link to official platform
            documentation.
          </li>
          <li>
            <strong>No Hidden Currency Conversion Distortion:</strong> Selecting USD, GBP, CAD, AUD,
            EUR, or INR formats calculations natively or switches to published regional fee schedules
            where applicable rather than silently applying unverified exchange rates.
          </li>
          <li>
            <strong>Client-Side Privacy:</strong> All 50 calculators execute directly inside your
            browser without transmitting financial numbers to external databases or paid third-party
            APIs.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[var(--warning)]/40 bg-[var(--warning-bg)] p-6 text-sm leading-relaxed text-[var(--warning)]">
        <h2 className="font-bold">Owner Information Notice (Review Before Publishing)</h2>
        <p className="mt-2">
          <strong>[OWNER REVIEW REQUIRED]</strong>: Before submitting your domain for Google AdSense
          or public indexing, add your verified operator name/brand background, editorial contact
          details, and jurisdiction details here. Do not publish placeholder text unchanged.
        </p>
      </section>
    </article>
  );
}
