"use client";

import { Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORIES } from "@/data/categories";
import { ALL_CALCULATORS } from "@/lib/calculators";
import type { CategorySlug } from "@/lib/types";
import { CalculatorCard } from "./CalculatorCard";

interface CalculatorDirectoryProps {
  initialCategory?: CategorySlug | "all";
  showCategorySectionsWhenUnfiltered?: boolean;
}

export function CalculatorDirectory({
  initialCategory = "all",
  showCategorySectionsWhenUnfiltered = true,
}: CalculatorDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<CategorySlug | "all">(
    initialCategory
  );

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCalculators = useMemo(() => {
    return ALL_CALCULATORS.filter((calc) => {
      if (selectedCategory !== "all" && calc.category !== selectedCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      const haystack = `${calc.name} ${calc.shortName} ${calc.categoryLabel} ${calc.tagline} ${calc.slug}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [normalizedQuery, selectedCategory]);

  const isFiltered = normalizedQuery.length > 0 || selectedCategory !== "all";

  return (
    <div>
      {/* Semantic <search> landmark */}
      <search className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-sm sm:p-5">
        <form
          onSubmit={(e) => e.preventDefault()}
          className="flex flex-col gap-4"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <label htmlFor="calc-directory-search" className="visually-hidden">
              Search all 50 calculators
            </label>
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
              <input
                id="calc-directory-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 50 calculators (e.g. Etsy, Stripe, YouTube RPM, OpenAI, GST, Break-even)..."
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck={false}
                className="calc-input w-full pl-11 pr-10"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div
            role="group"
            aria-label="Filter by calculator category"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`min-h-10 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === "all"
                  ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
              }`}
            >
              All 50 Tools
            </button>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.slug;
              const count = ALL_CALCULATORS.filter((c) => c.category === cat.slug).length;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setSelectedCategory(cat.slug)}
                  aria-pressed={active}
                  className={`min-h-10 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>
        </form>

        <p aria-live="polite" className="mt-3 text-xs font-medium text-[var(--text-secondary)]">
          Showing {filteredCalculators.length} of {ALL_CALCULATORS.length} calculators
          {normalizedQuery ? ` matching "${query.trim()}"` : ""}
        </p>
      </search>

      {/* Directory Grid */}
      {isFiltered || !showCategorySectionsWhenUnfiltered ? (
        <div className="mt-8">
          {filteredCalculators.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
              <p className="text-base font-semibold text-[var(--text-primary)]">
                No calculators matched your search
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Try searching for a platform name (Etsy, Stripe, Shopify, OpenAI) or metric
                (margin, tax, RPM).
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setSelectedCategory("all");
                }}
                className="mt-4 inline-flex min-h-11 items-center rounded-lg bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)]"
              >
                Reset search & filters
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCalculators.map((calc) => (
                <CalculatorCard key={calc.slug} calculator={calc} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="mt-10 space-y-12">
          {CATEGORIES.map((category, idx) => {
            const items = ALL_CALCULATORS.filter((c) => c.category === category.slug);
            return (
              <section
                key={category.slug}
                aria-labelledby={`dir-cat-${category.slug}`}
                className={idx >= 1 ? "deferred-section" : undefined}
              >
                <div className="mb-4 flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
                  <div>
                    <h3
                      id={`dir-cat-${category.slug}`}
                      className="text-xl font-bold text-[var(--text-primary)]"
                    >
                      {category.name} ({items.length})
                    </h3>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((calc) => (
                    <CalculatorCard
                      key={calc.slug}
                      calculator={calc}
                      showCategoryBadge={false}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
