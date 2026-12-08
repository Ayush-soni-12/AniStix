import { CopyButton } from "@/components/CopyButton";
import { HeroStage } from "@/components/HeroStage";
import { Navbar } from "@/components/Navbar";
import { StickerWorkbench } from "@/components/StickerWorkbench";

export default function Home() {
  return (
    <div className="min-h-full flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6">
          <div className="rounded-2xl border border-as-line-faint bg-as-surface p-6 sm:p-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
              <div>
                <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-as-text-strong sm:text-5xl leading-tight">
                  Anime stickers on repeat for your UI.
                </h1>

                <p className="mt-3 max-w-lg text-sm leading-relaxed text-as-text sm:text-base">
                  Drop-in, zero-dependency SVG character animations. Pick a sticker, tweak tempo, copy TSX, or download SVGs.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#workbench"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-as-accent px-6 text-sm font-bold text-as-accent-text transition-transform hover:scale-105"
                  >
                    <span>▶</span>
                    <span>Play Stickers</span>
                  </a>
                  <CopyButton
                    text="pnpm add anistix"
                    label="pnpm add anistix"
                    className="h-11 rounded-full px-5 font-mono"
                  />
                </div>
              </div>

              <HeroStage />
            </div>
          </div>
        </section>

        <StickerWorkbench />

        <section
          id="architecture"
          className="mx-auto max-w-6xl px-4 pb-14 sm:px-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-as-line bg-as-surface p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-as-accent">
                01 // Zero Collisions
              </div>
              <h3 className="mt-2 text-base font-semibold text-as-text-strong">
                Scoped CSS Keyframes
              </h3>
              <p className="mt-1 text-sm text-as-text">
                Every SVG is sanitized with SVGO and deterministically prefixed
                so multiple stickers and playback speeds never clash.
              </p>
            </div>
            <div className="rounded-xl border border-as-line bg-as-surface p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-as-accent-2">
                02 // Intent Triggers
              </div>
              <h3 className="mt-2 text-base font-semibold text-as-text-strong">
                Loop, Hover, Click &amp; InView
              </h3>
              <p className="mt-1 text-sm text-as-text">
                Animate continuously on loading screens, burst once on victory
                toasts, or react cleanly on hover and keyboard focus.
              </p>
            </div>
            <div className="rounded-xl border border-as-line bg-as-surface p-5">
              <div className="font-mono text-xs uppercase tracking-wider text-as-text-faint">
                03 // Poster Frame Safe
              </div>
              <h3 className="mt-2 text-base font-semibold text-as-text-strong">
                Reduced-Motion Native
              </h3>
              <p className="mt-1 text-sm text-as-text">
                Frame 0 of every character pose is a balanced static illustration
                for instant SSR rendering and reduced-motion users.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-as-line-faint bg-as-surface py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-as-text-faint sm:flex-row sm:px-6">
          <span className="font-mono">ANISTIX // Open-Source Sticker Library</span>
          <span>MIT License</span>
        </div>
      </footer>
    </div>
  );
}
