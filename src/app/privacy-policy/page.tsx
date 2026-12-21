import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy explaining browser-local calculator execution, preferences, analytics, and future Google AdSense cookie disclosures for ${SITE_NAME}.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </li>
        </ol>
      </nav>

      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          Template Effective Date: [INSERT LAUNCH DATE] · Last Updated: 2026-12-16
        </p>
      </header>

      <section className="rounded-2xl border border-[var(--warning)]/40 bg-[var(--warning-bg)] p-5 text-xs leading-relaxed text-[var(--warning)]">
        <strong>[OWNER REVIEW REQUIRED]</strong>: Review this policy template with qualified legal
        counsel where required (especially for GDPR/UK-GDPR, CCPA/CPRA, or ePrivacy consent banners),
        and replace bracketed domain and contact placeholders before launching publicly.
      </section>

      <div className="space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            1. Client-Side Calculator Data
          </h2>
          <p>
            All numerical inputs entered into {SITE_NAME} calculators (such as product prices,
            margins, revenues, tax rates, and API token estimates) are processed locally inside your
            web browser. {SITE_NAME} does not store, sell, or transmit your calculator inputs to any
            server database.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            2. Local Preferences (Theme Storage)
          </h2>
          <p>
            If you manually switch between Light and Dark themes using the header toggle,{" "}
            {SITE_NAME} saves your theme choice in your browser&apos;s <code>localStorage</code>{" "}
            under the key <code>color-scheme</code> so the site remembers your visual preference
            across page loads.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            3. Google AdSense & Advertising Cookies (When Enabled)
          </h2>
          <p>
            {SITE_NAME} is structured to support Google AdSense upon publisher verification and
            approval. When Google AdSense is enabled on this domain:
          </p>
          <ul className="list-disc space-y-1.5 pl-5">
            <li>
              Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s
              prior visits to this website or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to
              visitors based on their visit to this site and/or other sites on the Internet.
            </li>
            <li>
              Users may opt out of personalized advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent)] hover:underline"
              >
                Google Ads Settings
              </a>{" "}
              or{" "}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent)] hover:underline"
              >
                aboutads.info
              </a>
              .
            </li>
            <li>
              <strong>[OWNER REVIEW REQUIRED]</strong>: If serving traffic in the EEA, UK, or
              Switzerland with AdSense active, enable Google&apos;s certified Consent Management
              Platform (CMP) banner inside AdSense Privacy &amp; Messaging.
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            4. Standard Server Logs & External Links
          </h2>
          <p>
            Our hosting provider (e.g., Vercel) may automatically log standard request metadata such
            as IP address, user agent, and timestamps for security and reliability. Calculator pages
            also link to official external platform pricing documentation; we are not responsible for
            the privacy practices of external websites.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[var(--text-primary)]">
            5. Privacy Contact
          </h2>
          <p>
            For privacy questions or data requests, contact{" "}
            <strong>[INSERT VERIFIED PRIVACY EMAIL — e.g. privacy@yourdomain.com]</strong> on{" "}
            <strong>[INSERT PRODUCTION DOMAIN]</strong>.
          </p>
        </section>
      </div>
    </article>
  );
}
