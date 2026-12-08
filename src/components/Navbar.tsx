import Image from "next/image";
import { CopyButton } from "./CopyButton";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#workbench", label: "Stickers" },
  { href: "#architecture", label: "Architecture" },
  { href: "#docs", label: "npm" },
  { href: "#docs", label: "Docs" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 h-16 border-b border-as-line-faint bg-as-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2.5">
          <Image
            src="/icon.svg"
            alt="AniStix logo"
            height={32}
            width={32}
            className="size-8 rounded-lg"
          />
          <span className="text-lg font-bold tracking-tight text-as-text-strong">
            AniStix
          </span>
        </div>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full bg-as-well p-1 text-xs font-medium text-as-text sm:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="rounded-full px-3.5 py-1.5 hover:bg-as-surface hover:text-as-text-strong"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <CopyButton
            text="pnpm add anistix"
            label="pnpm add anistix"
            copiedLabel="Copied install"
            className="hidden sm:inline-flex rounded-full font-mono"
          />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
