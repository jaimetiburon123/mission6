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

// ROOT LAYOUT (Server Component): wraps every page. Navbar and footer live here,
// so they don't reload when moving between pages
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${barlow.variable} ${inter.variable}`}>
      <body className="flex min-h-screen flex-col bg-chalk font-sans text-pitch-950 antialiased dark:bg-pitch-950 dark:text-chalk">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
