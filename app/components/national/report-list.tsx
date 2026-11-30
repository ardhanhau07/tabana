"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ChevronDown, FileSearch, Search } from "lucide-react";
import {
  JENIS_OPTIONS,
  REPORT_DATE,
  REPORTS,
  STATUS_OPTIONS,
  WILAYAH_OPTIONS,
  formatTerdampak,
} from "@/app/lib/reports";
import { StatusPill } from "./status-pill";

interface ReportListProps {
  initialSearch?: string;
  forceEmpty?: boolean;
}

const selectClass =
  "h-11 w-full appearance-none rounded-[8px] border border-[#d1d5db] bg-white px-3 pr-9 text-[13px] text-[#1f2937] outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export function ReportList({
  initialSearch = "",
  forceEmpty = false,
}: ReportListProps) {
  const router = useRouter();
  const [search, setSearch] = useState(initialSearch);
  const [wilayah, setWilayah] = useState(WILAYAH_OPTIONS[0]);
  const [jenis, setJenis] = useState(JENIS_OPTIONS[0]);
  const [status, setStatus] = useState<string>(STATUS_OPTIONS[0]);

  const reports = useMemo(() => {
    if (forceEmpty) return [];

    const query = search.trim().toLowerCase();

    return REPORTS.filter((report) => {
      const matchesSearch =
        !query ||
        report.id.toLowerCase().includes(query) ||
        report.incidentName.toLowerCase().includes(query) ||
        report.wilayah.toLowerCase().includes(query);
      const matchesWilayah =
        wilayah === "Seluruh wilayah" || report.wilayah === wilayah;
      const matchesJenis =
        jenis === "Semua jenis kejadian" || report.jenis === jenis;
      const matchesStatus = status === "Semua status" || report.status === status;

      return matchesSearch && matchesWilayah && matchesJenis && matchesStatus;
    });
  }, [search, wilayah, jenis, status, forceEmpty]);

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
          Laporan
        </h1>
        <p className="text-[13px] leading-[20px] text-[#6b7280]">
          Laporan dari seluruh wilayah
        </p>
      </div>

      <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Cari ID laporan, kejadian, atau wilayah"
            aria-label="Cari laporan"
            className="h-11 w-full rounded-[8px] border border-[#d1d5db] bg-white pl-9 pr-3 text-[13px] text-[#1f2937] outline-none transition placeholder:text-[#6b7280] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
          />
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <FilterSelect
            label="Wilayah"
            value={wilayah}
            options={WILAYAH_OPTIONS}
            onChange={setWilayah}
          />
          <FilterSelect
            label="Jenis kejadian"
            value={jenis}
            options={JENIS_OPTIONS}
            onChange={setJenis}
          />
          <FilterSelect
            label="Status verifikasi"
            value={status}
            options={STATUS_OPTIONS}
            onChange={setStatus}
          />
          <div>
            <span className="mb-1.5 block text-[12px] font-medium text-[#6b7280]">
              Rentang waktu
            </span>
            <div className="relative">
              <select
                className={selectClass}
                defaultValue="29-30 Okt 2026"
                aria-label="Rentang waktu"
              >
                <option value="29-30 Okt 2026">29–30 Okt 2026</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]" />
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
        <div className="flex flex-col gap-1 px-5 pb-3 pt-4">
          <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
            Daftar laporan
          </h2>
          <p className="text-[12px] leading-none text-[#6b7280]">
            {reports.length === 0
              ? "0 laporan ditemukan"
              : `${reports.length} laporan • ${REPORT_DATE}`}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-left">
            <thead>
              <tr className="bg-[#f9fafb] text-[12px] text-[#6b7280]">
                <th className="px-5 py-2.5 font-normal">ID laporan</th>
                <th className="px-5 py-2.5 font-normal">Kejadian</th>
                <th className="px-5 py-2.5 font-normal">Wilayah</th>
                <th className="px-5 py-2.5 font-normal">Jumlah terdampak</th>
                <th className="px-5 py-2.5 font-normal">Status verifikasi</th>
                <th className="px-5 py-2.5 font-normal">Waktu masuk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {reports.map((report) => (
                <tr
                  key={report.id}
                  onClick={() =>
                    router.push(`/nasional/laporan/${report.id}`)
                  }
                  className="cursor-pointer text-[13px] text-[#6b7280] transition hover:bg-[#f9fafb]"
                >
                  <td className="px-5 py-3.5">
                    <Link
                      href={`/nasional/laporan/${report.id}`}
                      className="font-semibold text-[#1f2937] hover:text-brand-700"
                      onClick={(event) => event.stopPropagation()}
                    >
                      {report.id}
                    </Link>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="block font-medium text-[#1f2937]">
                      {report.incidentName}
                    </span>
                    <span className="block text-[11px] text-[#6b7280]">
                      {report.incidentId}
                    </span>
                  </td>
                  <td className="px-5 py-3.5">{report.wilayah}</td>
                  <td className="px-5 py-3.5">{formatTerdampak(report)}</td>
                  <td className="px-5 py-3.5">
                    <StatusPill status={report.status} />
                  </td>
                  <td className="px-5 py-3.5">{report.waktuMasuk}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {reports.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
              <span className="flex size-10 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f9fafb]">
                <FileSearch className="size-4 text-[#6b7280]" aria-hidden />
              </span>
              <p className="mt-3 text-[14px] font-semibold text-[#1f2937]">
                Tidak ada laporan sesuai filter
              </p>
              <p className="mt-1 text-[12px] text-[#6b7280]">
                Coba sesuaikan filter atau kata kunci pencarian.
              </p>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 border-t border-[#e5e7eb] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] leading-[20px] text-[#6b7280]">
            {reports.length === 0
              ? "Menampilkan 0 laporan"
              : `Menampilkan 1–${reports.length} dari ${reports.length} laporan`}
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              className="inline-flex h-10 cursor-not-allowed items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] opacity-60"
            >
              Sebelumnya
            </button>
            <span className="inline-flex h-8 min-w-[44px] items-center justify-center rounded-[6px] border border-[#e5e7eb] bg-white px-2 text-[12px] font-medium text-[#1f2937]">
              {reports.length === 0 ? "0/0" : "1/1"}
            </span>
            <button
              type="button"
              disabled
              className="inline-flex h-10 cursor-not-allowed items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] opacity-60"
            >
              Berikutnya
            </button>
          </div>
        </div>

        <p className="px-5 pb-4 text-[12px] leading-[20px] text-[#6b7280]">
          Jumlah terdampak berasal dari masing-masing laporan dan tidak
          dijumlahkan antar laporan sekejadian.
        </p>
      </section>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <span className="mb-1.5 block text-[12px] font-medium text-[#6b7280]">
        {label}
      </span>
      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-label={label}
          className={selectClass}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]" />
      </div>
    </div>
  );
}
