import ButtonLink from "@/components/ButtonLink";
import { FEATURES, STEPS } from "@/data/content";

// HOME "/" — Server Component: only text, no interactivity, so no 'use client'
export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-pitch-stripes border-b-8 border-chalk text-chalk dark:bg-pitch-stripes-night dark:border-pitch-800">
        <div className="mx-auto flex max-w-4xl flex-col items-center px-gutter py-20 text-center md:py-28">
          <p className="rounded-full border-2 border-lime/60 bg-pitch-900/60 px-4 py-1 text-sm font-bold text-lime">
            Season 2027 · Registrations open
          </p>
          <h1 className="mt-6 font-display text-5xl leading-none font-extrabold uppercase italic md:text-7xl lg:text-8xl">
            Your weekend league <span className="text-lime">starts here</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-chalk/90 md:text-xl">
            Build your team of 5 to 10 friends, pick your match days and play every weekend.
          </p>
          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">
            <ButtonLink href="/register">Register your team ⚽</ButtonLink>
            <ButtonLink href="/teams" variant="outline">
              See the teams
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* FEATURES: grid, 1 → 2 → 3 columns */}
      <section aria-labelledby="features-title" className="px-gutter py-20">
        <div className="mx-auto max-w-6xl">
          <h2
            id="features-title"
            className="text-center font-display text-4xl font-extrabold text-pitch-900 uppercase italic md:text-5xl dark:text-chalk"
          >
            Why play with us
          </h2>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => (
              <article
                key={f.title}
                className="rounded-card border-2 border-pitch-100 bg-white p-6 dark:border-pitch-800 dark:bg-pitch-900"
              >
                <span className="text-4xl" aria-hidden="true">
                  {f.icon}
                </span>
                <h3 className="mt-4 font-display text-2xl font-extrabold text-pitch-900 uppercase dark:text-chalk">
                  {f.title}
                </h3>
                <p className="mt-2 text-pitch-800 dark:text-pitch-100">{f.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS: flex, column → row */}
      <section aria-labelledby="how-title" className="bg-pitch-900 px-gutter py-20 text-chalk dark:bg-pitch-950">
        <div className="mx-auto max-w-6xl">
          <h2 id="how-title" className="text-center font-display text-4xl font-extrabold uppercase italic md:text-5xl">
            How it works
          </h2>
          <ol className="mt-12 flex flex-col gap-6 md:flex-row">
            {STEPS.map((s) => (
              <li key={s.number} className="flex flex-1 gap-5 rounded-card bg-pitch-800 p-6 md:flex-col dark:bg-pitch-900">
                <span className="w-12 shrink-0 font-display text-7xl leading-none font-extrabold text-lime italic" aria-hidden="true">
                  {s.number}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-extrabold uppercase">
                    <span className="sr-only">Step {s.number}: </span>
                    {s.title}
                  </h3>
                  <p className="mt-2 text-chalk/85">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <ButtonLink href="/register">Join the league</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
