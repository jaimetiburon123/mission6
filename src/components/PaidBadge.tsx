export default function PaidBadge({ paid }: { paid: boolean }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-bold whitespace-nowrap ${
        paid ? "bg-lime text-pitch-950" : "bg-amber-200 text-amber-950"
      }`}
    >
      {paid ? "Paid" : "Not paid yet"}
    </span>
  );
}
