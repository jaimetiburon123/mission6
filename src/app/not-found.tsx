import type { Metadata } from "next";
import ButtonLink from "@/components/ButtonLink";
import Message from "@/components/Message";

export const metadata: Metadata = { title: "Page not found" };

// Shown for any address of the website that doesn't exist
export default function NotFound() {
  return (
    <Message icon="🥅" title="Out of the pitch" text="This page doesn't exist (404).">
      <ButtonLink href="/" variant="dark">
        Back to the home page
      </ButtonLink>
    </Message>
  );
}
