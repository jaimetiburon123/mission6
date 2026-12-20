import Link from "next/link";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { href: "/teams", label: "Teams" },
  { href: "/register", label: "Register" },
];

// Server Component: <Link> does the navigation. Only the theme button inside is client
export default function Navbar() {
  return (
    <header className="sticky top-0 z-10 bg-pitch-900/95 text-chalk backdrop-blur dark:border-b-2 dark:border-pitch-800 dark:bg-pitch-950/95">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-gutter py-3"
      >
        <Link href="/" className="rounded-lg focus-visible:ring-2 focus-visible:ring-lime focus-visible:outline-hidden">
          <Logo />
        </Link>
        <ul className="flex items-center gap-3 sm:gap-8">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="font-semibold underline-offset-4 hover:text-lime hover:underline focus-visible:ring-2 focus-visible:ring-lime focus-visible:outline-hidden"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <ThemeToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
