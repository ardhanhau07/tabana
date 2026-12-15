"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Info, Search, Send } from "lucide-react";
import { PKD_TASKS, getTask, type TaskStatus } from "@/app/lib/pkd";
import {
  FilterSelect,
  PkdCard,
  StatusPill,
} from "@/app/components/pkd/ui";

const TASK_TONE: Record<TaskStatus, "orange" | "blue" | "neutral" | "green" | "amber"> = {
  Dikerjakan: "orange",
  Diterima: "blue",
  Ditugaskan: "neutral",
  Selesai: "green",
  "Belum ditugaskan": "amber",
};

const NOTES = [
  {
    time: "09.20",
    text: "Ditugaskan oleh Rina Anggraini",
  },
  {
    time: "09.25",
    text: "Diterima Agus Permana",
  },
  {
    time: "09.30",
    text: "Mulai evakuasi di RW 05",
  },
  {
    time: "09.40",
    text: "Foto dan hasil sementara diterima",
  },
];

export function PkdPantauContent() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Semua status");
  const [incident, setIncident] = useState("Semua kejadian");
  const [selectedId, setSelectedId] = useState("TG-071");

  const selected = getTask(selectedId);

  const tasks = useMemo(() => {
    const query = search.trim().toLowerCase();

    return PKD_TASKS.filter((task) => {
      const matchesSearch =
        !query ||
        task.id.toLowerCase().includes(query) ||
        task.title.toLowerCase().includes(query) ||
        task.lead.toLowerCase().includes(query);
      const matchesStatus =
        status === "Semua status" || task.status === status;
      const matchesIncident =
        incident === "Semua kejadian" ||
        task.incidentId === incident.split(" ")[0];

      return matchesSearch && matchesStatus && matchesIncident;
    });
  }, [search, status, incident]);

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            Pantau tugas
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            5 dari 8 tugas ditampilkan • 4 berjalan, 1 selesai.
          </p>
        </div>
        <Link
          href="/penugasan"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[8px] bg-brand-500 px-4 text-[13px] font-semibold text-white transition hover:bg-brand-600"
        >
          <Send className="size-4" aria-hidden />
          Buat penugasan
        </Link>
      </div>

      <PkdCard>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="block">
            <span className="mb-1 block text-[12px] font-medium text-[#374151]">
              Cari tugas
            </span>
            <span className="relative block">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca3af]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="ID atau nama personel"
                className="h-10 w-full rounded-[8px] border border-[#d1d5db] bg-white pl-9 pr-3 text-[13px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </span>
          </label>
          <FilterSelect
            label="Status tugas"
            value={status}
            onChange={setStatus}
            options={[
              "Semua status",
              "Dikerjakan",
              "Diterima",
              "Ditugaskan",
              "Selesai",
            ]}
          />
          <FilterSelect
            label="Kejadian"
            value={incident}
            onChange={setIncident}
            options={[
              "Semua kejadian",
              "KJ-018 - Banjir Dayeuhkolot",
              "KJ-017 - Longsor Pangalengan",
              "KJ-019 - Banjir Baleendah",
              "KJ-020 - Pohon tumbang Soreang",
            ]}
          />
        </div>
      </PkdCard>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <PkdCard padding={false} className="overflow-hidden">
          <div className="px-4 pb-2 pt-4">
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Tugas operasional
            </h2>
            <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
              Pilih tugas untuk membaca catatan dari bukti hasil.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="hidden w-full min-w-[560px] text-left lg:table">
              <thead>
                <tr className="bg-[#f9fafb] text-[11px] text-[#6b7280]">
                  <th className="px-4 py-2 font-normal">Tugas / Lokasi</th>
                  <th className="w-[120px] px-4 py-2 font-normal">Status</th>
                  <th className="px-4 py-2 font-normal">Hasil sementara</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb]">
                {tasks.map((task) => {
                  const active = task.id === selected.id;
                  return (
                    <tr
                      key={task.id}
                      onClick={() => setSelectedId(task.id)}
                      className={`cursor-pointer text-[12px] transition ${
                        active ? "bg-brand-50/60" : "hover:bg-[#f9fafb]"
                      }`}
                    >
                      <td className="px-4 py-2.5">
                        <span className="block font-medium text-[#1f2937]">
                          {task.id} • {task.title}
                        </span>
                        <span className="block text-[11px] text-[#6b7280]">
                          {task.incidentId} • {task.location}
                        </span>
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusPill
                          status={task.status}
                          tone={TASK_TONE[task.status]}
                        />
                      </td>
                      <td className="px-4 py-2.5 text-[#6b7280]">
                        {task.outcome}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <ul className="divide-y divide-[#e5e7eb] lg:hidden">
              {tasks.map((task) => {
                const active = task.id === selected.id;
                return (
                  <li key={task.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(task.id)}
                      className={`flex w-full flex-col gap-1.5 px-4 py-3 text-left transition ${
                        active ? "bg-brand-50/60" : "hover:bg-[#f9fafb]"
                      }`}
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span className="min-w-0">
                          <span className="block text-[12px] font-medium text-[#1f2937]">
                            {task.id} • {task.title}
                          </span>
                          <span className="block text-[11px] text-[#6b7280]">
                            {task.incidentId} • {task.location}
                          </span>
                        </span>
                        <StatusPill
                          status={task.status}
                          tone={TASK_TONE[task.status]}
                        />
                      </span>
                      <span className="text-[11px] leading-[18px] text-[#6b7280]">
                        {task.outcome}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {tasks.length === 0 ? (
              <div className="px-6 py-12 text-center">
                <p className="text-[13px] font-semibold text-[#1f2937]">
                  Tidak ada tugas pada filter ini
                </p>
                <p className="mt-1 text-[12px] text-[#6b7280]">
                  Coba ubah status atau kata kunci pencarian.
                </p>
              </div>
            ) : null}
          </div>
        </PkdCard>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex items-start gap-2 rounded-[8px] bg-green-50 px-3 py-2.5">
            <Info className="mt-0.5 size-4 shrink-0 text-green-700" aria-hidden />
            <div>
              <p className="text-[11px] font-semibold text-green-800">
                Pembaruan kondisi memerlukan PKD
              </p>
              <p className="mt-0.5 text-[10px] leading-[16px] text-green-700">
                Hasil tugas tidak otomatis mengubah status KJ-018. Tinjau
                catatan dari foto lalu gunakan &quot;Perbarui kondisi
                kejadian&quot;.
              </p>
            </div>
          </div>

          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              {selected.id} • {selected.title} RW 05
            </h2>
            <p className="mt-0.5 text-[11px] text-[#6b7280]">
              {selected.incidentId} • {selected.lead} / {selected.team} •{" "}
              {selected.window}
            </p>
            <div className="mt-1.5">
              <StatusPill
                status={selected.status}
                tone={TASK_TONE[selected.status]}
              />
            </div>

            <div className="relative mt-3 h-[150px] overflow-hidden rounded-[8px] bg-[#f3f4f6]">
              <Image
                src="/assets/nasional/laporan-banjir.jpg"
                alt={`Bukti lapangan ${selected.id}`}
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <p className="mt-1.5 text-[10px] text-[#9ca3af]">
              Bukti: {selected.team} • 09.40 WIB • Ilustrasi fiktif
            </p>

            <h3 className="mt-3 text-[12px] font-semibold text-[#1f2937]">
              Catatan lapangan
            </h3>
            <p className="mt-1 text-[11px] leading-[18px] text-[#6b7280]">
              {selected.description}
            </p>

            <ol className="mt-2 flex flex-col gap-1.5 border-t border-[#e5e7eb] pt-2">
              {NOTES.map((note) => (
                <li key={note.time} className="flex gap-3">
                  <span className="w-9 shrink-0 text-[10px] text-[#6b7280]">
                    {note.time}
                  </span>
                  <span className="text-[11px] text-[#1f2937]">{note.text}</span>
                </li>
              ))}
            </ol>

            <Link
              href={`/kejadian/${selected.incidentId}`}
              className="mt-3 inline-flex h-9 w-full items-center justify-center rounded-[8px] border border-brand-300 bg-brand-50 px-3 text-[12px] font-semibold text-brand-700 transition hover:bg-brand-100"
            >
              Perbarui kondisi kejadian
            </Link>
          </PkdCard>
        </div>
      </div>
    </div>
  );
}
