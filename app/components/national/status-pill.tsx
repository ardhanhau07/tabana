import type { ReportStatus } from "@/app/lib/reports";

const STATUS_STYLES: Record<
  ReportStatus,
  { pill: string; dot: string }
> = {
  Terverifikasi: {
    pill: "bg-green-50 text-green-700",
    dot: "bg-green-600",
  },
  "Menunggu verifikasi": {
    pill: "bg-amber-50 text-amber-700",
    dot: "bg-amber-500",
  },
  "Terindikasi Duplikat": {
    pill: "bg-red-600 text-white",
    dot: "bg-white",
  },
};

export function StatusPill({
  status,
  className = "",
}: {
  status: ReportStatus;
  className?: string;
}) {
  const style = STATUS_STYLES[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${style.pill} ${className}`}
    >
      <span className={`size-1.5 rounded-full ${style.dot}`} />
      {status}
    </span>
  );
}
