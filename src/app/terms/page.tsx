import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms and conditions governing informational use of ${SITE_NAME} calculators, estimates, and external source links.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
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
            Terms and Conditions
          </li>
        </ol>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Terms and Conditions
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Template Effective Date: [INSERT LAUNCH DATE] · Last Updated: 2026-12-16
        </p>
      </header>

      <section className="rounded-2xl border border-[var(--warning)]/40 bg-[var(--warning-bg)] p-5 text-xs leading-relaxed text-[var(--warning)]">
        <strong>[OWNER REVIEW REQUIRED]</strong>: Insert your governing jurisdiction, legal operator
        name, and support email before publishing to a live custom domain.
      </section>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">1. Informational Use Only</h2>
          <p>
            By accessing {SITE_NAME}, you agree that all calculators, worked examples, fee schedules,
            and projections are provided strictly for general educational and informational planning
            purposes. Nothing on {SITE_NAME} constitutes financial, investment, legal, accounting, or
            tax advice.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            2. User Verification Responsibility
          </h2>
          <p>
            Third-party marketplace fees (Etsy, eBay, Amazon, Shopify, TikTok Shop, etc.), payment
            processor pricing, API model prices, and statutory tax slabs change frequently and differ
            by account tier, category, and jurisdiction. You are solely responsible for verifying
            final pricing, fees, and taxes against official provider contracts and tax authorities
            before making commercial or compliance decisions.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            3. Intellectual Property & Acceptable Use
          </h2>
          <p>
            You may use {SITE_NAME} for personal or commercial planning calculations. Automated
            scraping, abusive denial-of-service requests, or republishing full pages as your own
            without permission is prohibited. Third-party trademarks referenced on calculator pages
            remain the property of their respective owners and do not imply endorsement or
            affiliation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            4. Limitation of Liability & &ldquo;As-Is&rdquo; Basis
          </h2>
          <p>
            {SITE_NAME} is provided on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis
            without warranties of any kind. To the maximum extent permitted by law,{" "}
            <strong>[INSERT OPERATOR LEGAL ENTITY]</strong> shall not be liable for any direct,
            indirect, incidental, or consequential damages resulting from reliance on calculator
            outputs.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">5. Governing Law</h2>
          <p>
            These terms are governed by the laws of <strong>[INSERT JURISDICTION / COUNTRY]</strong>.
            Questions regarding these terms may be sent to{" "}
            <strong>[INSERT VERIFIED LEGAL/CONTACT EMAIL]</strong>.
          </p>
        </section>
      </div>
    </article>
  );
}
