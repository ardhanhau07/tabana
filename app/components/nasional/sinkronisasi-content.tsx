"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, Loader2, Send, WifiOff, X } from "lucide-react";
import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { useCurrentDate } from "@/app/hooks/use-current-date";

interface Pkd {
  name: string;
  pending: number;
}

const PKDS: Pkd[] = [
  { name: "PKD Kabupaten Bandung", pending: 3 },
  { name: "PKD Pesisir Selatan", pending: 2 },
  { name: "PKD Kabupaten Demak", pending: 1 },
  { name: "PKD Aceh Utara", pending: 4 },
  { name: "PKD Kabupaten Bandung Barat", pending: 1 },
  { name: "PKD Kota Bandung", pending: 1 },
];

export function SinkronisasiScreen({
  initialOnline,
}: {
  initialOnline: boolean;
}) {
  const online = initialOnline;
  const currentDate = useCurrentDate();
  const [lastSync, setLastSync] = useState("09.30 WIB");
  const [syncing, setSyncing] = useState(false);
  const [bannerVisible, setBannerVisible] = useState(true);
  const [successVisible, setSuccessVisible] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const pendingTotal = online
    ? 0
    : PKDS.reduce((total, pkd) => total + pkd.pending, 0);

  function handleSync() {
    if (syncing) return;

    setSyncing(true);
    setSuccessVisible(false);

    timerRef.current = window.setTimeout(() => {
      setSyncing(false);

      if (online) {
        setLastSync("09.31 WIB");
        setSuccessVisible(true);
        return;
      }

      setBannerVisible(true);
      setAttempted(true);
    }, 1200);
  }

  return (
    <NasionalShell
      active="Sinkronisasi"
      syncStatus={online ? "online" : "offline"}
    >
      <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
              Sinkronisasi
            </h1>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Status pertukaran data dengan Pusat Komando Daerah
            </p>
          </div>

          <button
            type="button"
            onClick={handleSync}
            disabled={syncing}
            className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-[8px] bg-brand-500 px-4 text-[13px] font-semibold text-[#1f2937] transition hover:bg-brand-600 active:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70 sm:mt-1"
          >
            {syncing ? (
              <Loader2 className="size-4 animate-spin" aria-hidden />
            ) : (
              <Send className="size-4" aria-hidden />
            )}
            {syncing ? "Menyinkronkan..." : "Sinkronkan sekarang"}
          </button>
        </div>

        {!online && bannerVisible ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-[12px] bg-[#fffbeb] px-4 py-3"
          >
            <WifiOff className="mt-0.5 size-4 shrink-0 text-[#ea580c]" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold leading-[20px] text-[#92400e]">
                {attempted
                  ? `Masih offline, ${pendingTotal} data menunggu sinkronisasi`
                  : `Offline, ${pendingTotal} data menunggu sinkronisasi`}
              </p>
              <p className="text-[12px] leading-[20px] text-[#b45309]">
                {attempted
                  ? "Percobaan sinkronisasi gagal. Data tertunda akan dikirim saat koneksi tersedia."
                  : `Sinkronisasi terakhir ${lastSync}. Data tertunda akan dikirim saat koneksi tersedia.`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBannerVisible(false)}
              aria-label="Tutup notifikasi"
              className="rounded p-0.5 text-[#b45309] hover:bg-[#fef3c7] hover:text-[#92400e]"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : null}

        {online && successVisible ? (
          <div
            role="status"
            className="flex items-start gap-3 rounded-[12px] bg-[#f0fdf4] px-4 py-3"
          >
            <CircleCheck className="mt-0.5 size-4 shrink-0 text-[#16a34a]" />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-semibold leading-[20px] text-[#166534]">
                Sinkronisasi selesai
              </p>
              <p className="text-[12px] leading-[20px] text-[#15803d]">
                0 data tertunda. Seluruh PKD tersinkron pada pukul {lastSync}.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSuccessVisible(false)}
              aria-label="Tutup notifikasi"
              className="rounded p-0.5 text-[#16a34a] hover:bg-green-100 hover:text-[#166534]"
            >
              <X className="size-4" />
            </button>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            label="Status sinkronisasi"
            value={online ? `Tersinkron ${lastSync}` : "Offline"}
            valueClassName={online ? "text-[#16a34a]" : "text-[#1f2937]"}
            footnote={online ? currentDate : `Terakhir tersinkron ${lastSync}`}
          />
          <StatCard
            label="PKD terhubung"
            value={online ? "6 PKD" : "0 / 6 PKD"}
            footnote={
              online
                ? "Seluruh PKD dalam daftar terhubung."
                : "Menunggu koneksi tersedia"
            }
          />
          <StatCard
            label="Data tertunda"
            value={online ? "0 data" : `${pendingTotal} data`}
            valueClassName={online ? "text-[#1f2937]" : "text-[#ea580c]"}
            footnote={
              online
                ? "Seluruh data telah tersinkron."
                : "Belum terkirim dari 6 PKD"
            }
          />
        </div>

        <section className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
          <div className="flex flex-col gap-1 px-4 pb-3 pt-4">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Status PKD
            </h2>
            <p className="text-[12px] leading-none text-[#6b7280]">
              {online
                ? `6 PKD • Seluruh data tersinkron pukul ${lastSync}`
                : `6 PKD • Data terakhir tersimpan pukul ${lastSync}`}
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="bg-[#f9fafb] text-[13px] text-[#6b7280]">
                  <th className="px-4 py-2.5 font-normal">Nama PKD</th>
                  <th className="w-[230px] px-4 py-2.5 font-normal">
                    Status koneksi
                  </th>
                  <th className="w-[240px] px-4 py-2.5 font-normal">
                    Sinkron terakhir
                  </th>
                  <th className="w-[200px] px-4 py-2.5 font-normal">
                    Data tertunda
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb]">
                {PKDS.map((pkd) => (
                  <tr key={pkd.name} className="text-[13px] text-[#6b7280]">
                    <td className="px-4 py-3.5 text-[#1f2937]">
                      {pkd.name}
                    </td>
                    <td className="px-4 py-3.5">
                      <ConnectionPill online={online} />
                    </td>
                    <td className="px-4 py-3.5">
                      {online ? lastSync : "09.30 WIB"}
                    </td>
                    <td
                      className={`px-4 py-3.5 ${
                        online ? "" : "text-[#ea580c]"
                      }`}
                    >
                      {online ? "0 data" : `${pkd.pending} data`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </NasionalShell>
  );
}

function StatCard({
  label,
  value,
  footnote,
  valueClassName = "text-[#1f2937]",
}: {
  label: string;
  value: string;
  footnote: string;
  valueClassName?: string;
}) {
  return (
    <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
      <p className="text-[12px] leading-[20px] text-[#6b7280]">{label}</p>
      <p
        className={`mt-0.5 text-[24px] font-semibold leading-[32px] ${valueClassName}`}
      >
        {value}
      </p>
      <p className="mt-1 text-[12px] leading-[20px] text-[#6b7280]">
        {footnote}
      </p>
    </section>
  );
}

function ConnectionPill({ online }: { online: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${
        online
          ? "bg-[#f0fdf4] text-[#16a34a]"
          : "bg-[#ffedd5] text-[#b45309]"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          online ? "bg-[#16a34a]" : "bg-[#b45309]"
        }`}
      />
      {online ? "Tersinkron" : "Offline"}
    </span>
  );
}
