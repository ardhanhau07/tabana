"use client";

import type { ComponentType } from "react";
import { Radio, Siren, Smartphone, Tv } from "lucide-react";

interface LogEntry {
  id: string;
  message: string;
  meta: string;
  channel: string;
  icon: ComponentType<{ className?: string }>;
  time: string;
  status: "Terkirim" | "Menunggu" | "Gagal";
  note: string;
}

const LOG_ENTRIES: LogEntry[] = [
  {
    id: "1",
    message:
      "Warga RW 05 Dayeuhkolot diminta menuju titik evakuasi melalui jalur utara. Hindari akses utama yang tergenang.",
    meta: "PD-084 · Kab. Bandung · KJ-018",
    channel: "Aplikasi",
    icon: Smartphone,
    time: "09.42 WIB",
    status: "Terkirim",
    note: "Diterima layanan aplikasi",
  },
  {
    id: "2",
    message:
      "Warga RW 05 Dayeuhkolot diminta menuju titik evakuasi melalui jalur utara. Hindari akses utama yang tergenang.",
    meta: "PD-084 · Kab. Bandung · KJ-018",
    channel: "TV",
    icon: Tv,
    time: "09.43 WIB",
    status: "Terkirim",
    note: "Konfirmasi mitra siaran",
  },
  {
    id: "3",
    message:
      "Warga RW 05 Dayeuhkolot diminta menuju titik evakuasi melalui jalur utara. Hindari akses utama yang tergenang.",
    meta: "PD-084 · Kab. Bandung · KJ-018",
    channel: "Radio",
    icon: Radio,
    time: "09.44 WIB",
    status: "Menunggu",
    note: "Antrean mitra radio",
  },
  {
    id: "4",
    message:
      "Peringatan banjir RW 05. Segera menuju zona evakuasi dan ikuti arahan petugas di lapangan.",
    meta: "PD-084 · Kab. Bandung · KJ-018",
    channel: "Siren",
    icon: Siren,
    time: "09.44 WIB",
    status: "Gagal",
    note: "Perangkat tidak merespons",
  },
  {
    id: "5",
    message:
      "Waspada luapan sungai Batang Kapas. Jauhi bantaran sungai dan siapkan dokumen penting.",
    meta: "PD-083 · Pesisir Selatan · KJ-041",
    channel: "Aplikasi",
    icon: Smartphone,
    time: "09.25 WIB",
    status: "Terkirim",
    note: "Diterima layanan aplikasi",
  },
];

export function PeringatanDiniContent() {
  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Log peringatan dini
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Jejak pengiriman pesan ke seluruh kanal · Hanya baca, bukan
            pengiriman pesan baru.
          </p>
        </div>

        <span className="inline-flex h-[28px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
          <span className="size-[5px] rounded-full bg-[#6b7280]" />
          30 Oktober 2026
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-white p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Catatan pengiriman
          </p>
          <p className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            5
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            2 pesan · 4 jenis kanal
          </p>
        </div>

        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-white p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">Terkirim</p>
          <p className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            3
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Terkonfirmasi kanal tujuan
          </p>
        </div>

        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-white p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">Menunggu</p>
          <p className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            1
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Dalam antrean mitra radio
          </p>
        </div>

        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-white p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">Gagal</p>
          <p className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            1
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Siren tidak merespons
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
        <div className="flex items-center justify-between gap-4 p-4">
          <div className="flex flex-col gap-1">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Riwayat pengiriman per kanal
            </h2>
            <p className="text-[12px] leading-none text-[#6b7280]">
              Semua 5 catatan ditampilkan · Waktu dalam WIB
            </p>
          </div>

          <span className="inline-flex h-[28px] shrink-0 items-center gap-1.5 rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
            <span className="size-[5px] rounded-full bg-[#6b7280]" />
            Semua kanal
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[880px]">
            <div className="flex h-[36px] items-center gap-4 bg-[#f9fafb] px-4 text-[12px] text-[#6b7280]">
              <p className="w-[548px] shrink-0">Pesan / Wilayah</p>
              <p className="w-[115px] shrink-0">Kanal</p>
              <p className="w-[120px] shrink-0">Waktu kirim</p>
              <p className="min-w-0 flex-1">Status kirim</p>
            </div>

            {LOG_ENTRIES.map((entry) => {
              const Icon = entry.icon;
              return (
                <div
                  key={entry.id}
                  className="flex min-h-[76px] items-center gap-4 border-t border-[#e5e7eb] px-4 py-2"
                >
                  <div className="flex w-[548px] shrink-0 flex-col gap-1">
                    <p className="text-[13px] leading-[20px] text-[#1f2937]">
                      {entry.message}
                    </p>
                    <p className="text-[11px] leading-none text-[#6b7280]">
                      {entry.meta}
                    </p>
                  </div>

                  <div className="flex w-[115px] shrink-0 items-center gap-2">
                    <Icon className="size-[18px] text-[#1f2937]" />
                    <span className="text-[13px] text-[#1f2937]">
                      {entry.channel}
                    </span>
                  </div>

                  <p className="w-[120px] shrink-0 text-[13px] text-[#1f2937]">
                    {entry.time}
                  </p>

                  <div className="flex min-w-0 flex-1 flex-col items-start gap-[5px]">
                    <StatusPill status={entry.status} />
                    <p className="text-[11px] leading-none text-[#6b7280]">
                      {entry.note}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <p className="text-[13px] leading-[20px] text-[#6b7280]">
        PD-084: aplikasi dan TV terkirim; radio menunggu; siren gagal. Catatan
        ini tidak mengubah status bahaya atau memicu siaran baru.
      </p>
    </div>
  );
}

function StatusPill({ status }: { status: "Terkirim" | "Menunggu" | "Gagal" }) {
  if (status === "Terkirim") {
    return (
      <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f0fdf4] px-2.5 text-[12px] font-medium text-[#16a34a]">
        <span className="size-[5px] rounded-full bg-[#16a34a]" />
        Terkirim
      </span>
    );
  }
  if (status === "Menunggu") {
    return (
      <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#ffedd5] px-2.5 text-[12px] font-medium text-[#9a3412]">
        <span className="size-[5px] rounded-full bg-[#9a3412]" />
        Menunggu
      </span>
    );
  }
  return (
    <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#fef2f2] px-2.5 text-[12px] font-medium text-[#dc2626]">
      <span className="size-[5px] rounded-full bg-[#dc2626]" />
      Gagal
    </span>
  );
}
