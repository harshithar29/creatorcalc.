import type { CurrencyCode, CurrencyConfig } from "./types";

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    code: "USD",
    symbol: "$",
    name: "US Dollar",
    locale: "en-US",
    decimals: 2,
  },
  GBP: {
    code: "GBP",
    symbol: "£",
    name: "British Pound",
    locale: "en-GB",
    decimals: 2,
  },
  CAD: {
    code: "CAD",
    symbol: "CA$",
    name: "Canadian Dollar",
    locale: "en-CA",
    decimals: 2,
  },
  AUD: {
    code: "AUD",
    symbol: "A$",
    name: "Australian Dollar",
    locale: "en-AU",
    decimals: 2,
  },
  EUR: {
    code: "EUR",
    symbol: "€",
    name: "Euro",
    locale: "en-IE",
    decimals: 2,
  },
  INR: {
    code: "INR",
    symbol: "₹",
    name: "Indian Rupee",
    locale: "en-IN",
    decimals: 2,
  },
};

export const CURRENCY_LIST: CurrencyConfig[] = Object.values(CURRENCIES);

export function isValidCurrencyCode(value: string): value is CurrencyCode {
  return value in CURRENCIES;
}

export function formatCurrency(
  amount: number,
  currency: CurrencyCode = "USD",
  options?: {
    minimumFractionDigits?: number;
    maximumFractionDigits?: number;
    compact?: boolean;
  }
): string {
  if (!Number.isFinite(amount)) {
    return "—";
  }

  const config = CURRENCIES[currency] ?? CURRENCIES.USD;
  const minDigits = options?.minimumFractionDigits ?? config.decimals;
  const maxDigits = Math.max(minDigits, options?.maximumFractionDigits ?? config.decimals);

  return new Intl.NumberFormat(config.locale, {
    style: "currency",
    currency: config.code,
    minimumFractionDigits: minDigits,
    maximumFractionDigits: maxDigits,
    notation: options?.compact ? "compact" : "standard",
  }).format(Object.is(amount, -0) ? 0 : amount);
}

export function formatMicroCurrency(
  amount: number,
  currency: CurrencyCode = "USD"
): string {
  if (!Number.isFinite(amount)) {
    return "—";
  }
  const abs = Math.abs(amount);
  const maxDecimals = abs > 0 && abs < 0.01 ? 6 : abs < 1 ? 4 : 2;
  return formatCurrency(amount, currency, {
    minimumFractionDigits: 2,
    maximumFractionDigits: maxDecimals,
  });
}

export function formatPercent(value: number, decimals = 2): string {
  if (!Number.isFinite(value)) {
    return "—";
  }
  const clean = Object.is(value, -0) ? 0 : value;
  return `${clean.toFixed(decimals)}%`;
}

export function formatNumber(value: number, decimals = 0): string {
  if (!Number.isFinite(value)) {
    return "—";
  }
  const clean = Object.is(value, -0) ? 0 : value;
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(clean);
}
