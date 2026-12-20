import Link from "next/link";

// Complete classes per variant (Tailwind needs to see them whole)
const VARIANTS = {
  primary: "bg-lime text-pitch-950 shadow-lg hover:-translate-y-0.5 hover:bg-lime-dark focus-visible:ring-chalk",
  outline: "border-2 border-chalk text-chalk hover:bg-chalk hover:text-pitch-900 focus-visible:ring-lime",
  dark: "bg-pitch-800 text-chalk hover:bg-pitch-900 focus-visible:ring-lime dark:bg-pitch-700 dark:hover:bg-pitch-600",
};

type Props = {
  href: string;
  variant?: keyof typeof VARIANTS;
  className?: string;
  children: React.ReactNode;
};

// A styled <Link>: navigates without reloading the page (and prefetches it)
export default function ButtonLink({ href, variant = "primary", className = "", children }: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-lg font-bold whitespace-nowrap transition focus-visible:ring-4 focus-visible:outline-hidden ${VARIANTS[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
