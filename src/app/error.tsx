"use client"; // Next.js requires it here: the button needs a click in the browser

import Message from "@/components/Message";

// Shown if something breaks in any page, for example if the API doesn't answer.
// retry() asks the server for the page again
export default function PageError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <Message icon="🤕" title="Injury on the pitch" text="Something went wrong loading this page.">
      <button
        type="button"
        onClick={() => retry()}
        className="rounded-full bg-pitch-800 px-7 py-3 text-lg font-bold text-chalk transition hover:bg-pitch-900 focus-visible:ring-4 focus-visible:ring-lime focus-visible:outline-hidden dark:bg-pitch-700 dark:hover:bg-pitch-600"
      >
        Try again
      </button>
    </Message>
  );
}
