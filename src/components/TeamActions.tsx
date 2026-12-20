"use client"; // needs the browser: clicks and the "are you sure?" question

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const BUTTON =
  "rounded-full px-6 py-3 font-bold transition focus-visible:ring-4 focus-visible:ring-pitch-300 focus-visible:outline-hidden disabled:opacity-60";
const GREEN = "bg-pitch-800 text-chalk hover:bg-pitch-900 dark:bg-pitch-700 dark:hover:bg-pitch-600";
const RED = "bg-red-700 text-white hover:bg-red-800";

// It receives only simple data (texts and true/false) from the server page
export default function TeamActions({ slug, teamName, paid }: { slug: string; teamName: string; paid: boolean }) {
  const router = useRouter();
  const deleteButton = useRef<HTMLButtonElement>(null);
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Sends an order to our API. Returns true if it went well
  async function send(options: RequestInit) {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`/api/teams/${slug}`, options);
      if (response.ok) return true;
      setError((await response.json()).error);
    } catch {
      setError("We couldn't reach the server. Try again in a moment.");
    }
    setBusy(false);
    return false;
  }

  async function changePaid() {
    const ok = await send({
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paid: !paid }),
    });
    if (!ok) return;
    router.refresh(); // asks the server for this page again, with the new data
    setBusy(false);
  }

  async function deleteTeam() {
    if (await send({ method: "DELETE" })) router.push("/teams");
  }

  function cancel() {
    setAsking(false);
    deleteButton.current?.focus(); // keyboard users go back to where they were
  }

  return (
    <section aria-label="Manage team" className="mt-10">
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={changePaid} disabled={busy} className={`${BUTTON} ${GREEN}`}>
          {paid ? "Mark as not paid" : "Mark as paid"}
        </button>
        <button
          ref={deleteButton}
          type="button"
          onClick={() => setAsking(true)}
          disabled={busy}
          aria-expanded={asking}
          className={`${BUTTON} border-2 border-red-700 text-red-700 hover:bg-red-50 dark:border-red-300 dark:text-red-300 dark:hover:bg-pitch-900`}
        >
          Delete team
        </button>
      </div>

      {asking && (
        <div className="mt-4 rounded-card border-2 border-red-700 p-5 dark:border-red-300">
          <p className="text-lg font-bold">Are you sure you want to delete {teamName}?</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" onClick={cancel} disabled={busy} autoFocus className={`${BUTTON} ${GREEN}`}>
              No, keep it
            </button>
            <button type="button" onClick={deleteTeam} disabled={busy} className={`${BUTTON} ${RED}`}>
              Yes, delete it
            </button>
          </div>
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 font-semibold text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </section>
  );
}
