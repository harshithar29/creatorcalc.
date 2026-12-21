import type { Metadata } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getAdSensePublisherId, getSiteUrl, SITE_NAME } from "@/lib/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} — 50 Financial, Creator, E-Commerce & AI Calculators`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "50 transparent financial, e-commerce marketplace, freelance payment, creator economy, AI API, and business calculators supporting 6 global currencies.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Complete Global Calculator Platform`,
    description:
      "Calculate marketplace fees, payment processing, creator payouts, AI API token budgets, and profit margins with verifiable pricing assumptions.",
    url: siteUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const COLOR_SCHEME_SCRIPT = `
try {
  var saved = localStorage.getItem("color-scheme");
  var meta = document.querySelector('meta[name="color-scheme"]');
  if (meta && (saved === "light" || saved === "dark")) {
    meta.content = saved;
  }
} catch (e) {}
`.trim();

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const publisherId = getAdSensePublisherId();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_SCRIPT }} />
      </head>
      <body className="min-h-screen antialiased">
        {publisherId && (
          <Script
            id="google-adsense-script"
            async
            strategy="afterInteractive"
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
            crossOrigin="anonymous"
          />
        )}

        <a
          href="#main-content"
          className="visually-hidden rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-[var(--accent-ink)] focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to main content
        </a>

        <SiteHeader />

        <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>

        <SiteFooter />
      </body>
    </html>
  );
}
