import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import Message from "@/components/Message";
import RegisterForm from "@/components/RegisterForm";
import { fetchTeams } from "@/lib/api";
import { LEAGUE_SIZE } from "@/lib/team-rules";

export const metadata: Metadata = {
  title: "Register",
  description: "Register your team in the 5 a-side weekend league.",
};

// Always made when somebody asks for it: the spots left change
export const dynamic = "force-dynamic";

// "/register" — Server Component: it asks the API for the teams on the server,
// and only the form inside is a Client Component
export default async function RegisterPage() {
  const spots = LEAGUE_SIZE - (await fetchTeams()).length;

  if (spots <= 0) {
    return (
      <Message icon="🏟️" title="The league is full" text={`All ${LEAGUE_SIZE} spots are taken. If a team leaves, registrations open again.`}>
        <ButtonLink href="/teams" variant="dark">
          See the teams
        </ButtonLink>
      </Message>
    );
  }

  return (
    <section className="mx-auto max-w-2xl px-gutter py-12">
      <h1 className="font-display text-5xl font-extrabold text-pitch-900 uppercase italic dark:text-chalk">
        Register your team
      </h1>
      <p className="mt-2 text-lg text-pitch-800 dark:text-pitch-100">
        {spots === 1 ? "Only 1 spot left!" : `${spots} spots left this season.`}
      </p>
      <RegisterForm />
    </section>
  );
}
