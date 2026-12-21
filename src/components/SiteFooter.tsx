import { Calculator } from "lucide-react";
import Link from "next/link";
import { CATEGORIES } from "@/data/categories";
import { ALL_CALCULATORS } from "@/lib/calculators";

export function SiteFooter() {
  const popularCalcs = ALL_CALCULATORS.filter((c) => c.popular).slice(0, 8);

  return (
    <footer className="mt-20 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-lg font-bold text-[var(--text-primary)]"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-ink)]">
                <Calculator className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>CreatorCalc</span>
            </Link>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              50 transparent financial, marketplace, creator economy, AI API, and business
              calculators built with separated pricing assumptions and source citations.
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              All calculations run locally in your browser. Outputs are informational estimates,
              not professional tax, legal, or accounting advice.
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Categories
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/calculators"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                >
                  All 50 Calculators
                </Link>
              </li>
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Popular Calculators
            </h2>
            <ul className="space-y-2 text-sm">
              {popularCalcs.map((calc) => (
                <li key={calc.slug}>
                  <Link
                    href={`/calculators/${calc.slug}`}
                    className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                  >
                    {calc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-[var(--text-primary)]">
              Information & Policies
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                >
                  About Us & Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                >
                  Terms and Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                >
                  Financial & Tax Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-[var(--text-secondary)] hover:text-[var(--accent)] hover:underline"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} CreatorCalc. All rights reserved.</p>
          <p>Supports USD, GBP, CAD, AUD, EUR & INR · Independent calculator suite</p>
        </div>
      </div>
    </footer>
  );
}
