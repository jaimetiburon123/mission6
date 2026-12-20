import type { Metadata } from "next";
import Link from "next/link";
import TeamCard from "@/components/TeamCard";
import { LEAGUE_SIZE } from "@/lib/team-rules";
import { getTeams } from "@/lib/teams";

export const metadata: Metadata = {
  title: "Teams",
  description: "All the teams of the 5 a-side weekend league.",
};

const FILTERS = [
  { level: undefined, label: "All", href: "/teams" },
  { level: "casual", label: "Casual", href: "/teams?level=casual" },
  { level: "competitive", label: "Competitive", href: "/teams?level=competitive" },
];

type Props = { searchParams: Promise<{ level?: string | string[] }> };

// "/teams" — Server Component. (list) is a route group: it doesn't appear in the
// address, it only keeps loading.tsx for this page and not for /teams/[slug].
// Reading searchParams makes the page dynamic: always made with today's teams
export default async function TeamsPage({ searchParams }: Props) {
  const { level } = await searchParams;
  const active = FILTERS.find((f) => f.level === level) ?? FILTERS[0]; // unknown filter = all

  // Straight from the store: this code already runs on the server,
  // so it doesn't need to go through our own API
  const teams = getTeams();
  const shown = active.level ? teams.filter((t) => t.level === active.level) : teams;
  const spots = LEAGUE_SIZE - teams.length;

  return (
    <section className="mx-auto max-w-6xl px-gutter py-12">
      <h1 className="font-display text-5xl font-extrabold text-pitch-900 uppercase italic dark:text-chalk">Teams</h1>
      <p className="mt-2 text-lg text-pitch-800 dark:text-pitch-100">
        {teams.length} of {LEAGUE_SIZE} teams ·{" "}
        {spots === 0 ? "the league is full" : `${spots} ${spots === 1 ? "spot" : "spots"} left`}
      </p>

      {/* The filter is made of links: it works without any JavaScript of ours */}
      <nav aria-label="Filter by level" className="mt-6 flex flex-wrap gap-3">
        {FILTERS.map((f) => (
          <Link
            key={f.label}
            href={f.href}
            aria-current={f === active ? "page" : undefined}
            className={`rounded-full border-2 px-5 py-2 font-bold focus-visible:ring-4 focus-visible:ring-pitch-300 focus-visible:outline-hidden ${
              f === active
                ? "border-pitch-800 bg-pitch-800 text-chalk dark:border-lime dark:bg-lime dark:text-pitch-950"
                : "border-pitch-300 text-pitch-800 hover:bg-pitch-100 dark:text-chalk dark:hover:bg-pitch-800"
            }`}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      {shown.length === 0 ? (
        <p className="mt-10 text-lg">There are no teams here yet.</p>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((team) => (
            <li key={team.slug}>
              <TeamCard team={team} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
