"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  CircleX,
  FileCheck2,
  Info,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { LencanaSiaga, type SiagaLevel } from "./lencana-siaga";

interface PenetapanStatusContentProps {
  initialRejected?: boolean;
}

const DEFAULT_REASON =
  "Air naik 20 cm dalam 30 menit dan akses utama terputus. Evakuasi 42 warga memerlukan dukungan tambahan 2 personel dan 2 perahu.";

const SIAGA_OPTIONS: { level: SiagaLevel; meaning: string }[] = [
  { level: "Siaga 1", meaning: "Darurat" },
  { level: "Siaga 2", meaning: "Ancaman meningkat" },
  { level: "Siaga 3", meaning: "Kesiapsiagaan" },
  { level: "Siaga 4", meaning: "Pemantauan" },
];

export function PenetapanStatusContent({
  initialRejected = false,
}: PenetapanStatusContentProps) {
  const router = useRouter();
  const [selectedSiaga, setSelectedSiaga] = useState<SiagaLevel>("Siaga 2");
  const [reason, setReason] = useState(
    initialRejected ? "" : DEFAULT_REASON,
  );
  const [rejected, setRejected] = useState(initialRejected);
  const [confirmed, setConfirmed] = useState(true);
  const [confirmationOpen, setConfirmationOpen] = useState(false);

  useEffect(() => {
    if (!confirmationOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setConfirmationOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [confirmationOpen]);

  function handleConfirm() {
    if (!reason.trim()) {
      setRejected(true);
      setConfirmationOpen(false);
      return;
    }
    setRejected(false);
    setConfirmationOpen(false);
    router.push("/nasional/status-bahaya");
  }

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-[12px] leading-none text-[#6b7280]">
            Status Bahaya / KJ-018 / Penetapan
          </p>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Penetapan status eskalasi
          </h1>
          <p
            className={`text-[13px] leading-[20px] ${
              rejected ? "text-[#6b7280]" : "text-[#f97316]"
            }`}
          >
            ESK-026 · Banjir Dayeuhkolot, Kabupaten Bandung
          </p>
        </div>

        {rejected ? (
          <span className="inline-flex h-[28px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#fef2f2] px-2.5 text-[12px] font-medium text-[#dc2626]">
            <span className="size-[5px] rounded-full bg-[#dc2626]" />
            Keputusan ditolak
          </span>
        ) : (
          <span className="inline-flex h-[28px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#ffedd5] px-2.5 text-[12px] font-medium text-[#9a3412]">
            <span className="size-[5px] rounded-full bg-[#9a3412]" />
            Belum ditetapkan
          </span>
        )}
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        {/* Left column */}
        <div className="flex w-full flex-col gap-4 xl:w-[720px] xl:shrink-0">
          {rejected ? (
            <div className="flex items-start gap-3 rounded-[8px] bg-[#fef2f2] p-4 text-[#991b1b]">
              <CircleX className="size-5 shrink-0 text-[#dc2626]" />
              <div className="flex min-w-0 flex-1 flex-col gap-1 leading-[1.5]">
                <p className="text-[14px] font-semibold">Keputusan ditolak</p>
                <p className="text-[13px]">
                  Alasan penetapan kosong. Tidak ada keputusan yang disimpan;
                  status resmi tetap Siaga 3. Lengkapi alasan lalu konfirmasi
                  ulang.
                </p>
              </div>
            </div>
          ) : null}

          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Tentukan status baru
            </h2>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Siaga 1 paling berat → Siaga 4 paling ringan. Pilihan ini masih
              usulan.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4">
              {SIAGA_OPTIONS.map((option) => {
                const isSelected = selectedSiaga === option.level;
                return (
                  <button
                    key={option.level}
                    type="button"
                    onClick={() => setSelectedSiaga(option.level)}
                    className={`flex flex-col items-start gap-3 rounded-[8px] border p-3 text-left transition ${
                      isSelected
                        ? "border-[#f97316] bg-[#ffedd5]"
                        : "border-[#e5e7eb] bg-white hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <LencanaSiaga tingkat={option.level} />
                      <span
                        className={`flex size-[14px] shrink-0 items-center justify-center rounded-full border ${
                          isSelected
                            ? "border-[4px] border-[#ea580c] bg-white"
                            : "border-gray-300 bg-white"
                        }`}
                      />
                    </div>
                    <p className="text-[11px] leading-none text-[#6b7280]">
                      {option.meaning}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#ffedd5] px-2.5 text-[12px] font-medium text-[#9a3412]">
                <span className="size-[5px] rounded-full bg-[#9a3412]" />
                Usulan: naikkan status
              </span>
              <LencanaSiaga tingkat="Siaga 3" />
              <span className="text-[16px] text-black">→</span>
              <LencanaSiaga tingkat={selectedSiaga} />
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <label
                htmlFor="penetapan-alasan"
                className="text-[14px] leading-none text-[#1f2937]"
              >
                Alasan penetapan *
              </label>
              <textarea
                id="penetapan-alasan"
                rows={3}
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  if (rejected && e.target.value.trim()) {
                    setRejected(false);
                  }
                }}
                placeholder="Tuliskan alasan keputusan nasional"
                className={`min-h-[88px] w-full rounded-[8px] border bg-white p-3 text-[14px] leading-[1.5] text-[#1f2937] outline-none placeholder:text-[#6b7280] focus:ring-2 ${
                  rejected
                    ? "border-[#dc2626] focus:border-[#dc2626] focus:ring-[#dc2626]/20"
                    : "border-[#e5e7eb] focus:border-[#f97316] focus:ring-[#f97316]/20"
                }`}
              />
              {rejected ? (
                <p className="text-[13px] leading-none text-[#991b1b]">
                  Alasan wajib diisi. Isi alasan sebelum mengonfirmasi
                  keputusan.
                </p>
              ) : (
                <p className="text-[13px] leading-none text-[#6b7280]">
                  Wajib diisi oleh pejabat. Alasan akan dicatat dalam riwayat
                  status.
                </p>
              )}
            </div>

            <div className="my-1 h-px w-full bg-[#e5e7eb]" />

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  Pengambil keputusan
                </p>
                <p className="text-[14px] font-semibold leading-none text-[#1f2937]">
                  Aditya Pranata
                </p>
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  Pejabat Pusat Komando Nasional
                </p>
              </div>
              <div className="flex flex-col gap-1 sm:w-[240px] sm:shrink-0">
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  Waktu pengajuan keputusan
                </p>
                <p className="text-[14px] font-semibold leading-none text-[#1f2937]">
                  30 Okt 2026 · 09.50 WIB
                </p>
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  Dicatat saat konfirmasi berhasil
                </p>
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2 pt-1 text-[13px] leading-[20px] text-[#1f2937]">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
                className="size-4 rounded border-gray-300 accent-[#1f2937]"
              />
              Saya telah meninjau bukti dan bertanggung jawab atas keputusan
              ini.
            </label>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Link
                href="/nasional/antrean-eskalasi/ESK-026"
                className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
              >
                Kembali
              </Link>
              <button
                type="button"
                onClick={() => setConfirmationOpen(true)}
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-[8px] bg-[#f97316] px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-[#ea580c]"
              >
                <Send className="size-[18px]" />
                Konfirmasi penetapan {selectedSiaga}
              </button>
            </div>
          </section>

          {!rejected ? (
            <div className="flex items-start gap-3 rounded-[8px] bg-[#eff6ff] p-4">
              <Info className="size-5 shrink-0 text-[#2563eb]" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-[14px] font-semibold leading-none text-[#2563eb]">
                  Keputusan akhir oleh pejabat nasional
                </p>
                <p className="text-[13px] leading-[20px] text-[#1f2937]">
                  Rekomendasi AI tidak mengubah status resmi. Konfirmasi di atas
                  mencatat keputusan, alasan, pejabat, dan waktu.
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Right column */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Status resmi belum berubah
            </h2>
            <div className="flex items-center gap-3">
              <LencanaSiaga tingkat="Siaga 3" />
              <p className="text-[13px] leading-[20px] text-[#1f2937]">
                Berlaku sejak 08.30 WIB
              </p>
            </div>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              KJ-018 · Banjir Dayeuhkolot. Siaga 2 hanya berlaku setelah
              keputusan berhasil dikonfirmasi.
            </p>
          </section>

          <section className="flex flex-col gap-3 rounded-[12px] border border-[#f97316] bg-white p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="size-5 text-[#ea580c]" />
              <h2 className="text-[18px] font-semibold leading-none text-[#1f2937]">
                Rekomendasi AI
              </h2>
              <span className="text-[11px] font-bold leading-none text-[#9a3412]">
                AI
              </span>
            </div>

            <p className="text-[16px] font-semibold leading-[1.5] text-[#1f2937]">
              Saran AI: Siaga 2 · Belum ditetapkan
            </p>
            <p className="text-[13px] leading-[1.6] text-[#6b7280]">
              Air naik 20 cm / 30 menit, akses terputus; 42 warga perlu
              evakuasi. Kapasitas daerah kurang 2 personel dan 2 perahu.
            </p>
            <div className="flex items-center gap-1.5 text-[12px] text-[#6b7280]">
              <FileCheck2 className="size-3.5 shrink-0 text-[#6b7280]" />
              <span>
                Dasar: LP-0241 &amp; LP-0243 · Terverifikasi 09.20 WIB
              </span>
            </div>
          </section>

          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Dasar keputusan
            </h2>
            <p className="text-[13px] leading-[20px] text-[#1f2937]">
              186 jiwa / 54 KK terdampak; 42 warga perlu evakuasi.
            </p>
            <p className="text-[13px] leading-[20px] text-[#1f2937]">
              Personel: butuh 6, ada 4, kurang 2.
            </p>
            <p className="text-[13px] leading-[20px] text-[#1f2937]">
              Perahu: butuh 3, ada 1, kurang 2.
            </p>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              ESK-026 · Dikirim Rina Anggraini, 09.45 WIB. Dokumen menunggu
              tinjauan.
            </p>
          </section>
        </div>
      </div>

      {confirmationOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/35 p-4 backdrop-blur-[1px]">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            aria-describedby="confirmation-details"
            className="relative max-h-[calc(100vh-2rem)] w-full max-w-[960px] overflow-y-auto rounded-[16px] bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setConfirmationOpen(false)}
              aria-label="Tutup konfirmasi"
              autoFocus
              className="absolute right-6 top-6 rounded-md p-1 text-[#6b7280] transition hover:bg-gray-100 hover:text-[#1f2937] sm:right-8 sm:top-8"
            >
              <X className="size-5" />
            </button>

            <div className="flex size-16 items-center justify-center rounded-full bg-[#ffedd5] text-[#9a3412]">
              <Send className="size-7" />
            </div>

            <h2
              id="confirmation-title"
              className="mt-8 pr-10 text-[24px] font-semibold leading-tight text-[#1f2937] sm:text-[32px]"
            >
              Tetapkan {selectedSiaga} untuk KJ-018?
            </h2>

            <div
              id="confirmation-details"
              className="mt-7 rounded-[12px] bg-[#f9fafb] p-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <LencanaSiaga tingkat="Siaga 3" />
                <ArrowRight className="size-5 text-[#1f2937]" />
                <LencanaSiaga tingkat={selectedSiaga} />
              </div>
              <p className="mt-3 text-[16px] font-semibold text-[#1f2937]">
                KJ-018 • Banjir Dayeuhkolot
              </p>
            </div>

            <p className="mt-8 text-[16px] leading-[1.6] text-[#374151]">
              {reason.trim() || "Alasan penetapan belum diisi."}
            </p>

            <div className="mt-7">
              <h3 className="text-[16px] font-semibold text-[#1f2937]">
                Konsekuensi penetapan
              </h3>
              <ul className="mt-2 space-y-2 text-[16px] leading-[1.5] text-[#374151]">
                <li>• Notifikasi dikirim ke Pemerintah Pusat</li>
                <li>
                  • Peringatan dini dikirim melalui aplikasi, TV, radio, siren
                </li>
                <li>
                  • Keputusan tercatat di riwayat beserta nama dan waktu Anda
                </li>
              </ul>
            </div>

            <div className="mt-8 flex flex-col-reverse justify-end gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setConfirmationOpen(false)}
                className="inline-flex h-[52px] items-center justify-center rounded-[10px] border border-[#d1d5db] bg-white px-8 text-[16px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[10px] bg-[#f97316] px-8 text-[16px] font-semibold text-[#1f2937] transition hover:bg-[#ea580c]"
              >
                <Send className="size-5" />
                Ya, tetapkan {selectedSiaga}
              </button>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
