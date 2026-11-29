"use client";

import Link from "next/link";
import { useState } from "react";
import { FileCheck2, Info, Send, Sparkles } from "lucide-react";
import { LencanaSiaga } from "./lencana-siaga";

interface DetailDokumenContentProps {
  docId?: string;
  initialMode?: "tinjau" | "minta-perbaikan";
}

const DEFAULT_REPAIR_NOTE =
  "Perbarui pengukuran tinggi air beserta waktu dan lokasi. Lampirkan daftar 42 warga yang perlu evakuasi, serta konfirmasi kesiapan 4 personel dan 1 perahu sebelum mengirim ulang ESK-026.";

export function DetailDokumenContent({
  docId = "ESK-026",
  initialMode = "tinjau",
}: DetailDokumenContentProps) {
  const [mode, setMode] = useState<"tinjau" | "minta-perbaikan">(initialMode);
  const [repairNote, setRepairNote] = useState(DEFAULT_REPAIR_NOTE);
  const [submittedRepair, setSubmittedRepair] = useState(false);

  const isRepair = mode === "minta-perbaikan";

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-[12px] leading-none text-[#6b7280]">
            {isRepair
              ? `Antrean Eskalasi / ${docId} / Minta perbaikan`
              : `Antrean Eskalasi / ${docId}`}
          </p>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Detail dokumen eskalasi
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            {docId} · KJ-018 Banjir Dayeuhkolot · PKD Kabupaten Bandung
          </p>
        </div>

        <span
          className={`inline-flex h-[28px] w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium ${
            submittedRepair
              ? "bg-[#ffedd5] text-[#9a3412]"
              : "bg-[#eff6ff] text-[#2563eb]"
          }`}
        >
          <span
            className={`size-[5px] rounded-full ${
              submittedRepair ? "bg-[#9a3412]" : "bg-[#2563eb]"
            }`}
          />
          {submittedRepair ? "Perlu perbaikan" : "Menunggu tinjauan"}
        </span>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        {/* Left column */}
        <div
          className={`flex w-full flex-col gap-4 xl:shrink-0 ${
            isRepair ? "xl:w-[576px]" : "xl:w-[664px]"
          }`}
        >
          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Kondisi kejadian terkini
            </h2>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              KJ-018 · RW 05 Dayeuhkolot, Kabupaten Bandung
            </p>

            <div className="grid grid-cols-3 gap-4 pt-1">
              <div className="flex flex-col gap-1">
                <p className="text-[24px] font-semibold leading-none text-[#1f2937]">
                  186
                </p>
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  jiwa / 54 KK
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[24px] font-semibold leading-none text-[#1f2937]">
                  42
                </p>
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  perlu evakuasi
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[24px] font-semibold leading-none text-[#1f2937]">
                  80–120
                </p>
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  cm tinggi air
                </p>
              </div>
            </div>

            <div className="my-1 h-px w-full bg-[#e5e7eb]" />

            <p className="text-[14px] leading-[20px] text-[#1f2937]">
              144 warga sudah aman; 42 lainnya masih perlu evakuasi. Akses utama
              terputus. Air naik 20 cm dalam 30 menit.
            </p>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Sumber: LP-0241 &amp; LP-0243 · Diverifikasi PKD pukul 09.20 WIB
            </p>
          </section>

          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Kebutuhan vs sumber daya daerah
            </h2>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Evakuasi 42 warga · 10.00–12.00 WIB
            </p>

            <div className="flex flex-col overflow-hidden">
              <div className="flex items-start gap-3 bg-[#f9fafb] p-2.5 text-[12px] leading-none text-[#6b7280]">
                <p className="min-w-0 flex-1">Sumber daya</p>
                <p className="w-[66px] shrink-0">Butuh</p>
                <p className="w-[66px] shrink-0">Ada</p>
                <p className="w-[66px] shrink-0">Defisit</p>
              </div>

              <div className="flex h-[52px] items-center gap-3 border-t border-[#e5e7eb] p-2.5 text-[13px] leading-[20px]">
                <p className="min-w-0 flex-1 text-[#1f2937]">Personel</p>
                <p className="w-[66px] shrink-0 text-[#1f2937]">6</p>
                <p className="w-[66px] shrink-0 text-[#1f2937]">4</p>
                <p className="w-[66px] shrink-0 text-[#dc2626]">−2</p>
              </div>

              <div className="flex h-[52px] items-center gap-3 border-t border-[#e5e7eb] p-2.5 text-[13px] leading-[20px]">
                <p className="min-w-0 flex-1 text-[#1f2937]">Perahu</p>
                <p className="w-[66px] shrink-0 text-[#1f2937]">3</p>
                <p className="w-[66px] shrink-0 text-[#1f2937]">1</p>
                <p className="w-[66px] shrink-0 text-[#dc2626]">−2</p>
              </div>
            </div>

            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Tambahan yang dimohon: 2 personel dan 2 perahu. Belum dialokasikan
              otomatis.
            </p>
          </section>

          {isRepair ? (
            <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
              <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
                Saran status dalam dokumen
              </h2>
              <div className="flex items-center gap-3">
                <LencanaSiaga tingkat="Siaga 2" />
                <p className="text-[13px] leading-[20px] text-[#1f2937]">
                  Saran AI · Belum ditetapkan
                </p>
              </div>
              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Dasar: air meningkat, akses terputus dan kapasitas daerah belum
                mencukupi. Prediksi genangan meluas dalam 2 jam masih memerlukan
                pembaruan lapangan.
              </p>
            </section>
          ) : (
            <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
              <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
                Prediksi perkembangan · 2 jam ke depan
              </h2>
              <p className="text-[14px] leading-[20px] text-[#1f2937]">
                Genangan berpotensi meluas ke permukiman sekitar bila kenaikan
                muka air berlanjut. Evakuasi dapat tertunda karena akses darat
                terputus.
              </p>
              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Proyeksi AI dari tren air 08.50–09.20 WIB. Ketidakpastian
                tinggi; perlu pembaruan lapangan, bukan kepastian kejadian.
              </p>
            </section>
          )}
        </div>

        {/* Right column */}
        {isRepair ? (
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
              <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
                Minta perbaikan dokumen
              </h2>
              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Catatan dikirim ke PKD asal bersama {docId}
              </p>

              <div className="flex flex-col gap-1 pt-1">
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  Tujuan perbaikan
                </p>
                <p className="text-[14px] font-semibold leading-none text-[#1f2937]">
                  PKD Kabupaten Bandung
                </p>
                <p className="text-[13px] leading-[20px] text-[#1f2937]">
                  Rina Anggraini · Pengaju dokumen {docId}
                </p>
              </div>

              <div className="my-1 h-px w-full bg-[#e5e7eb]" />

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="repair-note"
                  className="text-[14px] leading-none text-[#1f2937]"
                >
                  Catatan perbaikan ke PKD *
                </label>
                <textarea
                  id="repair-note"
                  rows={3}
                  value={repairNote}
                  onChange={(e) => {
                    setRepairNote(e.target.value);
                    setSubmittedRepair(false);
                  }}
                  className="min-h-[88px] w-full rounded-[8px] border border-[#e5e7eb] bg-white p-3 text-[14px] leading-[1.5] text-[#1f2937] outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20"
                />
                <p className="text-[13px] leading-none text-[#6b7280]">
                  Wajib diisi. Tulis data yang perlu diperbaiki agar dapat
                  ditindaklanjuti PKD.
                </p>
              </div>

              <div className="flex items-start gap-3 rounded-[8px] bg-[#eff6ff] p-4">
                <Info className="size-5 shrink-0 text-[#2563eb]" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="text-[14px] font-semibold leading-none text-[#2563eb]">
                    Perbaikan dokumen, bukan perubahan Siaga
                  </p>
                  <p className="text-[13px] leading-[20px] text-[#1f2937]">
                    Setelah dikirim, status dokumen menjadi Perlu perbaikan.
                    Status resmi kejadian tetap Siaga 3.
                  </p>
                </div>
              </div>

              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Peninjau: Aditya Pranata · 30 Okt 2026, 09.50 WIB
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setMode("tinjau")}
                  className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (repairNote.trim()) {
                      setSubmittedRepair(true);
                    }
                  }}
                  className="inline-flex h-[40px] items-center justify-center gap-2 rounded-[8px] bg-[#f97316] px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-[#ea580c]"
                >
                  <Send className="size-[18px]" />
                  {submittedRepair
                    ? "Catatan terkirim ke PKD"
                    : "Kirim catatan ke PKD"}
                </button>
              </div>
            </section>

            <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
              <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
                Status resmi saat ini
              </h2>
              <div className="flex items-center gap-4">
                <LencanaSiaga tingkat="Siaga 3" />
                <p className="text-[13px] leading-[20px] text-[#1f2937]">
                  Sejak 30 Okt 2026 · 08.30 WIB
                </p>
              </div>
              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Dokumen {docId} menunggu tinjauan. Saran Siaga 2 belum menjadi
                status resmi.
              </p>
            </section>
          </div>
        ) : (
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
              <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
                Status resmi saat ini
              </h2>
              <div className="flex items-center gap-4">
                <LencanaSiaga tingkat="Siaga 3" />
                <p className="text-[13px] leading-[20px] text-[#1f2937]">
                  Sejak 30 Okt 2026 · 08.30 WIB
                </p>
              </div>
              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Dokumen {docId} menunggu tinjauan. Saran Siaga 2 belum menjadi
                status resmi.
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
                Tindakan pejabat nasional
              </h2>
              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Pilih tindakan untuk membuka penetapan. Siaga 1 paling berat,
                Siaga 4 paling ringan.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/nasional/status-bahaya/penetapan?arah=naik"
                  className="inline-flex h-[40px] items-center justify-center gap-2 rounded-[8px] bg-[#f97316] px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-[#ea580c]"
                >
                  <Send className="size-[18px]" />
                  Naikkan status
                </Link>
                <Link
                  href="/nasional/status-bahaya/penetapan?arah=turun"
                  className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
                >
                  Turunkan status
                </Link>
              </div>

              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Naikkan: menuju 1 · Turunkan: menuju 4
              </p>

              <div className="my-1 h-px w-full bg-[#e5e7eb]" />

              <div>
                <button
                  type="button"
                  onClick={() => setMode("minta-perbaikan")}
                  className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
                >
                  Minta perbaikan
                </button>
              </div>

              <p className="text-[13px] leading-[20px] text-[#6b7280]">
                Catatan dikembalikan ke PKD asal, tanpa mengubah status bahaya.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
