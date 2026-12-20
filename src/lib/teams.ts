import { LEAGUE_SIZE, slugify, type NewTeam, type PublicTeam, type Team } from "./team-rules";

// THE TEAMS. Only the API uses this file (the pages use lib/api.ts).
// They are kept in memory: new teams disappear when the server restarts
// (known limitation, a real league would use a database).
const STARTING_TEAMS: Team[] = [
  {
    slug: "galacticos-fc",
    teamName: "Galacticos FC",
    captain: "Hugo Martín",
    email: "hugo@example.com",
    players: 7,
    shirtColour: "white",
    matchDays: ["saturday", "sunday"],
    level: "competitive",
    phone: "612345678",
    paid: true,
  },
  {
    slug: "los-cracks",
    teamName: "Los Cracks",
    captain: "Lucía Pérez",
    email: "lucia@example.com",
    players: 6,
    shirtColour: "blue",
    matchDays: ["friday"],
    level: "casual",
    phone: "",
    paid: false,
  },
  {
    slug: "pista-kings",
    teamName: "Pista Kings",
    captain: "Mario Ruiz",
    email: "mario@example.com",
    players: 5,
    shirtColour: "black",
    matchDays: ["sunday"],
    level: "casual",
    phone: "",
    paid: false,
  },
  {
    slug: "rayo-vallekickers",
    teamName: "Rayo Vallekickers",
    captain: "Sofía Navarro",
    email: "sofia@example.com",
    players: 8,
    shirtColour: "red",
    matchDays: ["friday", "saturday"],
    level: "competitive",
    phone: "634987123",
    paid: true,
  },
  {
    slug: "banana-strikers",
    teamName: "Banana Strikers",
    captain: "Diego Alonso",
    email: "diego@example.com",
    players: 6,
    shirtColour: "yellow",
    matchDays: ["sunday"],
    level: "casual",
    phone: "",
    paid: false,
  },
];

// globalThis: one single list shared by all the API routes. In a normal
// variable, Next.js could create a fresh copy every time it reloads this file
const store = globalThis as typeof globalThis & { leagueTeams?: Team[] };
store.leagueTeams ??= [...STARTING_TEAMS];
const teams = store.leagueTeams;

// Takes out the private data (email and phone) before a team leaves the server
function toPublic(team: Team): PublicTeam {
  return {
    slug: team.slug,
    teamName: team.teamName,
    captain: team.captain,
    players: team.players,
    shirtColour: team.shirtColour,
    matchDays: team.matchDays,
    level: team.level,
    paid: team.paid,
  };
}

export function getTeams(): PublicTeam[] {
  return teams.map(toPublic);
}

// null = that team doesn't exist
export function getTeam(slug: string): PublicTeam | null {
  const team = teams.find((t) => t.slug === slug);
  return team ? toPublic(team) : null;
}

// Returns the new team, or the reason why it can't join
export function addTeam(data: NewTeam): { team: PublicTeam } | { error: string } {
  if (teams.length >= LEAGUE_SIZE) {
    return { error: `The league is full (${LEAGUE_SIZE} teams)` };
  }
  const slug = slugify(data.teamName);
  if (teams.some((t) => t.slug === slug)) {
    return { error: "There is already a team with that name" };
  }
  const team: Team = { ...data, slug, paid: false };
  teams.push(team);
  return { team: toPublic(team) };
}

export function setPaid(slug: string, paid: boolean): PublicTeam | null {
  const team = teams.find((t) => t.slug === slug);
  if (!team) return null;
  team.paid = paid;
  return toPublic(team);
}

// true = deleted, false = it didn't exist
export function deleteTeam(slug: string): boolean {
  const index = teams.findIndex((t) => t.slug === slug);
  if (index === -1) return false;
  teams.splice(index, 1);
  return true;
}
