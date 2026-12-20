import { describe, expect, it } from "vitest";
import { GOOD_TEAM } from "@/test/example-team";
import { newTeamSchema, slugify } from "./team-rules";

// Returns the names of the fields with an error ([] = the team is accepted)
function wrongFields(changes: object) {
  const result = newTeamSchema.safeParse({ ...GOOD_TEAM, ...changes });
  return result.success ? [] : result.error.issues.map((issue) => issue.path[0]);
}

describe("rules to register a team", () => {
  it("accepts 5 and 10 players, the two limits", () => {
    expect(wrongFields({ players: 5 })).toEqual([]);
    expect(wrongFields({ players: 10 })).toEqual([]);
  });

  it("rejects 4, 11, half a player and an empty field", () => {
    for (const players of [4, 11, 6.5, ""]) {
      expect(wrongFields({ players })).toEqual(["players"]);
    }
  });

  it("turns the text of the form into a number", () => {
    expect(newTeamSchema.parse({ ...GOOD_TEAM, players: "7" }).players).toBe(7);
  });

  it("rejects a name made only of spaces or symbols", () => {
    expect(wrongFields({ teamName: "      " })).toContain("teamName");
    expect(wrongFields({ teamName: "⚽⚽⚽" })).toEqual(["teamName"]);
  });

  it("asks competitive teams for a phone, but not casual ones", () => {
    expect(wrongFields({ level: "competitive", phone: "" })).toEqual(["phone"]);
    expect(wrongFields({ level: "competitive", phone: "612345678" })).toEqual([]);
    expect(wrongFields({ level: "casual", phone: "" })).toEqual([]);
  });

  it("rejects a phone with 8 or 10 digits", () => {
    expect(wrongFields({ phone: "12345678" })).toEqual(["phone"]);
    expect(wrongFields({ phone: "1234567890" })).toEqual(["phone"]);
  });

  // REGRESSION: the phone message only appeared after fixing all the other fields
  it("says the phone is missing even when other fields are wrong too", () => {
    expect(wrongFields({ shirtColour: "", level: "competitive", phone: "" })).toEqual(["shirtColour", "phone"]);
  });
});

describe("web address of a team", () => {
  it("has no accents, capitals, spaces or symbols", () => {
    expect(slugify("Los Cracks")).toBe("los-cracks");
    expect(slugify("  ¡Ñoños,   Ágiles!  ")).toBe("nonos-agiles");
  });
});
