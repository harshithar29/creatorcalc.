import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { CalculatorDefinition } from "@/lib/types";

interface CalculatorCardProps {
  calculator: CalculatorDefinition;
  showCategoryBadge?: boolean;
}

export function CalculatorCard({
  calculator,
  showCategoryBadge = true,
}: CalculatorCardProps) {
  return (
    <Link
      href={`/calculators/${calculator.slug}`}
      className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] hover:shadow-md"
    >
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {showCategoryBadge && (
            <span className="inline-flex items-center rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
              {calculator.categoryLabel}
            </span>
          )}
          <span className="inline-flex items-center rounded-md border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
            {calculator.supportsCurrencySelector
              ? `6 Currencies`
              : calculator.defaultCurrency === "USD" && calculator.category === "ai-technology"
                ? "USD API Rates"
                : "Global %"}
          </span>
        </div>

        <h3 className="text-base font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent)]">
          {calculator.name}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          {calculator.tagline}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs font-semibold text-[var(--accent)]">
        <span>Open calculator</span>
        <ArrowUpRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
