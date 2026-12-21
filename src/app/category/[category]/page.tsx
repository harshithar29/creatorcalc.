import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalculatorCard } from "@/components/CalculatorCard";
import { CATEGORIES, CATEGORY_MAP } from "@/data/categories";
import { getCalculatorsByCategory } from "@/lib/calculators";
import { getSiteUrl, SITE_NAME } from "@/lib/site";
import type { CategorySlug } from "@/lib/types";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_MAP[category as CategorySlug];
  if (!meta) return {};

  return {
    title: `${meta.name} Calculators`,
    description: meta.description,
    alternates: {
      canonical: `/category/${meta.slug}`,
    },
    openGraph: {
      title: `${meta.name} Calculators | ${SITE_NAME}`,
      description: meta.description,
      url: `${getSiteUrl()}/category/${meta.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const meta = CATEGORY_MAP[category as CategorySlug];
  if (!meta) notFound();

  const items = getCalculatorsByCategory(meta.slug);

  return (
    <div className="space-y-10">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--text-secondary)]">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/" className="hover:text-[var(--accent)] hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/calculators" className="hover:text-[var(--accent)] hover:underline">
              Calculators
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="font-semibold text-[var(--text-primary)]">
            {meta.name}
          </li>
        </ol>
      </nav>

      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
        <span className="inline-flex rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
          {items.length} Calculators
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          {meta.name}
        </h1>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--text-secondary)]">
          {meta.description}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((calc) => (
          <CalculatorCard key={calc.slug} calculator={calc} showCategoryBadge={false} />
        ))}
      </div>

      <section aria-labelledby="other-cats-heading" className="border-t border-[var(--border-subtle)] pt-8">
        <h2 id="other-cats-heading" className="mb-4 text-lg font-bold text-[var(--text-primary)]">
          Explore Other Categories
        </h2>
        <div className="flex flex-wrap gap-3">
          {CATEGORIES.filter((c) => c.slug !== meta.slug).map((other) => (
            <Link
              key={other.slug}
              href={`/category/${other.slug}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {other.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
