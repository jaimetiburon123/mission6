import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// next/font downloads the fonts at build time and serves them from our own site
const barlow = Barlow_Condensed({
  weight: ["600", "800"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-barlow",
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

// Static metadata. "%s" is replaced by each page's own title
export const metadata: Metadata = {
  title: { default: "5 a-side · The weekend league", template: "%s · 5 a-side" },
  description: "The weekend five-a-side football league: register your team and follow the league.",
};

// Runs before the page is painted, so dark mode doesn't start with a white flash.
// First visit: it follows the computer's setting
const THEME_SCRIPT = `try {
  const saved = localStorage.getItem("theme");
  const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
  if (saved === "dark" || (saved === null && prefersDark)) document.documentElement.classList.add("dark");
} catch {}`;

// ROOT LAYOUT (Server Component): wraps every page. Navbar and footer live here,
// so they don't reload when moving between pages
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // scroll-pt-24: when the page jumps to something, the sticky menu does not cover it.
    // suppressHydrationWarning: the script above may add "dark" to <html> before React starts
    <html
      lang="en"
      className={`${barlow.variable} ${inter.variable} scroll-pt-24 scheme-light dark:scheme-dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="flex min-h-screen flex-col bg-chalk font-sans text-pitch-950 antialiased dark:bg-pitch-950 dark:text-chalk">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
