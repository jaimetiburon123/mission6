import type { PublicTeam } from "./team-rules";

// How the PAGES get the teams: they ask our own API, on the server.
// On Vercel the pages and the API run separately and each one has its own memory.
// If a page read lib/teams.ts directly, it would not see the teams the API saved.

// On the server fetch needs the full address. Vercel gives us the public one
const API = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}/api/teams`
  : `http://localhost:${process.env.PORT ?? 3000}/api/teams`;

// no-store: always ask again, because teams join, pay and leave at any moment
export async function fetchTeams(): Promise<PublicTeam[]> {
  const response = await fetch(API, { cache: "no-store" });
  if (!response.ok) throw new Error(`The API answered ${response.status}`); // -> error.tsx
  return response.json();
}

// null = that team doesn't exist (the page decides to show its 404)
export async function fetchTeam(slug: string): Promise<PublicTeam | null> {
  const response = await fetch(`${API}/${encodeURIComponent(slug)}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`The API answered ${response.status}`);
  return response.json();
}
