"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { PKD_REPORTS, getPkdReport } from "@/app/lib/pkd";
import { OsmMap } from "@/app/components/pkd/osm-map";
import { FilterSelect, PkdCard, StatusPill } from "@/app/components/pkd/ui";

const TABS = [
  { key: "semua", label: "Semua laporan", count: 24 },
  { key: "verifikasi", label: "Perlu verifikasi", count: 3 },
  { key: "ditangani", label: "Sedang Ditangani", count: 10 },
  { key: "selesai", label: "Selesai", count: 2 },
  { key: "ditolak", label: "Ditolak", count: 3 },
];

export function PkdLaporanContent() {
  const [search, setSearch] = useState("");
  const [jenis, setJenis] = useState("Semua jenis");
  const [wilayah, setWilayah] = useState("Semua kecamatan");
  const [tab, setTab] = useState("semua");
  const [selectedId, setSelectedId] = useState("LP-0248");

  const selected = getPkdReport(selectedId);

  const reports = useMemo(() => {
    const query = search.trim().toLowerCase();

    return PKD_REPORTS.filter((report) => {
      const matchesSearch =
        !query ||
        report.id.toLowerCase().includes(query) ||
        report.location.toLowerCase().includes(query) ||
        report.reporter.toLowerCase().includes(query);
      const matchesJenis =
        jenis === "Semua jenis" || report.incidentName.includes(jenis);
      const matchesWilayah =
        wilayah === "Semua kecamatan" || report.location.includes(wilayah);
      const matchesTab =
        tab === "semua" ||
        (tab === "verifikasi" && report.duplicate) ||
        (tab === "ditangani" && report.status === "Terverifikasi") ||
        (tab === "selesai" && report.status === "Terverifikasi") ||
        (tab === "ditolak" && false);

      return matchesSearch && matchesJenis && matchesWilayah && matchesTab;
    });
  }, [search, jenis, wilayah, tab]);

  const selectedMarkers = [
    {
      lat: selected.lat,
      lon: selected.lon,
      label: `${selected.id} • ${selected.location}`,
      color: selected.duplicate ? "#dc2626" : "#f97316",
      icon: "incident" as const,
    },
    {
      lat: -6.9912,
      lon: 107.6218,
      label: "Pos bantuan Cangkuang Wetan",
      color: "#16a34a",
      icon: "evacuation" as const,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
        Laporan masuk
      </h1>

      <PkdCard>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <label className="block">
            <span className="mb-1 block text-[12px] font-medium text-[#374151]">
              Cari laporan
            </span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="ID, jenis, atau lokasi laporan"
                className="h-10 w-full rounded-[8px] border border-[#d1d5db] bg-white pl-9 pr-3 text-[13px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </span>
          </label>
          <FilterSelect
            label="Jenis bencana"
            value={jenis}
            onChange={setJenis}
            options={["Semua jenis", "Banjir", "Longsor", "Pohon tumbang"]}
          />
          <FilterSelect
            label="Wilayah"
            value={wilayah}
            onChange={setWilayah}
            options={[
              "Semua kecamatan",
              "Dayeuhkolot",
              "Baleendah",
              "Pangalengan",
              "Soreang",
            ]}
          />
          <FilterSelect
            label="Periode"
            value="30 Oktober 2026"
            options={["30 Oktober 2026"]}
          />
        </div>
      </PkdCard>

      <div className="flex gap-5 overflow-x-auto border-b border-[#e5e7eb]">
        {TABS.map((item) => {
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key)}
              className={`-mb-px flex shrink-0 items-center gap-1.5 border-b-2 pb-2.5 text-[12px] font-medium transition ${
                active
                  ? "border-brand-500 text-brand-600"
                  : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
              }`}
            >
              {item.label}
              <span
                className={`inline-flex min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                  active
                    ? "bg-brand-100 text-brand-700"
                    : "bg-[#f3f4f6] text-[#6b7280]"
                }`}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
        <PkdCard padding={false} className="overflow-hidden">
          <div className="px-4 pb-2 pt-4">
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Laporan hari ini
            </h2>
            <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
              Menampilkan {reports.length} dari 24 laporan • Waktu dalam WIB
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="hidden w-full min-w-[680px] text-left lg:table">
              <thead>
                <tr className="bg-[#f9fafb] text-[11px] text-[#6b7280]">
                  <th className="w-[64px] px-4 py-2 font-normal">Waktu</th>
                  <th className="px-4 py-2 font-normal">ID / Jenis</th>
                  <th className="px-4 py-2 font-normal">Lokasi</th>
                  <th className="w-[100px] px-4 py-2 font-normal">Terdampak</th>
                  <th className="w-[190px] px-4 py-2 font-normal">
                    Status &amp; indikasi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb]">
                {reports.map((report) => {
                  const active = report.id === selected.id;
                  return (
                    <tr
                      key={report.id}
                      onClick={() => setSelectedId(report.id)}
                      className={`cursor-pointer text-[12px] transition ${
                        active ? "bg-brand-50/60" : "hover:bg-[#f9fafb]"
                      }`}
                    >
                      <td className="px-4 py-2.5 text-[#6b7280]">
                        {report.waktu}
                      </td>
                      <td className="px-4 py-2.5">
                        <span className="block font-semibold text-[#1f2937]">
                          {report.id}
                        </span>
                        <span className="block text-[11px] text-[#6b7280]">
                          {report.incidentName.split(" ")[0]}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-[#1f2937]">
                        {report.location.split(",")[0]}
                      </td>
                      <td className="px-4 py-2.5 text-[#1f2937]">
                        {report.affected} jiwa
                      </td>
                      <td className="px-4 py-2.5">
                        <div className="flex flex-col items-start gap-1">
                          <StatusPill
                            status={report.status}
                            tone={
                              report.status === "Terverifikasi"
                                ? "green"
                                : "amber"
                            }
                          />
                          {report.duplicate ? (
                            <StatusPill
                              status="Terindikasi Duplikat"
                              tone="red"
                            />
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

          <ul className="divide-y divide-[#e5e7eb] lg:hidden">
            {reports.map((report) => {
              const active = report.id === selected.id;
              return (
                <li key={report.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(report.id)}
                    className={`flex w-full flex-col gap-1.5 px-4 py-3 text-left transition ${
                      active ? "bg-brand-50/60" : "hover:bg-[#f9fafb]"
                    }`}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span className="min-w-0">
                        <span className="block text-[12px] font-semibold text-[#1f2937]">
                          {report.id} • {report.incidentName.split(" ")[0]}
                        </span>
                        <span className="block text-[11px] text-[#6b7280]">
                          {report.waktu} • {report.location.split(",")[0]}
                        </span>
                      </span>
                      <span className="shrink-0 text-right text-[11px] text-[#1f2937]">
                        {report.affected} jiwa
                      </span>
                    </span>
                    <span className="flex flex-wrap items-center gap-1.5">
                      <StatusPill
                        status={report.status}
                        tone={
                          report.status === "Terverifikasi" ? "green" : "amber"
                        }
                      />
                      {report.duplicate ? (
                        <StatusPill status="Terindikasi Duplikat" tone="red" />
                      ) : null}
                    </span>
                  </button>
                  <div className="px-4 pb-3">
                    <Link
                      href={`/laporan/${report.id}`}
                      className="text-[11px] font-semibold text-brand-700 hover:text-brand-800"
                    >
                      Detail laporan
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          {reports.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-[13px] font-semibold text-[#1f2937]">
                Tidak ada laporan pada filter ini
              </p>
              <p className="mt-1 text-[12px] text-[#6b7280]">
                Coba ubah tab atau kata kunci pencarian.
              </p>
            </div>
          ) : null}
          </div>
        </PkdCard>

        <div className="flex min-w-0 flex-col gap-3">
          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Sebaran laporan
            </h2>
            <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
              Kabupaten Bandung • Peta OpenStreetMap
            </p>
            <OsmMap
              center={{ lat: selected.lat, lon: selected.lon }}
              zoom={12}
              markers={selectedMarkers}
              className="mt-2 h-[150px] w-full rounded-[8px] border border-[#e5e7eb]"
            />
            <div className="mt-2 flex flex-wrap items-center gap-3 text-[10px] text-[#6b7280]">
              <span className="inline-flex items-center gap-1">
                <span className="size-2 rounded-full bg-green-600" />
                Pos bantuan
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="size-2 rounded-full bg-red-600" />
                Titik laporan
              </span>
            </div>
          </PkdCard>

          <PkdCard>
            <h2 className="text-[13px] font-semibold text-[#1f2937]">
              {selected.id} - {selected.location.split(",")[0]}
            </h2>
            <div className="mt-1.5">
              {selected.duplicate ? (
                <StatusPill status="Terindikasi Duplikat" tone="red" />
              ) : (
                <StatusPill status={selected.status} tone="green" />
              )}
            </div>
            <p className="mt-2 text-[12px] leading-[19px] text-[#6b7280]">
              {selected.duplicate
                ? "Indikasi AI terhadap LP-0243 dan LP-0241. Belum ditautkan; kemungkinan bukti sekejadian."
                : selected.condition}
            </p>
            <Link
              href={`/laporan/${selected.id}`}
              className="mt-3 inline-flex h-9 items-center justify-center rounded-[8px] border border-[#d1d5db] bg-white px-3 text-[12px] font-semibold text-[#1f2937] transition hover:bg-[#f9fafb]"
            >
              Detail laporan
            </Link>
          </PkdCard>
        </div>
      </div>
    </div>
  );
}
