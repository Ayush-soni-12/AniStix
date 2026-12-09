import Image from "next/image";
import { CopyButton } from "./CopyButton";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#workbench", label: "Stickers", external: false },
  { href: "#architecture", label: "Architecture", external: false },
  { href: "https://www.npmjs.com/package/anistix", label: "npm ↗", external: true },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 px-4 pt-3 sm:px-6">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 rounded-2xl border border-as-line bg-as-surface/95 px-3.5 shadow-lg backdrop-blur-md">
        <a href="#" className="group flex items-center gap-2.5">
          <div className="size-9 shrink-0 overflow-hidden rounded-xl border border-as-line bg-as-text-strong shadow-xs transition-transform duration-150 group-hover:-rotate-6">
            <Image
              src="/icon.svg"
              alt="AniStix logo"
              height={36}
              width={36}
              className="size-full object-cover"
            />
          </div>
          <span className="text-base font-extrabold tracking-tight text-as-text-strong">
            AniStix
          </span>
          <span className="hidden rounded-md bg-as-accent px-1.5 py-0.5 font-mono text-xs font-bold text-as-accent-text md:inline-block">
            npm
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-xl border border-as-line-faint bg-as-well p-1 text-xs font-semibold text-as-text sm:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              className="rounded-lg px-3 py-1.5 hover:bg-as-accent hover:text-as-accent-text"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <CopyButton
            text="pnpm add anistix"
            label="pnpm add anistix"
            copiedLabel="Copied install"
            className="hidden sm:inline-flex rounded-xl border-as-line bg-as-well font-mono hover:bg-as-chrome"
          />
          <span className="hidden h-5 w-px bg-as-line sm:block" aria-hidden="true" />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
