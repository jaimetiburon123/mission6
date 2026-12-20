import type { Team } from "@/lib/team-rules";

// Complete classes per colour (Tailwind needs to see them whole)
const COLOURS: Record<Team["shirtColour"], string> = {
  white: "bg-white",
  black: "bg-black",
  red: "bg-red-600",
  blue: "bg-blue-600",
  green: "bg-green-500",
  yellow: "bg-yellow-400",
};

// A round badge with the colour of the shirt. The name of the colour is always
// written next to it, so nobody depends on seeing the colour
export default function Shirt({ colour, big = false }: { colour: Team["shirtColour"]; big?: boolean }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-full border-4 border-pitch-300 ${COLOURS[colour]} ${big ? "size-24" : "size-12"}`}
      aria-hidden="true"
    />
  );
}
