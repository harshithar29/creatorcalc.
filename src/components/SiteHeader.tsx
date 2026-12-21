"use client";

import { Calculator, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CATEGORIES } from "@/data/categories";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [fallbackOpenForPath, setFallbackOpenForPath] = useState<string | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const fallbackOpen = fallbackOpenForPath === pathname;

  useEffect(() => {
    if (
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "popover") &&
      popoverRef.current?.matches(":popover-open")
    ) {
      popoverRef.current.hidePopover();
    }
  }, [pathname]);

  function handleMenuButtonClick() {
    if (
      typeof HTMLElement !== "undefined" &&
      Object.hasOwn(HTMLElement.prototype, "popover")
    ) {
      return;
    }
    setFallbackOpenForPath((prev) => (prev === pathname ? null : pathname));
  }

  const navItems = [
    { href: "/calculators", label: "All 50 Calculators" },
    ...CATEGORIES.map((cat) => ({
      href: `/category/${cat.slug}`,
      label: cat.shortName,
    })),
    { href: "/about", label: "About" },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 text-lg font-bold tracking-tight text-[var(--text-primary)]"
          aria-current={pathname === "/" ? "page" : undefined}
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-ink)]">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>CreatorCalc</span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/calculators" && pathname.startsWith(item.href));
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)] underline decoration-2 underline-offset-4"
                        : "text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-controls="mobile-site-menu"
            onClick={handleMenuButtonClick}
            {...({
              popovertarget: "mobile-site-menu",
              popovertargetaction: "toggle",
            } as Record<string, string>)}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm font-medium text-[var(--text-primary)] lg:hidden"
          >
            {fallbackOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
            <span>Menu</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-site-menu"
        ref={popoverRef}
        {...({ popover: "auto" } as Record<string, string>)}
        className={
          fallbackOpen
            ? "mx-auto my-2 block w-[min(92vw,24rem)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-xl lg:hidden"
            : "mx-auto my-2 w-[min(92vw,24rem)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-xl lg:hidden"
        }
      >
        <nav aria-label="Mobile navigation">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    onClick={() => {
                      setFallbackOpenForPath(null);
                      if (popoverRef.current?.matches(":popover-open")) {
                        popoverRef.current.hidePopover();
                      }
                    }}
                    className={`flex min-h-11 items-center rounded-lg px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                        : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
