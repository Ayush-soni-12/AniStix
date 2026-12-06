"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(
    () => typeof window !== "undefined" && localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggle() {
    const next = !dark;
    setDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="inline-flex h-8.5 items-center gap-1.5 rounded-md border border-(--as-line) bg-(--as-surface) px-2.5 text-xs font-medium text-(--as-text-strong) transition-colors hover:bg-(--as-chrome) cursor-pointer"
    >
      <span
        aria-hidden="true"
        suppressHydrationWarning
        className="inline-block size-2.5 rounded-full border border-(--as-line)"
        style={{ background: dark ? "var(--as-accent-2)" : "var(--as-text-strong)" }}
      />
      <span suppressHydrationWarning className="font-mono text-[11px] uppercase tracking-wider">
        {dark ? "Dark" : "Light"}
      </span>
    </button>
  );
}
