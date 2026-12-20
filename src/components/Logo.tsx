// The 5 a-side logo: a "5" in a circle + "A-5IDE" (the S of "side" is a lime 5)
export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2 font-display text-3xl font-extrabold tracking-wide whitespace-nowrap italic">
      <span
        className="grid size-10 place-items-center rounded-full bg-chalk text-pitch-900 not-italic"
        aria-hidden="true"
      >
        5
      </span>
      <span aria-hidden="true">
        A-<span className="text-lime">5</span>IDE
      </span>
      <span className="sr-only">5 a-side</span>
    </span>
  );
}
