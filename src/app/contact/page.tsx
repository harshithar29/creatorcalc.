import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `How to report fee schedule updates, formula feedback, or business inquiries for ${SITE_NAME}.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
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
            Contact Us
          </li>
        </ol>
      </nav>

      <header className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Contact {SITE_NAME}
        </h1>
        <p className="text-base leading-relaxed text-[var(--text-secondary)]">
          We welcome reports on updated marketplace fees, API token price changes, tax rate updates,
          or formula improvements.
        </p>
      </header>

      <section className="rounded-2xl border border-[var(--warning)]/40 bg-[var(--warning-bg)] p-6 text-sm leading-relaxed text-[var(--warning)]">
        <h2 className="font-bold">Operator Contact Details — Owner Review Required</h2>
        <p className="mt-2">
          <strong>[OWNER REVIEW REQUIRED]</strong>: {SITE_NAME} intentionally avoids inventing fake
          email addresses or office locations. Before deploying to production and applying for Google
          AdSense, update this section with your real domain email (for example,{" "}
          <code>contact@yourdomain.com</code>) or link to a live contact form endpoint (such as
          Formspree, Resend, or a custom Next.js API route).
        </p>
        <ul className="mt-4 list-disc space-y-1.5 pl-5">
          <li>
            <strong>Support Email:</strong> [INSERT VERIFIED SUPPORT EMAIL BEFORE LAUNCH]
          </li>
          <li>
            <strong>Operator / Business Entity:</strong> [INSERT LEGAL NAME OR BUSINESS NAME]
          </li>
          <li>
            <strong>Mailing Address (if required locally):</strong> [INSERT VERIFIED ADDRESS OR
            REMOVE IF NOT APPLICABLE]
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <h2 className="text-lg font-bold text-[var(--text-primary)]">
          Reporting a Platform Fee Change
        </h2>
        <p className="mt-2">
          When reporting a fee or pricing schedule change, please include the calculator URL, the
          platform region (e.g., US, UK, EU, Canada, Australia, India), and a direct link to the
          platform&apos;s official published pricing documentation so we can verify and update our
          assumptions registry.
        </p>
      </section>
    </article>
  );
}
