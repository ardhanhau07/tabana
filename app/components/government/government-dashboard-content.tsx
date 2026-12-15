"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { OsmMap, type MapMarker } from "@/app/components/pkd/osm-map";
import {
  getGovernmentIncidents,
  NATIONAL_MAP_CENTER,
  NATIONAL_MAP_MARKERS,
  type GovernmentScope,
} from "@/app/lib/government";
import { PKD_INCIDENTS, PKD_REPORTS, PKD_TASKS } from "@/app/lib/pkd";
import { PriorityPill } from "@/app/components/pkd/ui";

const numberFormatter = new Intl.NumberFormat("id-ID");

function priorityColor(priority: string) {
  switch (priority) {
    case "Kritis":
      return "#dc2626";
    case "Tinggi":
      return "#f97316";
    case "Sedang":
      return "#eab308";
    default:
      return "#16a34a";
  }
}

export function GovernmentDashboardContent({
  scope,
}: {
  scope: GovernmentScope;
}) {
  const [mapZoom, setMapZoom] = useState(scope === "pusat" ? 4 : 9);
  const isCentral = scope === "pusat";
  const incidents = getGovernmentIncidents(scope);
  const regionalMarkers: MapMarker[] = PKD_INCIDENTS.map((incident) => ({
    lat: incident.lat,
    lon: incident.lon,
    label: `${incident.id} · ${incident.location}`,
    color: priorityColor(incident.priority),
    icon: "incident",
  }));
  const totalAffected = incidents.reduce(
    (total, incident) => total + incident.affected,
    0,
  );
  const metrics = isCentral
    ? [
        {
          label: "Kejadian aktif",
          value: "24",
          note: "Tersebar di 12 provinsi",
        },
        {
          label: "Eskalasi menunggu",
          value: "11",
          note: "Dokumen dalam tinjauan",
        },
        {
          label: "Wilayah Siaga tertinggi",
          value: "Siaga 2",
          note: "4 provinsi",
          emphasis: true,
        },
        {
          label: "Warga terdampak",
          value: "2.486 jiwa",
          note: "Total dari 24 kejadian aktif",
        },
      ]
    : [
        {
          label: "Kejadian aktif",
          value: String(incidents.length),
          note: "Kabupaten Bandung",
        },
        {
          label: "Laporan menunggu",
          value: String(
            PKD_REPORTS.filter(
              (report) => report.status === "Menunggu verifikasi",
            ).length,
          ),
          note: "Perlu tindak lanjut",
        },
        {
          label: "Respons berjalan",
          value: String(
            PKD_TASKS.filter((task) => task.status === "Dikerjakan").length,
          ),
          note: "Tugas lapangan aktif",
        },
        {
          label: "Warga terdampak",
          value: `${numberFormatter.format(totalAffected)} jiwa`,
          note: "Kabupaten Bandung",
        },
      ];

  const markers = isCentral ? NATIONAL_MAP_MARKERS : regionalMarkers;
  const center = isCentral
    ? NATIONAL_MAP_CENTER
    : { lat: -7.055, lon: 107.588 };

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-3 p-4 sm:p-5">
      <header>
        <h1 className="text-[22px] font-semibold leading-7 text-[#1f2937]">
          {isCentral ? "Ringkasan nasional" : "Ringkasan daerah"}
        </h1>
        <p className="mt-0.5 text-[11px] leading-4 text-[#6b7280]">
          {isCentral
            ? "Pantau situasi dan dampak kejadian di seluruh Indonesia."
            : "Pantau situasi dan dampak kejadian di Kabupaten Bandung."}
        </p>
      </header>

      <section
        aria-label="Ringkasan indikator"
        className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex min-h-[76px] flex-col justify-center gap-1 rounded-[10px] border border-[#e5e7eb] bg-white px-3 py-2.5"
          >
            <p className="text-[10px] leading-4 text-[#6b7280]">
              {metric.label}
            </p>
            <p
              className={`text-[20px] font-semibold leading-6 ${
                metric.emphasis ? "text-[#ea580c]" : "text-[#1f2937]"
              }`}
            >
              {metric.value}
            </p>
            <p className="text-[9px] leading-3 text-[#6b7280]">{metric.note}</p>
          </div>
        ))}
      </section>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.7fr)]">
        <section className="min-w-0 rounded-[10px] border border-[#e5e7eb] bg-white p-3">
          <h2 className="text-[12px] font-semibold leading-4 text-[#1f2937]">
            {isCentral
              ? "Sebaran kejadian nasional"
              : "Sebaran kejadian Kabupaten Bandung"}
          </h2>
          <p className="mt-0.5 text-[10px] leading-4 text-[#6b7280]">
            {isCentral
              ? "Pratinjau wilayah prioritas di seluruh Indonesia."
              : `${incidents.length} kejadian terpantau di wilayah Kabupaten Bandung.`}
          </p>

          <div className="relative mt-2 h-[190px] overflow-hidden rounded-[7px] border border-[#e5e7eb] sm:h-[220px]">
            <OsmMap
              center={center}
              zoom={mapZoom}
              markers={markers}
              showMarkerLabels
              className="size-full"
            />
            <div className="absolute right-2 top-2 flex flex-col overflow-hidden rounded-[5px] border border-[#d1d5db] bg-white shadow-sm">
              <button
                type="button"
                aria-label="Perbesar peta"
                onClick={() => setMapZoom((zoom) => Math.min(14, zoom + 1))}
                disabled={mapZoom >= 14}
                className="flex size-7 items-center justify-center border-b border-[#e5e7eb] text-[#374151] hover:bg-gray-50 disabled:opacity-40"
              >
                <Plus className="size-3.5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Perkecil peta"
                onClick={() => setMapZoom((zoom) => Math.max(3, zoom - 1))}
                disabled={mapZoom <= 3}
                className="flex size-7 items-center justify-center text-[#374151] hover:bg-gray-50 disabled:opacity-40"
              >
                <Minus className="size-3.5" aria-hidden />
              </button>
            </div>
          </div>

          <div className="mt-2 flex flex-wrap gap-1.5">
            {(["Kritis", "Tinggi", "Sedang", "Rendah"] as const).map(
              (priority) => (
                <PriorityPill key={priority} priority={priority} />
              ),
            )}
          </div>
        </section>

        <section className="rounded-[10px] border border-[#e5e7eb] bg-white p-3">
          <h2 className="text-[12px] font-semibold leading-4 text-[#1f2937]">
            Kejadian terbaru
          </h2>
          <p className="mt-0.5 text-[10px] leading-4 text-[#6b7280]">
            Pantau kejadian lintas wilayah
          </p>

          <ul className="mt-2 divide-y divide-[#e5e7eb]">
            {incidents.slice(0, 4).map((incident) => (
              <li key={incident.id}>
                <Link
                  href={`/pemerintah/${scope}/kejadian/${incident.id}`}
                  className="flex items-start justify-between gap-2 py-2 hover:bg-gray-50"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-[10px] font-semibold leading-4 text-[#1f2937]">
                      {incident.name}
                    </span>
                    <span className="block truncate text-[9px] leading-3 text-[#6b7280]">
                      {incident.id} · {incident.location}
                    </span>
                  </span>
                  <span className="shrink-0 text-right">
                    <span className="block text-[9px] font-medium text-[#6b7280]">
                      {incident.priority}
                    </span>
                    <span className="block text-[9px] text-[#6b7280]">
                      {numberFormatter.format(incident.affected)} jiwa
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href={`/pemerintah/${scope}/kejadian`}
            className="mt-2 inline-flex items-center text-[10px] font-semibold text-[#c2410c] hover:underline"
          >
            Lihat semua kejadian
          </Link>
        </section>
      </div>
    </div>
  );
}
