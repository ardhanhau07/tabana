import Link from "next/link";
import { Sparkles } from "lucide-react";
import { OsmMap, type MapMarker } from "@/app/components/pkd/osm-map";
import { PriorityPill, StatusPill } from "@/app/components/pkd/ui";
import {
  type GovernmentIncident,
  type GovernmentScope,
} from "@/app/lib/government";
import { PKD_INCIDENTS } from "@/app/lib/pkd";

export function GovernmentIncidentDetailContent({
  scope,
  incident,
}: {
  scope: GovernmentScope;
  incident: GovernmentIncident;
}) {
  const isRegionalIncident = incident.region === "Kabupaten Bandung";
  const localMarkers: MapMarker[] = isRegionalIncident
    ? PKD_INCIDENTS.map((localIncident) => ({
        lat: localIncident.lat,
        lon: localIncident.lon,
        label: `${localIncident.id} · ${localIncident.location}`,
        color:
          localIncident.priority === "Kritis"
            ? "#dc2626"
            : localIncident.priority === "Tinggi"
              ? "#f97316"
              : localIncident.priority === "Sedang"
                ? "#eab308"
                : "#16a34a",
        icon: "incident",
      }))
    : [];
  const selectedMarker = {
    lat: incident.lat,
    lon: incident.lon,
    label: `${incident.id} · ${incident.location}`,
    color: incident.priority === "Kritis" ? "#dc2626" : "#f97316",
    icon: "incident" as const,
  };
  const mapMarkers = [
    selectedMarker,
    ...localMarkers.filter((marker) => marker.label !== selectedMarker.label),
  ];
  const timeline =
    incident.timeline ?? [
      {
        time: incident.startedAt.split(" · ").pop() ?? "",
        text: "Laporan diterima.",
      },
      { time: "09.20 WIB", text: "Pemerintah daerah melakukan pemantauan." },
      { time: "09.30 WIB", text: "Koordinasi penanganan lapangan berjalan." },
    ];
  const taskCount = incident.taskCount ?? 1;
  const activeTasks = incident.activeTasks ?? 1;
  const completedTasks = incident.completedTasks ?? 0;
  const finishedPercent = Math.round((completedTasks / taskCount) * 100);

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-3 p-4 sm:p-5">
      <Link
        href={`/pemerintah/${scope}/kejadian`}
        className="w-fit text-[10px] font-medium text-[#6b7280] hover:text-[#9a3412]"
      >
        Kejadian / {incident.id}
      </Link>

      <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[22px] font-semibold leading-7 text-[#1f2937]">
            {incident.name}
          </h1>
          <p className="mt-0.5 text-[10px] leading-4 text-[#6b7280]">
            {incident.id} · {incident.region} · Mulai {incident.startedAt}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusPill
            status={incident.status}
            tone={incident.status === "Dalam penanganan" ? "blue" : "neutral"}
          />
          <PriorityPill priority={incident.priority} />
        </div>
      </header>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.3fr)_minmax(280px,0.9fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <section className="rounded-[10px] border border-[#e5e7eb] bg-white p-3">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-[#ea580c]" aria-hidden />
              <h2 className="text-[12px] font-semibold text-[#1f2937]">
                Ringkasan
              </h2>
              <span className="rounded bg-[#ffedd5] px-1.5 py-0.5 text-[8px] font-bold text-[#9a3412]">
                AI
              </span>
            </div>
            <p className="mt-2 text-[10px] leading-[17px] text-[#1f2937]">
              {incident.summary}
            </p>
            <p className="mt-1.5 text-[10px] leading-[17px] text-[#1f2937]">
              {incident.condition}
            </p>
            <p className="mt-2 text-[9px] leading-4 text-[#6b7280]">
              Ringkasan berdasarkan laporan daerah dan pembaruan penanganan.
            </p>
          </section>

          <section className="rounded-[10px] border border-[#e5e7eb] bg-white p-3">
            <h2 className="text-[12px] font-semibold text-[#1f2937]">
              Hasil penanganan
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-3">
              <Metric label="Total tugas" value={taskCount} />
              <Metric label="Berjalan" value={activeTasks} tone="blue" />
              <Metric label="Selesai" value={completedTasks} tone="green" />
            </div>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e5e7eb]">
              <div
                className="h-full rounded-full bg-[#16a34a]"
                style={{ width: `${finishedPercent}%` }}
              />
            </div>
            <p className="mt-1.5 text-[9px] text-[#6b7280]">
              {finishedPercent}% selesai · {completedTasks} dari {taskCount} tugas
            </p>
          </section>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          <section className="rounded-[10px] border border-[#e5e7eb] bg-white p-3">
            <h2 className="text-[12px] font-semibold text-[#1f2937]">
              Lokasi kejadian
            </h2>
            <div className="mt-2 h-[150px] overflow-hidden rounded-[7px] border border-[#e5e7eb]">
              <OsmMap
                center={{ lat: incident.lat, lon: incident.lon }}
                zoom={isRegionalIncident ? 10 : 12}
                markers={mapMarkers}
                showMarkerLabels
                className="size-full"
              />
            </div>
            <p className="mt-1.5 text-[9px] text-[#6b7280]">
              {incident.location} · {incident.region}
            </p>
          </section>

          <section className="rounded-[10px] border border-[#e5e7eb] bg-white p-3">
            <h2 className="text-[12px] font-semibold text-[#1f2937]">
              Kronologi singkat
            </h2>
            <ol className="mt-2">
              {timeline.map((item) => (
                <li
                  key={`${item.time}-${item.text}`}
                  className="grid grid-cols-[52px_1fr] gap-2 border-t border-[#e5e7eb] py-2 first:border-t-0"
                >
                  <span className="text-[9px] font-semibold text-[#1f2937]">
                    {item.time}
                  </span>
                  <span className="text-[9px] leading-4 text-[#6b7280]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  );
}

function Metric({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: "blue" | "green";
}) {
  const valueColor =
    tone === "blue"
      ? "text-[#2563eb]"
      : tone === "green"
        ? "text-[#16a34a]"
        : "text-[#1f2937]";

  return (
    <div>
      <p className="text-[9px] text-[#6b7280]">{label}</p>
      <p className={`mt-0.5 text-[20px] font-semibold leading-6 ${valueColor}`}>
        {value}
      </p>
    </div>
  );
}
