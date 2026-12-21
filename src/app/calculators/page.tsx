import type { Metadata } from "next";
import Link from "next/link";
import { CalculatorDirectory } from "@/components/CalculatorDirectory";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "All 50 Calculators Directory",
  description: `Search and filter all 50 financial, marketplace, freelance, creator economy, AI API, and business profit calculators on ${SITE_NAME}.`,
  alternates: {
    canonical: "/calculators",
  },
};

export default function AllCalculatorsPage() {
  return (
    <div className="space-y-8">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--text-secondary)]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[var(--accent)] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[var(--text-primary)]">
            All 50 Calculators
          </li>
        </ol>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          All 50 Financial & Creator Calculators
        </h1>
        <p className="max-w-3xl text-base text-[var(--text-secondary)]">
          Browse every calculator across E-commerce, Freelancing & Payments, Creator Economy, AI &
          Technology, and Business & Profit.
        </p>
      </header>

      <CalculatorDirectory showCategorySectionsWhenUnfiltered />
    </div>
  );
}
