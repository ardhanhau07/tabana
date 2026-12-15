"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, FileText, Sparkles } from "lucide-react";
import {
  getIncident,
  getPkdReport,
  type Priority,
} from "@/app/lib/pkd";
import { OsmMap } from "@/app/components/pkd/osm-map";
import {
  OutlineButton,
  PkdCard,
  PriorityPill,
  PrimaryButton,
  StatusPill,
} from "@/app/components/pkd/ui";

const TIMELINE = [
  { time: "08.55", text: "LP-0241 diterima — Laporan awal 186 warga terdampak." },
  { time: "09.10", text: "LP-0243 diterima — Ketinggian air 80–120 cm." },
  {
    time: "09.20",
    text: "PKD memverifikasi dan menetapkan prioritas Tinggi.",
  },
  { time: "09.30", text: "TG-071 mulai dikerjakan — Tim Alfa menuju RW 05." },
];

const LINKED_REPORTS = [
  {
    id: "LP-0241",
    reporter: "Andi Pratama",
    time: "08.55 WIB",
    note: "Data awal 186 jiwa / 54 KK",
    status: "Terverifikasi",
  },
  {
    id: "LP-0243",
    reporter: "Siti Rahma",
    time: "09.10 WIB",
    note: "Pembaruan air dan akses, populasi sama",
    status: "Terverifikasi",
  },
  {
    id: "LP-0257",
    reporter: "Sandi Audi",
    time: "09.22 WIB",
    note: "Banjir masuk rumah warga",
    status: "Menunggu verifikasi",
  },
  {
    id: "LP-0342",
    reporter: "Miftahul",
    time: "09.47 WIB",
    note: "Pembaruan air dan akses, populasi sama",
    status: "Menunggu verifikasi",
  },
];

export function PkdKejadianDetailContent({ id }: { id: string }) {
  const incident = getIncident(id);
  const report = getPkdReport("LP-0241");
  const [priority, setPriority] = useState<Priority>(incident.priority);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <Link
        href="/kejadian"
        className="inline-flex w-fit items-center gap-1.5 text-[12px] text-[#6b7280] hover:text-[#1f2937]"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        Kejadian
      </Link>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            {incident.name}
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            {incident.id} • {incident.status} sejak 06.55 WIB • Pembaruan
            terakhir oleh PKD pukul {incident.updated}
          </p>
        </div>
        <PriorityPill priority={priority} />
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="flex min-w-0 flex-col gap-4">
          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Ringkasan kejadian
            </h2>
            <p className="mt-2 text-[13px] leading-[21px] text-[#6b7280]">
              {incident.summary}
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#e5e7eb] pt-3 sm:grid-cols-3">
              <div>
                <p className="text-[11px] text-[#6b7280]">Terdampak untuk</p>
                <p className="mt-0.5 text-[13px] font-semibold text-[#1f2937]">
                  {incident.affected} jiwa / {incident.households} KK
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#6b7280]">Ketinggian air</p>
                <p className="mt-0.5 text-[13px] font-semibold text-brand-600">
                  {incident.waterLevel}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#6b7280]">Laporan tertaut</p>
                <p className="mt-0.5 text-[13px] font-semibold text-[#1f2937]">
                  {incident.linkedReports} terverifikasi
                </p>
              </div>
            </div>
          </PkdCard>

          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Lokasi &amp; akses lapangan
            </h2>
            <OsmMap
              center={{ lat: incident.lat, lon: incident.lon }}
              zoom={12}
              markers={[
                {
                  lat: incident.lat,
                  lon: incident.lon,
                  label: `${incident.id} ${incident.name}`,
                  color: priority === "Kritis" ? "#dc2626" : "#f97316",
                  icon: "incident",
                  pulse: true,
                },
                {
                  lat: -6.9912,
                  lon: 107.6218,
                  label: "EV-001 Cangkuang Wetan",
                  color: "#16a34a",
                  icon: "evacuation",
                },
                {
                  lat: -6.9935,
                  lon: 107.6055,
                  label: "Pos bantuan Dayeuhkolot",
                  color: "#2563eb",
                  icon: "resource",
                },
              ]}
              className="mt-3 h-[240px] w-full rounded-[8px] border border-[#e5e7eb]"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[10px] text-[#6b7280]">
                <span className="size-1.5 rounded-full bg-brand-500" />
                Titik kejadian •{" "}
                {report.location}
              </span>
              <span className="text-[10px] text-[#9ca3af]">
                Peta OpenStreetMap • posisi ilustratif
              </span>
            </div>
          </PkdCard>

          <PkdCard padding={false} className="overflow-hidden">
            <div className="px-4 pb-2 pt-4">
              <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
                Laporan tertaut
              </h2>
              <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
                Pemilik data hanya {incident.id} • Jumlah warga tidak
                dijumlahkan antar laporan
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left">
                <thead>
                  <tr className="bg-[#f9fafb] text-[11px] text-[#6b7280]">
                    <th className="px-4 py-2 font-normal">Laporan</th>
                    <th className="w-[90px] px-4 py-2 font-normal">Waktu</th>
                    <th className="px-4 py-2 font-normal">Keterangan</th>
                    <th className="w-[150px] px-4 py-2 font-normal">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e5e7eb]">
                  {LINKED_REPORTS.map((row) => (
                    <tr key={row.id} className="text-[12px]">
                      <td className="px-4 py-2.5">
                        <span className="block font-medium text-[#1f2937]">
                          {row.id} • {row.reporter}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-[#6b7280]">
                        {row.time}
                      </td>
                      <td className="px-4 py-2.5 text-[#6b7280]">
                        {row.note}
                      </td>
                      <td className="px-4 py-2.5">
                        <StatusPill
                          status={row.status}
                          tone={
                            row.status === "Terverifikasi" ? "green" : "amber"
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </PkdCard>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Kondisi saat ini
            </h2>
            <div className="mt-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-600 px-2.5 py-1 text-[11px] font-medium text-white">
                <span className="size-1.5 rounded-full bg-white" />
                Akses utama terputus
              </span>
            </div>
            <p className="mt-2 text-[12px] leading-[19px] text-[#6b7280]">
              {incident.condition}
            </p>
          </PkdCard>

          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Kronologi kejadian
            </h2>
            <ol className="mt-2.5 flex flex-col gap-2.5">
              {TIMELINE.map((item) => (
                <li key={item.time} className="flex gap-3">
                  <span className="w-8 shrink-0 text-[11px] text-[#6b7280]">
                    {item.time}
                  </span>
                  <span className="text-[12px] leading-[18px] text-[#1f2937]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ol>
          </PkdCard>

          <section className="rounded-[12px] border border-brand-300 bg-white p-4">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-brand-600" aria-hidden />
              <h2 className="text-[14px] font-semibold text-[#1f2937]">
                Rekomendasi AI
              </h2>
              <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#9a3412]">
                AI
              </span>
            </div>
            <p className="mt-2 text-[13px] font-semibold leading-[20px] text-[#1f2937]">
              AI mengusulkan prioritas Kritis
            </p>
            <p className="mt-1.5 text-[12px] leading-[19px] text-[#6b7280]">
              42 dari 186 warga belum dievakuasi. Air 80–120 cm, naik 20 cm
              dalam 30 menit; akses utama terputus. Ancaman keselamatan
              memerlukan peninjauan segera oleh PKD.
            </p>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#6b7280]">
              <FileText className="size-3.5" aria-hidden />
              Bukti: LP-0241 &amp; LP-0243 • Terverifikasi 09.20 WIB
            </p>
            <div className="mt-3 flex gap-2">
              <PrimaryButton
                className="flex-1"
                onClick={() => {
                  setAccepted(true);
                  setPriority("Kritis");
                }}
              >
                <Check className="size-4" aria-hidden />
                Setujui
              </PrimaryButton>
              <OutlineButton className="flex-1">Ubah</OutlineButton>
            </div>
            {accepted ? (
              <p className="mt-2 text-[11px] font-medium text-green-700">
                Usulan diterima — prioritas diperbarui menjadi Kritis.
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </div>
  );
}
