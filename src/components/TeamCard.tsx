import Link from "next/link";
import type { PublicTeam } from "@/lib/team-rules";
import PaidBadge from "./PaidBadge";
import Shirt from "./Shirt";

// Server Component: it only shows data, and the click is a normal <Link>
export default function TeamCard({ team }: { team: PublicTeam }) {
  return (
    <Link
      href={`/teams/${team.slug}`}
      className="flex h-full flex-col gap-4 rounded-card border-2 border-pitch-100 bg-white p-6 transition hover:-translate-y-1 hover:border-pitch-500 hover:shadow-lg focus-visible:ring-4 focus-visible:ring-pitch-500 focus-visible:outline-hidden dark:border-pitch-800 dark:bg-pitch-900 dark:hover:border-lime dark:focus-visible:ring-lime"
    >
      <div className="flex items-center gap-4">
        <Shirt colour={team.shirtColour} />
        <div className="min-w-0">
          <h2 className="font-display text-2xl leading-tight font-extrabold wrap-break-word text-pitch-900 uppercase dark:text-chalk">
            {team.teamName}
          </h2>
          <p className="text-sm text-pitch-800 capitalize dark:text-pitch-100">
            {team.level} · {team.shirtColour} shirt
          </p>
        </div>
      </div>
      <p className="text-pitch-800 capitalize dark:text-pitch-100">📅 {team.matchDays.join(", ")}</p>
      <div className="mt-auto">
        <PaidBadge paid={team.paid} />
      </div>
    </Link>
  );
}
