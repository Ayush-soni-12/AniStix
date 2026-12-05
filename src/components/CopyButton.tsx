"use client";

import { useEffect, useRef, useState } from "react";

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export function CopyButton({
  text,
  label,
  copiedLabel = "Copied",
  variant = "secondary",
  className = "",
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  }

  const baseStyles =
    variant === "primary"
      ? "bg-[var(--as-accent)] text-[var(--as-accent-text)] border-transparent hover:brightness-110"
      : "bg-[var(--as-surface)] text-[var(--as-text-strong)] border-[var(--as-line)] hover:bg-[var(--as-chrome)]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex h-8.5 items-center justify-center gap-1.5 rounded-md border px-3 text-xs font-medium transition-colors cursor-pointer ${baseStyles} ${className}`}
    >
      <span className="font-mono text-[11px]">{copied ? "✓" : "⧉"}</span>
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

