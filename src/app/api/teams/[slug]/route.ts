import { NextResponse } from "next/server";
import { updateTeamSchema } from "@/lib/team-rules";
import { deleteTeam, getTeam, setPaid } from "@/lib/teams";

// In Next.js 16 params is a promise: it always needs await
type Context = { params: Promise<{ slug: string }> };

const notFound = () => NextResponse.json({ error: "That team doesn't exist" }, { status: 404 });

// GET /api/teams/los-cracks -> one team
export async function GET(_request: Request, { params }: Context) {
  const { slug } = await params;
  const team = getTeam(slug);
  return team ? NextResponse.json(team) : notFound();
}

// PATCH /api/teams/los-cracks -> marks it as paid or not paid
export async function PATCH(request: Request, { params }: Context) {
  const { slug } = await params;
  const body = await request.json().catch(() => null);

  const result = updateTeamSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: "paid must be true or false" }, { status: 400 });
  }

  const team = setPaid(slug, result.data.paid);
  return team ? NextResponse.json(team) : notFound();
}

// DELETE /api/teams/los-cracks -> removes it from the league
export async function DELETE(_request: Request, { params }: Context) {
  const { slug } = await params;
  return deleteTeam(slug) ? NextResponse.json({ deleted: slug }) : notFound();
}
