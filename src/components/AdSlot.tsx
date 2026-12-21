"use client";

import { useEffect, useRef } from "react";

interface AdSlotProps {
  slotName: string;
  adUnitId?: string;
  format?: "auto" | "horizontal" | "rectangle";
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

/**
 * Dedicated responsive ad container kept completely separate from calculator
 * inputs and buttons. Renders real AdSense units only when NEXT_PUBLIC_ADSENSE_PUBLISHER_ID
 * and an adUnitId are configured; otherwise renders a clean reserved container with
 * zero fake advertisements and zero click-encouragement copy.
 */
export function AdSlot({
  slotName,
  adUnitId,
  format = "auto",
  className = "",
}: AdSlotProps) {
  const publisherId = process.env.NEXT_PUBLIC_ADSENSE_PUBLISHER_ID?.trim() || "";
  const resolvedUnitId =
    adUnitId?.trim() ||
    (slotName === "above-calculator"
      ? process.env.NEXT_PUBLIC_ADSENSE_SLOT_ABOVE?.trim()
      : slotName === "below-result"
        ? process.env.NEXT_PUBLIC_ADSENSE_SLOT_BELOW_RESULT?.trim()
        : process.env.NEXT_PUBLIC_ADSENSE_SLOT_CONTENT?.trim()) ||
    "";

  const initializedRef = useRef(false);

  useEffect(() => {
    if (!publisherId || !resolvedUnitId || initializedRef.current) return;
    initializedRef.current = true;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
      // Ad script may be blocked by user privacy settings; fail silently
    }
  }, [publisherId, resolvedUnitId]);

  if (!publisherId || !resolvedUnitId) {
    return (
      <aside
        aria-label={`AdSense placement slot (${slotName})`}
        className={`my-6 rounded-xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-subtle)]/60 px-4 py-3 text-center text-xs text-[var(--text-secondary)] ${className}`}
      >
        <span className="font-medium uppercase tracking-wider">
          Responsive Ad Slot ({slotName})
        </span>
        <span className="mx-2" aria-hidden="true">
          ·
        </span>
        <span>Reserved for verified Google AdSense integration after approval</span>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-6 min-h-[100px] overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 ${className}`}
    >
      <p className="mb-1 text-center text-[11px] uppercase tracking-wider text-[var(--text-secondary)]">
        Advertisement
      </p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={publisherId}
        data-ad-slot={resolvedUnitId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
