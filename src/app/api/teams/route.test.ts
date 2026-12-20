import { beforeEach, describe, expect, it, vi } from "vitest";
import { GOOD_TEAM } from "@/test/example-team";

let list: typeof import("./route");
let one: typeof import("./[slug]/route");

// Every test starts with a new league (the 5 starting teams)
beforeEach(async () => {
  vi.resetModules();
  delete (globalThis as { leagueTeams?: unknown }).leagueTeams;
  list = await import("./route");
  one = await import("./[slug]/route");
});

const request = (method: string, body?: unknown) =>
  new Request("http://localhost/api/teams", { method, body: JSON.stringify(body) });
const create = (changes: object = {}) => list.POST(request("POST", { ...GOOD_TEAM, ...changes }));
const at = (slug: string) => ({ params: Promise.resolve({ slug }) });

describe("registering a team", () => {
  it("gives 201 and the team is in the league", async () => {
    expect((await create()).status).toBe(201);
    expect((await one.GET(request("GET"), at("tiki-taka-fc"))).status).toBe(200);
  });

  it("never lets a team register itself as already paid", async () => {
    const team = await (await create({ paid: true })).json();
    expect(team.paid).toBe(false);
  });

  it("gives 400, says which field is wrong and adds nothing", async () => {
    const response = await create({ players: 4 });
    expect(response.status).toBe(400);
    expect(Object.keys((await response.json()).fields)).toEqual(["players"]);
    expect(await (await list.GET()).json()).toHaveLength(5);
  });

  it("gives 400 if the body is not JSON", async () => {
    const broken = new Request("http://localhost/api/teams", { method: "POST", body: "this is not JSON" });
    expect((await list.POST(broken)).status).toBe(400);
  });

  it("gives 409 if the name is taken, even written differently", async () => {
    expect((await create({ teamName: "LOS  cracks" })).status).toBe(409);
  });

  it("lets team number 8 join, but not number 9", async () => {
    await create({ teamName: "Team 6" });
    await create({ teamName: "Team 7" });
    expect((await create({ teamName: "Team 8" })).status).toBe(201);
    expect((await create({ teamName: "Team 9" })).status).toBe(409);
  });
});

describe("a team that is already in the league", () => {
  it("never shows the captain's email or phone", async () => {
    await create({ level: "competitive", email: "secret@example.com", phone: "699999999" });
    for (const answer of [await list.GET(), await one.GET(request("GET"), at("tiki-taka-fc"))]) {
      const text = await answer.text();
      expect(text).toContain("Tiki Taka FC"); // the team is there…
      expect(text).not.toMatch(/secret@example\.com|699999999/); // …but not its private data
    }
  });

  it("remembers that it has paid", async () => {
    await one.PATCH(request("PATCH", { paid: true }), at("los-cracks"));
    const team = await (await one.GET(request("GET"), at("los-cracks"))).json();
    expect(team.paid).toBe(true);
  });

  it("gives 400 if paid is not true or false", async () => {
    expect((await one.PATCH(request("PATCH", { paid: "yes" }), at("los-cracks"))).status).toBe(400);
  });

  it("is gone after deleting it: the second time gives 404", async () => {
    expect((await one.DELETE(request("DELETE"), at("los-cracks"))).status).toBe(200);
    expect((await one.DELETE(request("DELETE"), at("los-cracks"))).status).toBe(404);
  });
});
