import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AniStix — Animated Anime Character Stickers for Developers",
  description:
    "Open-source, tree-shakeable animated anime character stickers for React and the web. Preview, customize, copy TSX, or download sanitized SVGs.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col selection:bg-(--as-accent-soft) selection:text-(--as-text-strong)">
        {children}
      </body>
    </html>
  );
}
