"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "anistix-color-scheme";

function getEffectiveScheme(): "light" | "dark" {
  if (typeof document === "undefined") return "light";
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function subscribeScheme(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};

  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const observer = new MutationObserver(() => callback());
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (e.newValue === "light" || e.newValue === "dark") {
        document.documentElement.setAttribute("data-theme", e.newValue);
        meta?.setAttribute("content", e.newValue);
      } else {
        document.documentElement.removeAttribute("data-theme");
        meta?.setAttribute("content", "light dark");
      }
      callback();
    }
  };

  media.addEventListener("change", callback);
  window.addEventListener("storage", onStorage);

  return () => {
    observer.disconnect();
    media.removeEventListener("change", callback);
    window.removeEventListener("storage", onStorage);
  };
}

export function ThemeToggle() {
  const effective = useSyncExternalStore(
    subscribeScheme,
    getEffectiveScheme,
    () => "light"
  );

  const toggle = useCallback(() => {
    const current = getEffectiveScheme();
    const target: "light" | "dark" = current === "dark" ? "light" : "dark";
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const systemScheme = systemDark ? "dark" : "light";
    const meta = document.querySelector('meta[name="color-scheme"]');

    if (target === systemScheme) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      document.documentElement.removeAttribute("data-theme");
      meta?.setAttribute("content", "light dark");
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, target);
      } catch {
        // Ignore storage errors
      }
      document.documentElement.setAttribute("data-theme", target);
      meta?.setAttribute("content", target);
    }
  }, []);

  const nextLabel =
    effective === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={nextLabel}
      title={nextLabel}
      className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-[var(--as-line)] bg-[var(--as-surface)] px-2.5 text-xs font-medium text-[var(--as-text-strong)] transition-colors hover:bg-[var(--as-chrome)] cursor-pointer"
    >
      <span
        aria-hidden="true"
        className="inline-block size-2.5 rounded-full border border-[var(--as-line)]"
        style={{
          background:
            effective === "dark" ? "var(--as-accent-2)" : "var(--as-text-strong)",
        }}
      />
      <span className="font-mono text-[11px] uppercase tracking-wider">
        {effective === "dark" ? "Dark" : "Light"}
      </span>
    </button>
  );
}
