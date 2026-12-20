"use client"; // needs the browser: typing, error messages and sending the form

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { MATCH_DAYS, SHIRT_COLOURS, newTeamSchema } from "@/lib/team-rules";

// The league rules (the same ones the API checks) + one box only the form has
const formSchema = newTeamSchema.safeExtend({
  acceptsRules: z.literal(true, { error: "You must accept the league rules" }),
});
type FormInput = z.input<typeof formSchema>; // what the fields contain
type FormOutput = z.output<typeof formSchema>; // after Zod checks and converts it

const FIELD =
  "mt-1 w-full rounded-xl border-2 border-pitch-600 bg-white px-4 py-3 text-pitch-950 focus-visible:ring-4 focus-visible:ring-pitch-300 focus-visible:outline-hidden aria-invalid:border-red-700 dark:border-pitch-300 dark:bg-pitch-900 dark:text-chalk dark:aria-invalid:border-red-400";
const OPTION = "flex items-center gap-2 py-2 capitalize";
const BOX = "size-5 accent-pitch-600 dark:accent-lime";

function ErrorText({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-1 font-semibold text-red-700 dark:text-red-300">
      {message}
    </p>
  );
}

export default function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<FormInput, unknown, FormOutput>({
    resolver: zodResolver(formSchema),
    defaultValues: { teamName: "", captain: "", email: "", players: 5, matchDays: [], level: "casual", phone: "" },
  });

  // Only runs when all the rules pass. It sends the team to OUR API
  async function onSubmit(data: FormOutput) {
    try {
      const response = await fetch("/api/teams", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const answer = await response.json();

      if (response.ok) {
        router.push(`/teams/${answer.slug}`); // 201: go to the new team's page
        return;
      }
      // 400: put each error of the server under its field
      for (const [field, messages] of Object.entries(answer.fields ?? {})) {
        setError(field as keyof FormInput, { message: (messages as string[])[0] });
      }
      // 400 or 409 (league full, name taken): the general message
      setError("root", { message: answer.error });
    } catch {
      // No answer at all. The form is not cleared, so nothing typed is lost
      setError("root", { message: "We couldn't reach the server. Try again in a moment." });
    }
  }

  // Marks a field as wrong and links it to its message (for screen readers)
  const a11y = (name: keyof FormInput) => ({
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
  });

  const sending = isSubmitting || isSubmitSuccessful;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 flex flex-col gap-6">
      <div>
        <label htmlFor="teamName" className="font-bold">Team name</label>
        <input id="teamName" className={FIELD} {...register("teamName")} {...a11y("teamName")} />
        <ErrorText id="error-teamName" message={errors.teamName?.message} />
      </div>

      <div>
        <label htmlFor="captain" className="font-bold">Captain</label>
        <input id="captain" autoComplete="name" className={FIELD} {...register("captain")} {...a11y("captain")} />
        <ErrorText id="error-captain" message={errors.captain?.message} />
      </div>

      <div>
        <label htmlFor="email" className="font-bold">Captain&apos;s email</label>
        <input id="email" type="email" autoComplete="email" className={FIELD} {...register("email")} {...a11y("email")} />
        <ErrorText id="error-email" message={errors.email?.message} />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="players" className="font-bold">Players (5 to 10)</label>
          <input id="players" type="number" min="5" max="10" className={FIELD} {...register("players")} {...a11y("players")} />
          <ErrorText id="error-players" message={errors.players?.message} />
        </div>
        <div>
          <label htmlFor="shirtColour" className="font-bold">Shirt colour</label>
          <select id="shirtColour" defaultValue="" className={`${FIELD} capitalize`} {...register("shirtColour")} {...a11y("shirtColour")}>
            <option value="">Choose…</option>
            {SHIRT_COLOURS.map((colour) => (
              <option key={colour} value={colour}>{colour}</option>
            ))}
          </select>
          <ErrorText id="error-shirtColour" message={errors.shirtColour?.message} />
        </div>
      </div>

      <fieldset aria-describedby={errors.matchDays ? "error-matchDays" : undefined}>
        <legend className="font-bold">Match days</legend>
        <div className="flex flex-wrap gap-x-6">
          {MATCH_DAYS.map((day) => (
            <label key={day} className={OPTION}>
              <input type="checkbox" value={day} className={BOX} {...register("matchDays")} /> {day}
            </label>
          ))}
        </div>
        <ErrorText id="error-matchDays" message={errors.matchDays?.message} />
      </fieldset>

      <fieldset>
        <legend className="font-bold">Level</legend>
        <div className="flex flex-wrap gap-x-6">
          {(["casual", "competitive"] as const).map((level) => (
            <label key={level} className={OPTION}>
              <input type="radio" value={level} className={BOX} {...register("level")} /> {level}
            </label>
          ))}
        </div>
        <ErrorText id="error-level" message={errors.level?.message} />
      </fieldset>

      <div>
        <label htmlFor="phone" className="font-bold">Phone (required for competitive teams)</label>
        <input id="phone" type="tel" autoComplete="tel" className={FIELD} {...register("phone")} {...a11y("phone")} />
        <ErrorText id="error-phone" message={errors.phone?.message} />
      </div>

      <div>
        <label className="flex items-center gap-2 py-2">
          <input type="checkbox" className={BOX} {...register("acceptsRules")} {...a11y("acceptsRules")} /> I accept the
          league rules
        </label>
        <ErrorText id="error-acceptsRules" message={errors.acceptsRules?.message} />
      </div>

      <div>
        <button
          disabled={sending}
          className="w-full rounded-full bg-lime px-7 py-4 text-lg font-bold text-pitch-950 shadow-lg transition hover:bg-lime-dark focus-visible:ring-4 focus-visible:ring-pitch-500 focus-visible:outline-hidden disabled:opacity-60"
        >
          {sending ? "Registering…" : "Register team ⚽"}
        </button>
        <ErrorText id="error-root" message={errors.root?.message} />
      </div>
    </form>
  );
}
