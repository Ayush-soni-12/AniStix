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

const COLOR_SCHEME_INIT_SCRIPT = `try{var s=localStorage.getItem("anistix-color-scheme");if(s==="light"||s==="dark"){document.documentElement.setAttribute("data-theme",s);document.querySelector('meta[name="color-scheme"]').setAttribute("content",s);}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{ __html: COLOR_SCHEME_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-[var(--as-accent-soft)] selection:text-[var(--as-text-strong)]">
        {children}
      </body>
    </html>
  );
}
