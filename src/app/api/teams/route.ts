import { NextResponse } from "next/server";
import { z } from "zod";
import { newTeamSchema } from "@/lib/team-rules";
import { addTeam, getTeams } from "@/lib/teams";

// GET /api/teams -> the list of teams
export async function GET() {
  return NextResponse.json(getTeams());
}

// POST /api/teams -> registers a new team
export async function POST(request: Request) {
  // If the text sent isn't JSON, body is null and the rules reject it
  const body = await request.json().catch(() => null);

  // Always check on the server: anybody can call the API without using our form
  const result = newTeamSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json(
      { error: "Some data is wrong", fields: z.flattenError(result.error).fieldErrors },
      { status: 400 },
    );
  }

  const added = addTeam(result.data);
  if ("error" in added) {
    // 409 Conflict: the data is fine, but the league is full or the name is taken
    return NextResponse.json({ error: added.error }, { status: 409 });
  }
  return NextResponse.json(added.team, { status: 201 });
}
