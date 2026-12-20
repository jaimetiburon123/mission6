// NESTED LAYOUT: the frame of the /teams section, inside the root layout.
// It appears in /teams and in every /teams/[slug], but not in the home page
export default function TeamsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <div className="bg-pitch-stripes border-b-4 border-chalk py-6 text-chalk dark:bg-pitch-stripes-night dark:border-pitch-800">
        <p className="mx-auto max-w-6xl px-gutter font-display text-2xl font-extrabold uppercase italic">
          The league · Season 2027
        </p>
      </div>
      {children}
    </>
  );
}
