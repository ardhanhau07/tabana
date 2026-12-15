"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PKD_INCIDENTS } from "@/app/lib/pkd";
import {
  FilterSelect,
  PkdCard,
  PriorityPill,
  StatusPill,
} from "@/app/components/pkd/ui";

export function PkdKejadianContent() {
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("Semua prioritas");

  const incidents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return PKD_INCIDENTS.filter((incident) => {
      const matchesSearch =
        !query ||
        incident.id.toLowerCase().includes(query) ||
        incident.name.toLowerCase().includes(query) ||
        incident.location.toLowerCase().includes(query);
      const matchesPriority =
        priority === "Semua prioritas" || incident.priority === priority;
      return matchesSearch && matchesPriority;
    });
  }, [search, priority]);

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
          Kejadian
        </h1>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <PkdCard className="p-4">
          <p className="text-[11px] text-[#6b7280]">Kejadian aktif</p>
          <p className="mt-0.5 text-[24px] font-bold leading-[32px] text-[#1f2937]">
            4
          </p>
        </PkdCard>
        <PkdCard className="p-4">
          <p className="text-[11px] text-[#6b7280]">Prioritas kritis</p>
          <p className="mt-0.5 text-[24px] font-bold leading-[32px] text-red-600">
            1
          </p>
        </PkdCard>
        <PkdCard className="p-4">
          <p className="text-[11px] text-[#6b7280]">Warga terdampak</p>
          <p className="mt-0.5 text-[24px] font-bold leading-[32px] text-[#1f2937]">
            278
          </p>
        </PkdCard>
        <PkdCard className="p-4">
          <p className="text-[11px] text-[#6b7280]">Laporan tertaut</p>
          <p className="mt-0.5 text-[24px] font-bold leading-[32px] text-[#1f2937]">
            5
          </p>
        </PkdCard>
      </div>

      <PkdCard>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_220px]">
          <label className="block">
            <span className="mb-1 block text-[12px] font-medium text-[#374151]">
              Cari kejadian
            </span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="ID, nama, atau lokasi kejadian"
                className="h-10 w-full rounded-[8px] border border-[#d1d5db] bg-white pl-9 pr-3 text-[13px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </span>
          </label>
          <FilterSelect
            label="Prioritas"
            value={priority}
            onChange={setPriority}
            options={[
              "Semua prioritas",
              "Kritis",
              "Tinggi",
              "Sedang",
              "Rendah",
            ]}
          />
        </div>
      </PkdCard>

      <PkdCard padding={false} className="overflow-hidden">
        <div className="px-4 pb-2 pt-4">
          <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
            Daftar kejadian
          </h2>
          <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
            {incidents.length} kejadian ditampilkan • Diperbarui 09.47 WIB
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="hidden w-full min-w-[760px] text-left lg:table">
            <thead>
              <tr className="bg-[#f9fafb] text-[11px] text-[#6b7280]">
                <th className="px-4 py-2 font-normal">Kejadian</th>
                <th className="px-4 py-2 font-normal">Lokasi</th>
                <th className="w-[110px] px-4 py-2 font-normal">Terdampak</th>
                <th className="w-[110px] px-4 py-2 font-normal">Prioritas</th>
                <th className="w-[120px] px-4 py-2 font-normal">Status</th>
                <th className="w-[110px] px-4 py-2 font-normal">Diperbarui</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {incidents.map((incident) => (
                <tr
                  key={incident.id}
                  className="text-[12px] transition hover:bg-[#f9fafb]"
                >
                  <td className="px-4 py-3">
                    <Link
                      href={`/kejadian/${incident.id}`}
                      className="block font-medium text-[#1f2937] hover:text-brand-700"
                    >
                      {incident.id} • {incident.name}
                    </Link>
                    <span className="block text-[11px] text-[#6b7280]">
                      {incident.linkedReports} laporan tertaut
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#6b7280]">
                    {incident.location}
                  </td>
                  <td className="px-4 py-3 text-[#6b7280]">
                    {incident.affected} jiwa
                  </td>
                  <td className="px-4 py-3">
                    <PriorityPill priority={incident.priority} />
                  </td>
                  <td className="px-4 py-3">
                    <StatusPill
                      status={incident.status}
                      tone={incident.status === "Aktif" ? "green" : "amber"}
                    />
                  </td>
                  <td className="px-4 py-3 text-[#6b7280]">
                    {incident.updated}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>

          <ul className="divide-y divide-[#e5e7eb] lg:hidden">
            {incidents.map((incident) => (
              <li key={incident.id}>
                <Link
                  href={`/kejadian/${incident.id}`}
                  className="block px-4 py-3 transition hover:bg-[#f9fafb]"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span className="min-w-0">
                      <span className="block text-[12px] font-medium text-[#1f2937]">
                        {incident.id} • {incident.name}
                      </span>
                      <span className="block text-[11px] text-[#6b7280]">
                        {incident.location} • {incident.affected} jiwa •{" "}
                        {incident.linkedReports} laporan
                      </span>
                    </span>
                    <PriorityPill priority={incident.priority} />
                  </span>
                  <span className="mt-1.5 flex items-center gap-2">
                    <StatusPill
                      status={incident.status}
                      tone={incident.status === "Aktif" ? "green" : "amber"}
                    />
                    <span className="text-[10px] text-[#9ca3af]">
                      Diperbarui {incident.updated}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
      </PkdCard>
    </div>
  );
}
