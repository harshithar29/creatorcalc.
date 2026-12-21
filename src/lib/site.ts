export const SITE_NAME = "CreatorCalc";
export const SITE_TAGLINE =
  "Financial, E-commerce, Creator Economy, AI API & Business Calculators";

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://creatorcalc.example.com";
  return raw.replace(/\/+$/, "");
}

export function getAdSensePublisherId(): string {
  return process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() || "";
}
