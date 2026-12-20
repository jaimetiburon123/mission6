import { z } from "zod";

// THE RULES of the league (the same ones as the Mission 4 form).
// No server code here, so the form (step 4) can use the same rules as the API.
export const LEAGUE_SIZE = 8;
export const SHIRT_COLOURS = ["white", "black", "red", "blue", "green", "yellow"] as const;
export const MATCH_DAYS = ["friday", "saturday", "sunday"] as const;
export const LEVELS = ["casual", "competitive"] as const;

// The team name written for a web address: "Los Galácticos" -> "los-galacticos"
export function slugify(name: string) {
  return name
    .normalize("NFD") // splits "á" into "a" + accent…
    .replace(/[\u0300-\u036f]/g, "") // …and removes the accent
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-") // anything else becomes a dash
    .replace(/^-|-$/g, ""); // no dashes at the start or the end
}

// What somebody must send to register a team
export const newTeamSchema = z
  .object({
    teamName: z
      .string({ error: "Write the team name" })
      .trim()
      .min(3, "The team name needs at least 3 characters")
      .max(25, "The team name can have at most 25 characters")
      // A name made only of symbols would have an empty address
      .refine((name) => slugify(name) !== "", "The team name needs letters or numbers"),
    captain: z.string({ error: "Tell us the captain's name" }).trim().min(2, "Tell us the captain's name"),
    email: z.email("That email doesn't look valid"),
    // Forms always give text: z.coerce turns "6" into 6 before checking
    players: z.coerce
      .number({ error: "Write the number of players" })
      .int("Players must be a whole number")
      .min(5, "A five-a-side team needs at least 5 players")
      .max(10, "A squad can have at most 10 players"),
    shirtColour: z.enum(SHIRT_COLOURS, { error: "Choose a shirt colour" }),
    matchDays: z
      .array(z.enum(MATCH_DAYS), { error: "Pick at least one match day" })
      .min(1, "Pick at least one match day"),
    level: z.enum(LEVELS, { error: "Choose a level" }),
    phone: z
      .string()
      .trim()
      .regex(/^(\d{9})?$/, "The phone number must have 9 digits")
      .default(""),
  })
  // Cross-field rule: competitive teams must leave a phone number
  .refine((team) => team.level !== "competitive" || team.phone !== "", {
    error: "Competitive teams must give a phone number",
    path: ["phone"],
    // Normally Zod skips this rule if another field is wrong, and the phone message
    // only appeared later. "when" makes it run always (if a real object was sent)
    when: ({ value }) => typeof value === "object" && value !== null,
  });

// The only thing that can be changed in a team: paid or not
export const updateTeamSchema = z.object({
  paid: z.boolean({ error: "paid must be true or false" }),
});

// TypeScript types taken from the rules, so they can never disagree
export type NewTeam = z.infer<typeof newTeamSchema>;
export type Team = NewTeam & { slug: string; paid: boolean };

// What everybody can see: a team without the captain's email and phone
export type PublicTeam = Omit<Team, "email" | "phone">;
