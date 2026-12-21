import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">404</p>
      <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)]">
        Calculator or page not found
      </h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        The requested route does not exist on CreatorCalc. Browse all 50 financial and creator
        calculators below.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--accent-ink)]"
        >
          Back to Home
        </Link>
        <Link
          href="/calculators"
          className="inline-flex min-h-11 items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-4 py-2 text-sm font-semibold text-[var(--text-primary)]"
        >
          Browse All 50 Tools
        </Link>
      </div>
    </div>
  );
}
