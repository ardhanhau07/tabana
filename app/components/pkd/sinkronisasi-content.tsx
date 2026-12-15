"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, Loader2, RefreshCcw, Send } from "lucide-react";
import { PkdCard, StatusPill } from "@/app/components/pkd/ui";

const QUEUE = [
  {
    id: "LP-0248",
    kind: "Laporan masuk",
    time: "09.42 WIB",
    note: "Menunggu verifikasi",
  },
  {
    id: "KJ-018",
    kind: "Pembaruan kejadian",
    time: "09.40 WIB",
    note: "Kondisi & prioritas",
  },
  {
    id: "TG-071",
    kind: "Catatan tugas",
    time: "09.40 WIB",
    note: "Bukti lapangan Tim Alfa",
  },
  {
    id: "ESK-026",
    kind: "Draf eskalasi",
    time: "09.44 WIB",
    note: "Belum dikirim",
  },
];

export function PkdSinkronisasiContent() {
  const [syncing, setSyncing] = useState(false);
  const [lastSync, setLastSync] = useState("09.30 WIB");
  const [successVisible, setSuccessVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  function handleSync() {
    if (syncing) return;

    setSyncing(true);
    setSuccessVisible(false);

    timerRef.current = window.setTimeout(() => {
      setSyncing(false);
      setLastSync("09.45 WIB");
      setSuccessVisible(true);
    }, 1200);
  }

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            Sinkronisasi
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Status pertukaran data PKD Kabupaten Bandung dengan Pusat Komando
            Nasional.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSync}
          disabled={syncing}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-[8px] bg-brand-500 px-4 text-[13px] font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
        >
          {syncing ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <Send className="size-4" aria-hidden />
          )}
          {syncing ? "Menyinkronkan..." : "Sinkronkan sekarang"}
        </button>
      </div>

      {successVisible ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[12px] bg-green-50 px-4 py-3"
        >
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-green-700" />
          <div>
            <p className="text-[12px] font-semibold text-green-800">
              Sinkronisasi selesai
            </p>
            <p className="mt-0.5 text-[11px] leading-[18px] text-green-700">
              Seluruh data PKD terkirim ke pusat pada pukul {lastSync}. Tidak
              ada data tertunda.
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <PkdCard>
          <p className="text-[12px] text-[#6b7280]">Status sinkronisasi</p>
          <p className="mt-0.5 text-[24px] font-semibold leading-[32px] text-green-600">
            Tersinkron
          </p>
          <p className="mt-1 text-[11px] text-[#6b7280]">
            Pembaruan terakhir {lastSync}
          </p>
        </PkdCard>
        <PkdCard>
          <p className="text-[12px] text-[#6b7280]">Data tertunda</p>
          <p className="mt-0.5 text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            0 data
          </p>
          <p className="mt-1 text-[11px] text-[#6b7280]">
            4 data terakhir terkirim
          </p>
        </PkdCard>
        <PkdCard>
          <p className="text-[12px] text-[#6b7280]">Koneksi pusat</p>
          <p className="mt-0.5 text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            Stabil
          </p>
          <p className="mt-1 text-[11px] text-[#6b7280]">
            Terhubung ke Pusat Komando Nasional
          </p>
        </PkdCard>
      </div>

      <PkdCard padding={false} className="overflow-hidden">
        <div className="px-4 pb-2 pt-4">
          <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
            Antrean data lokal
          </h2>
          <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
            Data yang dibuat atau diperbarui PKD sebelum sinkronisasi terakhir.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="hidden w-full min-w-[560px] text-left lg:table">
            <thead>
              <tr className="bg-[#f9fafb] text-[11px] text-[#6b7280]">
                <th className="px-4 py-2 font-normal">ID data</th>
                <th className="px-4 py-2 font-normal">Jenis data</th>
                <th className="w-[110px] px-4 py-2 font-normal">Waktu</th>
                <th className="px-4 py-2 font-normal">Keterangan</th>
                <th className="w-[130px] px-4 py-2 font-normal">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {QUEUE.map((row) => (
                <tr key={row.id} className="text-[12px]">
                  <td className="px-4 py-2.5 font-medium text-[#1f2937]">
                    {row.id}
                  </td>
                  <td className="px-4 py-2.5 text-[#6b7280]">{row.kind}</td>
                  <td className="px-4 py-2.5 text-[#6b7280]">{row.time}</td>
                  <td className="px-4 py-2.5 text-[#6b7280]">{row.note}</td>
                  <td className="px-4 py-2.5">
                    <StatusPill status="Tersinkron" tone="green" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <ul className="divide-y divide-[#e5e7eb] lg:hidden">
            {QUEUE.map((row) => (
              <li key={row.id} className="px-4 py-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[12px] font-medium text-[#1f2937]">
                      {row.id} • {row.kind}
                    </p>
                    <p className="text-[11px] text-[#6b7280]">
                      {row.time} • {row.note}
                    </p>
                  </div>
                  <StatusPill status="Tersinkron" tone="green" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </PkdCard>

      <PkdCard>
        <div className="flex items-start gap-2">
          <RefreshCcw className="mt-0.5 size-4 shrink-0 text-brand-600" />
          <p className="text-[12px] leading-[19px] text-[#6b7280]">
            <span className="font-semibold text-[#1f2937]">
              Sinkronisasi tidak mengubah keputusan operasi.
            </span>{" "}
            Verifikasi laporan, penetapan prioritas, dan konfirmasi penugasan
            tetap dilakukan PKD di perangkat ini.
          </p>
        </div>
      </PkdCard>
    </div>
  );
}
