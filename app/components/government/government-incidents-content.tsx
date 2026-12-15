"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  getGovernmentIncidents,
  type GovernmentScope,
} from "@/app/lib/government";
import { PriorityPill, StatusPill } from "@/app/components/pkd/ui";

const numberFormatter = new Intl.NumberFormat("id-ID");

export function GovernmentIncidentsContent({
  scope,
}: {
  scope: GovernmentScope;
}) {
  const incidents = getGovernmentIncidents(scope);
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("Semua wilayah");
  const [status, setStatus] = useState("Semua status");
  const [priority, setPriority] = useState("Semua prioritas");
  const isCentral = scope === "pusat";
  const regionOptions = [
    "Semua wilayah",
    ...new Set(incidents.map((incident) => incident.region)),
  ];

  const filteredIncidents = useMemo(() => {
    const searchTerm = query.trim().toLocaleLowerCase("id-ID");

    return incidents.filter((incident) => {
      const matchesQuery =
        !searchTerm ||
        [
          incident.id,
          incident.name,
          incident.type,
          incident.region,
          incident.province,
          incident.location,
        ]
          .join(" ")
          .toLocaleLowerCase("id-ID")
          .includes(searchTerm);
      const matchesRegion =
        region === "Semua wilayah" ||
        incident.region === region ||
        incident.location === region;
      const matchesStatus =
        status === "Semua status" || incident.status === status;
      const matchesPriority =
        priority === "Semua prioritas" || incident.priority === priority;

      return (
        matchesQuery && matchesRegion && matchesStatus && matchesPriority
      );
    });
  }, [incidents, priority, query, region, status]);

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-3 p-4 sm:p-5">
      <header>
        <h1 className="text-[22px] font-semibold leading-7 text-[#1f2937]">
          Kejadian
        </h1>
        <p className="mt-0.5 text-[11px] leading-4 text-[#6b7280]">
          {isCentral
            ? "Pantau kejadian dan jumlah warga terdampak lintas wilayah Indonesia."
            : "Pantau kejadian dan jumlah warga terdampak di Kabupaten Bandung."}
        </p>
      </header>

      <section className="grid gap-3 rounded-[10px] border border-[#e5e7eb] bg-white p-3 sm:grid-cols-2 xl:grid-cols-[minmax(240px,1.5fr)_minmax(150px,1fr)_minmax(150px,1fr)_minmax(150px,1fr)]">
        <label className="block">
          <span className="mb-1 block text-[10px] font-semibold text-[#1f2937]">
            Cari kejadian
          </span>
          <span className="relative block">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[#6b7280]"
              aria-hidden
            />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              type="search"
              placeholder="Cari ID, jenis, atau wilayah..."
              className="h-9 w-full rounded-[7px] border border-[#d1d5db] bg-white pl-8 pr-2.5 text-[10px] text-[#1f2937] outline-none placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
            />
          </span>
        </label>

        <FilterField
          label="Wilayah"
          value={region}
          options={regionOptions}
          onChange={setRegion}
        />
        <FilterField
          label="Status"
          value={status}
          options={["Semua status", "Dalam penanganan", "Dipantau"]}
          onChange={setStatus}
        />
        <FilterField
          label="Prioritas"
          value={priority}
          options={[
            "Semua prioritas",
            "Kritis",
            "Tinggi",
            "Sedang",
            "Rendah",
          ]}
          onChange={setPriority}
        />
      </section>

      <section className="overflow-hidden rounded-[10px] border border-[#e5e7eb] bg-white">
        <div className="border-b border-[#e5e7eb] px-3 py-2.5">
          <h2 className="text-[12px] font-semibold leading-4 text-[#1f2937]">
            Daftar kejadian
          </h2>
          <p className="mt-0.5 text-[10px] leading-4 text-[#6b7280]">
            {query.trim()
              ? `Hasil pencarian untuk “${query.trim()}”`
              : `Pratinjau ${filteredIncidents.length} dari ${isCentral ? 24 : incidents.length} kejadian aktif`}
          </p>
        </div>

        {filteredIncidents.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[790px] border-collapse text-left">
              <thead>
                <tr className="h-8 border-b border-[#e5e7eb] bg-[#f9fafb] text-[9px] font-medium text-[#6b7280]">
                  <th className="px-3 font-medium">ID</th>
                  <th className="px-2 font-medium">Jenis</th>
                  <th className="px-2 font-medium">Wilayah</th>
                  <th className="px-2 font-medium">Status</th>
                  <th className="px-2 font-medium">Prioritas</th>
                  <th className="px-2 font-medium">Terdampak</th>
                  <th className="px-3 font-medium">Waktu mulai</th>
                </tr>
              </thead>
              <tbody>
                {filteredIncidents.map((incident) => (
                  <tr
                    key={incident.id}
                    className="h-[47px] border-b border-[#e5e7eb] last:border-0 hover:bg-[#fffaf5]"
                  >
                    <td className="px-3 text-[10px] font-semibold text-[#1f2937]">
                      <Link
                        href={`/pemerintah/${scope}/kejadian/${incident.id}`}
                        className="rounded-sm hover:text-[#c2410c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                      >
                        {incident.id}
                      </Link>
                    </td>
                    <td className="px-2 text-[10px] text-[#6b7280]">
                      {incident.type}
                    </td>
                    <td className="px-2">
                      <span className="block text-[10px] font-semibold text-[#1f2937]">
                        {incident.region}
                      </span>
                      <span className="block text-[9px] leading-3 text-[#6b7280]">
                        {incident.province}
                      </span>
                    </td>
                    <td className="px-2">
                      <StatusPill
                        status={incident.status}
                        tone={
                          incident.status === "Dalam penanganan"
                            ? "blue"
                            : "neutral"
                        }
                      />
                    </td>
                    <td className="px-2">
                      <PriorityPill priority={incident.priority} />
                    </td>
                    <td className="px-2 text-[10px] text-[#6b7280]">
                      {numberFormatter.format(incident.affected)} jiwa
                    </td>
                    <td className="px-3">
                      <span className="block text-[10px] font-semibold text-[#1f2937]">
                        {incident.startedAt.split(" · ")[0]}
                      </span>
                      <span className="block text-[9px] leading-3 text-[#6b7280]">
                        {incident.startedAt.split(" · ")[1] ?? ""}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex min-h-[250px] flex-col items-center justify-center px-4 text-center">
            <span className="flex size-9 items-center justify-center rounded-[9px] bg-[#ffedd5] text-[#9a3412]">
              <Search className="size-4" aria-hidden />
            </span>
            <p className="mt-2 text-[11px] font-semibold text-[#1f2937]">
              Tidak ada kejadian yang cocok
            </p>
            <p className="mt-1 text-[10px] text-[#6b7280]">
              Coba kata kunci lain atau sesuaikan filter pencarian.
            </p>
          </div>
        )}

        <div className="border-t border-[#e5e7eb] px-3 py-2 text-[9px] text-[#6b7280]">
          {filteredIncidents.length} kejadian ditampilkan
        </div>
      </section>
    </div>
  );
}

function FilterField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-[10px] font-semibold text-[#1f2937]">
        {label}
      </span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-9 w-full rounded-[7px] border border-[#d1d5db] bg-white px-2.5 text-[10px] text-[#1f2937] outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}
