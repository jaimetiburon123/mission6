import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PaidBadge from "@/components/PaidBadge";
import Shirt from "@/components/Shirt";
import TeamActions from "@/components/TeamActions";
import { fetchTeam } from "@/lib/api";

// Always made when somebody asks for it: a team can be paid or deleted any time
export const dynamic = "force-dynamic";

// In Next.js 16 params is a promise: it always needs await
type Props = { params: Promise<{ slug: string }> };

// The title of the browser tab, different for every team
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const team = await fetchTeam(slug);
  if (!team) return { title: "Team not found" };
  return {
    title: team.teamName,
    description: `${team.teamName}, a ${team.level} team of the 5 a-side league.`,
  };
}

// "/teams/los-cracks" — DYNAMIC ROUTE: one page that works for every team
export default async function TeamPage({ params }: Props) {
  const { slug } = await params;
  const team = await fetchTeam(slug);
  if (!team) notFound(); // stops here and shows not-found.tsx with a real 404

  const details = [
    { label: "Captain", value: team.captain },
    { label: "Players", value: `${team.players} players` },
    { label: "Level", value: team.level },
    { label: "Shirt", value: team.shirtColour },
    { label: "Match days", value: team.matchDays.join(", ") },
  ];

  return (
    <article className="mx-auto max-w-3xl px-gutter py-12">
      <Link
        href="/teams"
        className="font-bold text-pitch-700 underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-pitch-500 focus-visible:outline-hidden dark:text-lime"
      >
        ← All teams
      </Link>

      <header className="mt-6 flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
        <Shirt colour={team.shirtColour} big />
        <div className="min-w-0 max-w-full">
          <h1 className="font-display text-5xl leading-none font-extrabold wrap-break-word text-pitch-900 uppercase italic md:text-6xl dark:text-chalk">
            {team.teamName}
          </h1>
          <p className="mt-4">
            <PaidBadge paid={team.paid} />
          </p>
        </div>
      </header>

      <dl className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {details.map((d) => (
          <div
            key={d.label}
            className="rounded-card border-2 border-pitch-100 bg-white p-5 dark:border-pitch-800 dark:bg-pitch-900"
          >
            <dt className="text-sm font-bold text-pitch-600 uppercase dark:text-lime">{d.label}</dt>
            <dd className="mt-1 text-xl font-semibold first-letter:uppercase">{d.value}</dd>
          </div>
        ))}
      </dl>

      {/* The only client piece of this page */}
      <TeamActions slug={team.slug} teamName={team.teamName} paid={team.paid} />
    </article>
  );
}
