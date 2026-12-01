import type { Metadata } from "next";
import { Lora, Mulish } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const mulish = Mulish({ subsets: ["latin"], variable: "--font-mulish", display: "swap" });

export const metadata: Metadata = {
  title: "Basil & Brass Headcount",
  description: "Upload a guest list. The RSVPs run themselves, and the host gets a reliable headcount and dietary summary.",
};

const nav = [
  ["Upload", "/#upload"],
  ["How it works", "/#how"],
  ["The file", "/#file"],
  ["For scripts", "/#scripts"],
  ["System status", "/api/health"],
] as const;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${lora.variable} ${mulish.variable}`}>
      <body className="min-h-screen">
        <header className="sticky top-0 z-20 border-b border-basil/80 bg-white/95 backdrop-blur">
          <div className="relative mx-auto max-w-6xl px-4 pt-4 sm:pt-5">
            {/* Monogram, left */}
            <Link
              href="/"
              aria-label="Basil & Brass home"
              className="absolute left-4 top-4 hidden h-14 w-14 items-center justify-center whitespace-nowrap rounded-full border border-basil font-display text-[14px] tracking-[0.04em] text-basil sm:flex"
            >
              <span>
                B<span className="text-brass">&amp;</span>B
              </span>
            </Link>

            {/* Centred wordmark */}
            <Link href="/" className="block text-center">
              <span className="block font-display text-[22px] uppercase leading-none tracking-[0.04em] text-basil sm:text-[28px]">
                Basil &amp; Brass
              </span>
              <span className="mt-1.5 block text-[10px] uppercase tracking-[0.5em] text-basil/80 sm:text-[11px]">Headcount · Pune</span>
            </Link>

            {/* Right action */}
            <div className="absolute right-4 top-4 hidden md:block">
              <Link href="/#upload" className="btn !px-5 !py-2.5">
                Upload list
              </Link>
            </div>

            <div className="mx-auto mt-3 h-px max-w-3xl bg-basil/70" />
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-1 py-2.5 text-[13px] text-basil sm:gap-x-8">
              {nav.map(([label, href]) => (
                <a key={href} href={href} className="hover:underline hover:underline-offset-4">
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 py-10 sm:py-14">{children}</main>

        <footer className="border-t border-line bg-cream-deep">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-10 text-center">
            <span className="font-display text-lg uppercase tracking-[0.04em] text-basil">Basil &amp; Brass Events</span>
            <span className="text-[10px] uppercase tracking-[0.5em] text-basil/70">Pune</span>
            <hr className="rule my-3" />
            <p className="max-w-xl text-sm text-muted">
              The system emails guests and the host only. It never contacts the caterer: the host gets a caterer pack to forward.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
