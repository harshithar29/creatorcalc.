"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Scheme = "light" | "dark";

function getSystemScheme(): Scheme {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getEffectiveScheme(): Scheme {
  if (typeof document === "undefined") return "light";
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  const content = meta?.content;
  if (content === "light" || content === "dark") return content;
  return getSystemScheme();
}

export function ThemeToggle() {
  const [label, setLabel] = useState("Toggle color theme");

  useEffect(() => {
    const syncLabel = () => {
      const active = getEffectiveScheme();
      setLabel(active === "dark" ? "Switch to light theme" : "Switch to dark theme");
    };
    syncLabel();

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const onStorage = (event: StorageEvent) => {
      if (event.key === "color-scheme") {
        const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
        if (meta) {
          meta.content = event.newValue === "light" || event.newValue === "dark" ? event.newValue : "light dark";
        }
        syncLabel();
      }
    };

    mql.addEventListener("change", syncLabel);
    window.addEventListener("storage", onStorage);
    return () => {
      mql.removeEventListener("change", syncLabel);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  function handleToggle() {
    const current = getEffectiveScheme();
    const target: Scheme = current === "dark" ? "light" : "dark";
    const system = getSystemScheme();
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');

    try {
      if (target === system) {
        localStorage.removeItem("color-scheme");
        if (meta) meta.content = "light dark";
      } else {
        localStorage.setItem("color-scheme", target);
        if (meta) meta.content = target;
      }
    } catch {
      if (meta) meta.content = target === system ? "light dark" : target;
    }

    setLabel(target === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={label}
      title={label}
      className="theme-toggle inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent)]"
    >
      <span className="icon-to-light items-center gap-1.5" aria-hidden="true">
        <Sun className="h-4 w-4" />
        <span className="hidden sm:inline">Light</span>
      </span>
      <span className="icon-to-dark items-center gap-1.5" aria-hidden="true">
        <Moon className="h-4 w-4" />
        <span className="hidden sm:inline">Dark</span>
      </span>
      <span className="visually-hidden">{label}</span>
    </button>
  );
}
