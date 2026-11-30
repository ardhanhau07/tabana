import type { ReactNode } from "react";
import { House, TriangleAlert, Waves } from "lucide-react";

export function ReportMap() {
  return (
    <div className="relative h-[300px] overflow-hidden rounded-lg bg-[#EDF2E9]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/nasional/jaringan-jalan.svg"
        alt=""
        aria-hidden
        className="absolute inset-0 size-full object-fill"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/nasional/sungai-citarum.svg"
        alt=""
        aria-hidden
        className="absolute -bottom-10 -right-10 w-[85%] object-contain"
      />

      <span className="absolute left-6 top-6 text-[10px] font-semibold tracking-[0.12em] text-gray-500">
        KABUPATEN BANDUNG
      </span>
      <span className="absolute left-[43%] top-[36%] text-[11px] text-gray-500">
        Dayeuhkolot
      </span>
      <span className="absolute bottom-[14%] left-[38%] text-[11px] text-gray-500">
        Citarum
      </span>

      <MapPin
        color="#DC2626"
        className="left-[30%] top-[46%]"
        label="Titik laporan"
      >
        <TriangleAlert className="size-3 text-white" strokeWidth={2.5} />
      </MapPin>

      <MapPin
        color="#EA580C"
        className="left-[55%] top-[62%]"
        label="Titik genangan"
      >
        <Waves className="size-3 text-white" strokeWidth={2.5} />
      </MapPin>

      <MapPin
        color="#16A34A"
        className="left-[20%] top-[68%]"
        label="Titik evakuasi"
      >
        <House className="size-3 text-white" strokeWidth={2.5} />
      </MapPin>

      <span className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-md bg-white/95 px-2.5 py-1.5 text-[10px] font-medium text-gray-700 shadow-sm">
        <span className="size-1.5 rounded-full bg-green-600" />
        LP-0241 • RW 05 Dayeuhkolot
      </span>
    </div>
  );
}

function MapPin({
  color,
  className,
  label,
  children,
}: {
  color: string;
  className: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`absolute -translate-x-1/2 -translate-y-full drop-shadow-sm ${className}`}
      role="img"
      aria-label={label}
    >
      <svg width="34" height="40" viewBox="0 0 30 35" fill="none">
        <path
          d="M15 3C8.71429 3 4 7.67308 4 13.9038C4 21.1731 15 30 15 30C15 30 26 21.1731 26 13.9038C26 7.67308 21.2857 3 15 3Z"
          fill={color}
          stroke="white"
          strokeWidth="2"
        />
      </svg>
      <span className="absolute left-1/2 top-[13px] flex -translate-x-1/2">
        {children}
      </span>
    </span>
  );
}
