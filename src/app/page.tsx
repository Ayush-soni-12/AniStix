import Link from "next/link";
import { STICKER_PACKS, STICKERS } from "@anistix/core/manifest";
import { CopyButton } from "@/components/CopyButton";
import { HeroStage } from "@/components/HeroStage";
import { StickerWorkbench } from "@/components/StickerWorkbench";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-full flex flex-col">
      {/* Sticky Minimal Header (56px) */}
      <header className="sticky top-0 z-30 h-14 border-b border-[var(--as-line)] bg-[var(--as-canvas)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="text-base font-bold tracking-tight text-[var(--as-text-strong)]">
              AniStix
            </span>
            <span className="rounded border border-[var(--as-line)] bg-[var(--as-surface)] px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--as-text-faint)]">
              v0.1 // Anime
            </span>
          </div>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-xs font-medium text-[var(--as-text)] sm:flex"
          >
            <a
              href="#workbench"
              className="hover:text-[var(--as-text-strong)] transition-colors"
            >
              Stickers
            </a>
            <Link
              href="/studio"
              className="hover:text-[var(--as-text-strong)] transition-colors"
            >
              Studio
            </Link>
            <a
              href="#architecture"
              className="hover:text-[var(--as-text-strong)] transition-colors"
            >
              Architecture
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/studio"
              className="inline-flex h-8.5 items-center rounded-md border border-[var(--as-accent)] bg-[var(--as-accent-soft)] px-2.5 font-mono text-[11px] font-medium text-[var(--as-accent)] hover:brightness-110 transition-all"
            >
              Create Studio
            </Link>
            <Link
              href="/prototype"
              className="hidden sm:inline-flex h-8.5 items-center rounded-md border border-[var(--as-line)] bg-[var(--as-surface)] px-2.5 font-mono text-[11px] font-medium text-[var(--as-text-strong)] hover:bg-[var(--as-chrome)] transition-colors"
            >
              Hybrid Lab
            </Link>
            <CopyButton
              text="pnpm add @anistix/react"
              label="pnpm add @anistix/react"
              copiedLabel="Copied install"
              className="hidden sm:inline-flex font-mono"
            />
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section with Stageshow Corner-Bleed + Satellite Stage */}
        <section className="mx-auto max-w-6xl px-4 pt-10 pb-8 sm:px-6 lg:pt-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--as-line)] bg-[var(--as-surface)] px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[var(--as-text)]">
                <span
                  className="size-2 rounded-full bg-[var(--as-accent)]"
                  aria-hidden="true"
                />
                Open-source animated SVG stickers
              </div>

              <h1 className="mt-4 text-4xl font-bold tracking-tight text-[var(--as-text-strong)] sm:text-5xl leading-[1.08]">
                Expressive anime stickers built for real web UIs.
              </h1>

              <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--as-text)]">
                Drop-in, cel-shaded SVG character animations with zero runtime
                dependencies, scoped keyframes, and first-class{" "}
                <code className="rounded bg-[var(--as-well)] px-1.5 py-0.5 font-mono text-[0.88em] text-[var(--as-text-strong)]">
                  prefers-reduced-motion
                </code>{" "}
                support.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#workbench"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[var(--as-accent)] px-4 text-sm font-medium text-white transition-all hover:brightness-110"
                >
                  Explore Stickers ({STICKERS.length})
                </a>
                <CopyButton
                  text="pnpm add @anistix/react"
                  label="pnpm add @anistix/react"
                  className="h-10 px-4 font-mono"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-[var(--as-line-faint)] pt-4 font-mono text-xs text-[var(--as-text-faint)]">
                <span>0 runtime deps</span>
                <span>~1.8 KB avg gzipped</span>
                <span>MIT licensed artwork</span>
              </div>
            </div>

            <HeroStage />
          </div>
        </section>

        {/* Interactive Pack Grid + Playground Workbench */}
        <StickerWorkbench stickers={STICKERS} packs={STICKER_PACKS} />

        {/* Lightweight Architecture Strip */}
        <section
          id="architecture"
          className="mx-auto max-w-6xl px-4 pb-14 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--as-accent)]">
                01 // Zero Collisions
              </div>
              <h3 className="mt-2 text-base font-semibold text-[var(--as-text-strong)]">
                Scoped CSS Keyframes
              </h3>
              <p className="mt-1 text-sm text-[var(--as-text)]">
                Every SVG is sanitized with SVGO and deterministically prefixed
                so multiple stickers and playback speeds never clash.
              </p>
            </div>
            <div className="rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--as-accent-2)]">
                02 // Intent Triggers
              </div>
              <h3 className="mt-2 text-base font-semibold text-[var(--as-text-strong)]">
                Loop, Hover, Click &amp; InView
              </h3>
              <p className="mt-1 text-sm text-[var(--as-text)]">
                Animate continuously on loading screens, burst once on victory
                toasts, or react cleanly on hover and keyboard focus.
              </p>
            </div>
            <div className="rounded-[12px] border border-[var(--as-line)] bg-[var(--as-surface)] p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-[var(--as-text-faint)]">
                03 // Poster Frame Safe
              </div>
              <h3 className="mt-2 text-base font-semibold text-[var(--as-text-strong)]">
                Reduced-Motion Native
              </h3>
              <p className="mt-1 text-sm text-[var(--as-text)]">
                Frame 0 of every character pose is a balanced static illustration
                for instant SSR rendering and reduced-motion users.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--as-line)] bg-[var(--as-chrome)] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-[var(--as-text-faint)] sm:flex-row sm:px-6">
          <span className="font-mono">
            ANISTIX // BRANCH: feat/anime-animated-stickers
          </span>
          <span>Original open-source artwork · MIT License</span>
        </div>
      </footer>
    </div>
  );
}
