export type SiagaLevel = "Siaga 1" | "Siaga 2" | "Siaga 3" | "Siaga 4";

export function LencanaSiaga({
  tingkat,
  className = "",
}: {
  tingkat: SiagaLevel;
  className?: string;
}) {
  const styles: Record<
    SiagaLevel,
    { bg: string; text: string; dot: string }
  > = {
    "Siaga 1": {
      bg: "bg-[#dc2626]",
      text: "text-white",
      dot: "bg-white",
    },
    "Siaga 2": {
      bg: "bg-[#ea580c]",
      text: "text-[#111827]",
      dot: "bg-[#111827]",
    },
    "Siaga 3": {
      bg: "bg-[#eab308]",
      text: "text-[#111827]",
      dot: "bg-[#111827]",
    },
    "Siaga 4": {
      bg: "bg-[#16a34a]",
      text: "text-[#111827]",
      dot: "bg-[#111827]",
    },
  };

  const current = styles[tingkat];

  return (
    <span
      className={`inline-flex h-[28px] shrink-0 items-center gap-[6px] rounded-full px-[10px] text-[13px] font-medium whitespace-nowrap ${current.bg} ${current.text} ${className}`}
    >
      <span className={`size-[6px] shrink-0 rounded-full ${current.dot}`} />
      {tingkat}
    </span>
  );
}
