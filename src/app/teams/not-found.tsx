import ButtonLink from "@/components/ButtonLink";
import Message from "@/components/Message";

// Shown when a team page calls notFound()
export default function TeamNotFound() {
  return (
    <Message icon="🚩" title="Offside!" text="This team isn't in the league. Maybe it left, or the address is wrong.">
      <ButtonLink href="/teams" variant="dark">
        See all the teams
      </ButtonLink>
    </Message>
  );
}
