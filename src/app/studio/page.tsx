import Link from "next/link";
import { StudioWorkspace } from "@/components/StudioWorkspace";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function StudioPage() {
  return (
    <div className="min-h-full flex flex-col">
      <header className="sticky top-0 z-30 h-14 border-b border-[var(--as-line)] bg-[var(--as-canvas)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="text-base font-bold tracking-tight text-[var(--as-text-strong)]"
            >
              AniStix
            </Link>
            <span className="rounded border border-[var(--as-accent)] bg-[var(--as-accent-soft)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--as-accent)]">
              Studio // Create
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/prototype"
              className="hidden text-xs font-medium text-[var(--as-text)] hover:text-[var(--as-text-strong)] sm:inline"
            >
              Hybrid Lab
            </Link>
            <Link
              href="/"
              className="text-xs font-medium text-[var(--as-text)] hover:text-[var(--as-text-strong)]"
            >
              ← Back to Stickers
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        <StudioWorkspace />
      </main>
    </div>
  );
}
