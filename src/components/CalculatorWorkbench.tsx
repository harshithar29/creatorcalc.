"use client";

import {
  AlertCircle,
  Check,
  Copy,
  Info,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import { useId, useMemo, useState } from "react";
import { STRIPE_RATES_BY_CURRENCY } from "@/data/pricing-config";
import {
  getCalculatorBySlug,
  getDefaultValues,
  runCalculation,
} from "@/lib/calculators";
import { CURRENCIES, CURRENCY_LIST } from "@/lib/currencies";
import type {
  CalculatorField,
  CalculatorPreset,
  CalculatorValues,
  CurrencyCode,
} from "@/lib/types";
import { AdSlot } from "./AdSlot";

interface CalculatorWorkbenchProps {
  slug: string;
}

export function CalculatorWorkbench({ slug }: CalculatorWorkbenchProps) {
  const calculator = getCalculatorBySlug(slug);
  const baseId = useId();

  const [currency, setCurrency] = useState<CurrencyCode>(
    calculator?.defaultCurrency ?? "USD"
  );
  const [values, setValues] = useState<CalculatorValues>(() =>
    calculator ? getDefaultValues(calculator) : {}
  );
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [activePresetId, setActivePresetId] = useState<string | null>(
    calculator?.presets?.[0]?.id ?? null
  );
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (!calculator) return null;
    return runCalculation(calculator.slug, values, currency);
  }, [calculator, values, currency]);

  if (!calculator || !result) {
    return null;
  }

  const availableCurrencies = calculator.allowedCurrencies
    ? CURRENCY_LIST.filter((c) => calculator.allowedCurrencies?.includes(c.code))
    : CURRENCY_LIST;

  const activeCurrencyConfig = CURRENCIES[currency];

  function handleFieldChange(fieldId: string, nextValue: string | number | boolean) {
    setActivePresetId(null);
    setValues((prev) => ({ ...prev, [fieldId]: nextValue }));
  }

  function handleBlur(fieldId: string) {
    setTouched((prev) => ({ ...prev, [fieldId]: true }));
  }

  function handleCurrencyChange(nextCurrency: CurrencyCode) {
    setCurrency(nextCurrency);
    if (calculator?.slug === "stripe-fee-calculator") {
      const rate = STRIPE_RATES_BY_CURRENCY[nextCurrency];
      if (rate) {
        setValues((prev) => ({
          ...prev,
          feePercent: rate.domesticPercent,
          fixedFee: rate.domesticFixed,
          internationalSurchargePercent: rate.internationalSurcharge,
          fxConversionPercent: rate.fxPercent,
        }));
        setActivePresetId(`stripe-${nextCurrency.toLowerCase()}`);
      }
    }
  }

  function handleApplyPreset(preset: CalculatorPreset) {
    if (preset.currency) {
      setCurrency(preset.currency);
    }
    setValues((prev) => ({ ...prev, ...preset.values }));
    setActivePresetId(preset.id);
    setTouched({});
  }

  function handleReset() {
    if (!calculator) return;
    setCurrency(calculator.defaultCurrency);
    setValues(getDefaultValues(calculator));
    setActivePresetId(calculator.presets?.[0]?.id ?? null);
    setTouched({});
  }

  async function handleCopySummary() {
    if (!calculator || !result || !result.valid) return;
    const lines = [
      `${calculator.name} (${currency})`,
      `${result.primaryLabel}: ${result.primaryValue}`,
      ...(result.primarySubtext ? [result.primarySubtext] : []),
      "",
      "Breakdown:",
      ...result.breakdown.map((b) => `- ${b.label}: ${b.value}`),
      ...(result.reverseCalculation
        ? ["", `${result.reverseCalculation.label}: ${result.reverseCalculation.value}`]
        : []),
      "",
      "Note: Calculated via CreatorCalc (estimates are not professional financial or tax advice).",
    ].join("\n");

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  function renderFieldControl(field: CalculatorField) {
    const inputId = `${baseId}-${field.id}`;
    const hintId = `${inputId}-hint`;
    const errorId = `${inputId}-error`;
    const rawValue = values[field.id] ?? field.defaultValue;
    const errorMessage = result?.errors[field.id];
    const showError = Boolean(errorMessage) && Boolean(touched[field.id] ?? true);

    const describedByIds: string[] = [];
    if (field.helpText) describedByIds.push(hintId);
    if (showError) describedByIds.push(errorId);

    if (field.type === "checkbox") {
      return (
        <div key={field.id} className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 p-3.5">
          <div className="flex items-start gap-3">
            <input
              id={inputId}
              name={field.id}
              type="checkbox"
              checked={Boolean(rawValue)}
              onChange={(e) => handleFieldChange(field.id, e.target.checked)}
              aria-describedby={describedByIds.length ? describedByIds.join(" ") : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded border-[var(--border-control)]"
            />
            <div>
              <label htmlFor={inputId} className="cursor-pointer text-sm font-medium text-[var(--text-primary)]">
                {field.label}
              </label>
              {field.helpText && (
                <p id={hintId} className="mt-1 text-xs text-[var(--text-secondary)]">
                  {field.helpText}
                </p>
              )}
            </div>
          </div>
        </div>
      );
    }

    if (field.type === "radio" && field.options) {
      return (
        <fieldset key={field.id} className="space-y-2">
          <legend className="text-sm font-semibold text-[var(--text-primary)]">
            {field.label}
          </legend>
          {field.helpText && (
            <p id={hintId} className="text-xs text-[var(--text-secondary)]">
              {field.helpText}
            </p>
          )}
          <div className="grid gap-2 sm:grid-cols-2">
            {field.options.map((opt) => {
              const optId = `${inputId}-${opt.value}`;
              const checked = String(rawValue) === opt.value;
              return (
                <label
                  key={opt.value}
                  htmlFor={optId}
                  className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    checked
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                      : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)]"
                  }`}
                >
                  <input
                    id={optId}
                    type="radio"
                    name={field.id}
                    value={opt.value}
                    checked={checked}
                    onChange={(e) => handleFieldChange(field.id, e.target.value)}
                    className="h-4 w-4 shrink-0"
                  />
                  <span>{opt.label}</span>
                </label>
              );
            })}
          </div>
        </fieldset>
      );
    }

    if (field.type === "select" && field.options) {
      return (
        <div key={field.id} className="flex flex-col gap-1.5">
          <label htmlFor={inputId} className="text-sm font-semibold text-[var(--text-primary)]">
            {field.label}
          </label>
          {field.helpText && (
            <span id={hintId} className="text-xs text-[var(--text-secondary)]">
              {field.helpText}
            </span>
          )}
          <select
            id={inputId}
            name={field.id}
            value={String(rawValue)}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            aria-invalid={showError ? "true" : "false"}
            aria-describedby={describedByIds.length ? describedByIds.join(" ") : undefined}
            className="calc-input w-full px-3.5 py-2.5"
          >
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      );
    }

    const prefixSymbol =
      field.type === "currency" ? activeCurrencyConfig.symbol : undefined;
    const suffixText = field.type === "percent" ? "%" : field.unit;

    return (
      <div key={field.id} className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-sm font-semibold text-[var(--text-primary)]">
          {field.label}
        </label>
        {field.helpText && (
          <span id={hintId} className="text-xs text-[var(--text-secondary)]">
            {field.helpText}
          </span>
        )}
        <div className="relative flex items-center">
          {prefixSymbol && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 text-sm font-semibold text-[var(--text-secondary)]"
            >
              {prefixSymbol}
            </span>
          )}
          <input
            id={inputId}
            name={field.id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            spellCheck={false}
            value={String(rawValue)}
            onChange={(e) => handleFieldChange(field.id, e.target.value)}
            onBlur={() => handleBlur(field.id)}
            placeholder={field.placeholder ?? "0"}
            aria-invalid={showError ? "true" : "false"}
            aria-describedby={describedByIds.length ? describedByIds.join(" ") : undefined}
            className={`calc-input tabular-nums w-full py-2.5 ${
              prefixSymbol ? "pl-10" : "pl-3.5"
            } ${suffixText ? "pr-10" : "pr-3.5"}`}
          />
          {suffixText && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3.5 text-sm font-semibold text-[var(--text-secondary)]"
            >
              {suffixText}
            </span>
          )}
        </div>
        {showError && errorMessage && (
          <div
            id={errorId}
            role="alert"
            className="flex items-center gap-1.5 text-xs font-medium text-[var(--danger)]"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Error: {errorMessage}</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <section aria-labelledby={`${baseId}-workbench-heading`}>
      <h2 id={`${baseId}-workbench-heading`} className="visually-hidden">
        Interactive Calculator
      </h2>

      {/* Dedicated AdSense placement cleanly separated above calculator controls */}
      <AdSlot slotName="above-calculator" format="horizontal" />

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Input Form Column */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6 lg:col-span-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-soft)] px-3 py-1 text-xs font-semibold text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {calculator.estimateBadgeLabel}
              </span>
            </div>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset defaults
            </button>
          </div>

          {/* Currency selector or currency disclosure */}
          <div className="mb-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 p-4">
            {calculator.supportsCurrencySelector ? (
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <label
                  htmlFor={`${baseId}-currency`}
                  className="text-sm font-semibold text-[var(--text-primary)]"
                >
                  Calculation Currency
                </label>
                <select
                  id={`${baseId}-currency`}
                  value={currency}
                  onChange={(e) => handleCurrencyChange(e.target.value as CurrencyCode)}
                  className="calc-input min-w-44 px-3 py-2 text-sm"
                >
                  {availableCurrencies.map((cur) => (
                    <option key={cur.code} value={cur.code}>
                      {cur.code} ({cur.symbol}) — {cur.name}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-[var(--text-primary)]">
                  Calculation Unit / Billing Currency
                </span>
                <span className="rounded-md bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--text-primary)]">
                  {calculator.category === "ai-technology" ? "USD ($)" : "Ratio / %"}
                </span>
              </div>
            )}
            <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {calculator.currencyPolicyNote}
            </p>
          </div>

          {/* Regional / Plan / Tier Presets */}
          {calculator.presets && calculator.presets.length > 0 && (
            <div className="mb-6">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                Quick Presets (Editable Below)
              </p>
              <div className="flex flex-wrap gap-2">
                {calculator.presets.map((preset) => {
                  const isSelected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      aria-pressed={isSelected}
                      className={`min-h-10 rounded-lg border px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                        isSelected
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                          : "border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <form
            onSubmit={(e) => e.preventDefault()}
            noValidate
            className="space-y-5"
            aria-label={`${calculator.name} inputs`}
          >
            {calculator.fields.map((field) => renderFieldControl(field))}
          </form>
        </div>

        {/* Results Panel Column */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  {result.primaryLabel}
                </p>
                <p
                  aria-live="polite"
                  className="tabular-nums mt-1 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
                >
                  {result.primaryValue}
                </p>
                {result.primarySubtext && (
                  <p className="tabular-nums mt-1.5 text-sm font-medium text-[var(--text-secondary)]">
                    {result.primarySubtext}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleCopySummary}
                disabled={!result.valid}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent)] disabled:opacity-50"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy summary</span>
                  </>
                )}
              </button>
            </div>

            {result.secondaryMetrics.length > 0 && (
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {result.secondaryMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/50 p-3.5"
                  >
                    <p className="text-xs font-medium text-[var(--text-secondary)]">
                      {metric.label}
                    </p>
                    <p className="tabular-nums mt-1 text-base font-bold text-[var(--text-primary)]">
                      {metric.value}
                    </p>
                    {metric.sublabel && (
                      <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                        {metric.sublabel}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {result.reverseCalculation && (
              <div className="mt-5 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)]/50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Reverse Calculation
                </p>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {result.reverseCalculation.label}
                  </span>
                  <span className="tabular-nums text-lg font-bold text-[var(--accent)]">
                    {result.reverseCalculation.value}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  {result.reverseCalculation.description}
                </p>
              </div>
            )}

            {/* Itemized Breakdown Table */}
            {result.breakdown.length > 0 && (
              <div className="mt-6">
                <h3
                  id={`${baseId}-breakdown-title`}
                  className="mb-3 text-sm font-semibold text-[var(--text-primary)]"
                >
                  Detailed Calculation Breakdown
                </h3>
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby={`${baseId}-breakdown-title`}
                  className="table-wrapper"
                >
                  <table className="text-sm">
                    <thead>
                      <tr>
                        <th scope="col" className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                          Line Item
                        </th>
                        <th scope="col" className="text-right text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                          Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.breakdown.map((row) => {
                        const isTotal = row.type === "total";
                        const isDebit = row.type === "debit";
                        return (
                          <tr
                            key={row.label}
                            className={isTotal ? "bg-[var(--bg-subtle)]/70 font-bold" : ""}
                          >
                            <th scope="row" className="font-medium text-[var(--text-primary)]">
                              {row.label}
                            </th>
                            <td
                              className={`tabular-nums text-right font-mono text-sm ${
                                isTotal
                                  ? "font-bold text-[var(--accent)]"
                                  : isDebit
                                    ? "text-[var(--danger)]"
                                    : "text-[var(--text-primary)]"
                              }`}
                            >
                              {row.value}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Estimate & Tax Disclaimers */}
            {result.notes.length > 0 && (
              <div className="mt-5 space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/40 p-4 text-xs leading-relaxed text-[var(--text-secondary)]">
                {result.notes.map((note) => (
                  <p key={note} className="flex items-start gap-2">
                    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                    <span>{note}</span>
                  </p>
                ))}
              </div>
            )}

            {calculator.isTaxRelated && (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[var(--warning)]/40 bg-[var(--warning-bg)] p-4 text-xs leading-relaxed text-[var(--warning)]">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  <strong>Informational Estimate Only — Not Tax Advice:</strong> Statutory tax rules,
                  deductions, nexus thresholds, and filing brackets vary by jurisdiction and individual
                  circumstances. Consult a qualified accountant or CPA before filing taxes.
                </span>
              </div>
            )}
          </div>

          {/* Dedicated AdSense placement below result box, separated from interactive controls */}
          <AdSlot slotName="below-result" format="auto" />
        </div>
      </div>
    </section>
  );
}
