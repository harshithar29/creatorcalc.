import type { CalculatorField, CalculatorValues } from "./types";

export const MAX_SAFE_CALC_VALUE = 1_000_000_000_000;

export function roundTo(value: number, decimals = 2): number {
  if (!Number.isFinite(value)) return 0;
  const factor = 10 ** decimals;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return Object.is(rounded, -0) ? 0 : rounded;
}

export function parseNumericValue(
  raw: string | number | boolean | undefined
): { valid: boolean; value: number; reason?: string } {
  if (typeof raw === "boolean") {
    return { valid: false, value: 0, reason: "Enter a valid number." };
  }
  if (typeof raw === "number") {
    if (!Number.isFinite(raw)) {
      return { valid: false, value: 0, reason: "Number is out of range." };
    }
    return { valid: true, value: raw };
  }
  if (raw === undefined || raw === null) {
    return { valid: false, value: 0, reason: "This field is required." };
  }
  const trimmed = String(raw).trim();
  if (trimmed === "") {
    return { valid: false, value: 0, reason: "Enter a number." };
  }
  const normalized = trimmed.replaceAll(",", "").replace(/^\$/, "");
  if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
    return { valid: false, value: 0, reason: "Use digits and decimals only (e.g. 125.50)." };
  }
  const parsed = Number(normalized);
  if (!Number.isFinite(parsed)) {
    return { valid: false, value: 0, reason: "Number is too large to calculate safely." };
  }
  return { valid: true, value: parsed };
}

export function validateFields(
  fields: CalculatorField[],
  values: CalculatorValues
): {
  valid: boolean;
  errors: Record<string, string>;
  numbers: Record<string, number>;
  strings: Record<string, string>;
  booleans: Record<string, boolean>;
} {
  const errors: Record<string, string> = {};
  const numbers: Record<string, number> = {};
  const strings: Record<string, string> = {};
  const booleans: Record<string, boolean> = {};

  for (const field of fields) {
    const raw = values[field.id] ?? field.defaultValue;

    if (field.type === "checkbox") {
      booleans[field.id] = Boolean(raw);
      continue;
    }

    if (field.type === "select" || field.type === "radio") {
      const strVal = String(raw ?? field.defaultValue);
      if (field.options && !field.options.some((o) => o.value === strVal)) {
        errors[field.id] = `Select a valid option for ${field.label}.`;
      } else {
        strings[field.id] = strVal;
      }
      continue;
    }

    const parsed = parseNumericValue(raw);
    if (!parsed.valid) {
      errors[field.id] = parsed.reason ?? `Invalid value for ${field.label}.`;
      continue;
    }

    const min = field.min ?? 0;
    const max = field.max ?? MAX_SAFE_CALC_VALUE;

    if (parsed.value < min) {
      errors[field.id] =
        min === 0
          ? `${field.label} cannot be negative.`
          : `${field.label} must be at least ${min}.`;
      continue;
    }

    if (parsed.value === 0 && field.allowZero === false) {
      errors[field.id] = `${field.label} must be greater than zero.`;
      continue;
    }

    if (parsed.value > max) {
      errors[field.id] = `${field.label} cannot exceed ${max.toLocaleString("en-US")}.`;
      continue;
    }

    numbers[field.id] = parsed.value;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    numbers,
    strings,
    booleans,
  };
}
