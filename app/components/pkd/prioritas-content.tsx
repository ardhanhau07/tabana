"use client";

import { useState } from "react";
import { Check, FileText, Sparkles } from "lucide-react";
import { getIncident, type Priority } from "@/app/lib/pkd";
import {
  FieldLabel,
  OutlineButton,
  PkdCard,
  PriorityPill,
  PrimaryButton,
} from "@/app/components/pkd/ui";

const PRIORITY_OPTIONS: Priority[] = ["Rendah", "Sedang", "Tinggi", "Kritis"];

const GUIDE = [
  {
    level: "Rendah" as Priority,
    text: "Gangguan terbatas; tidak ada ancaman jiwa.",
  },
  {
    level: "Sedang" as Priority,
    text: "Dampak terlokalisasi; akses masih tersedia.",
  },
  {
    level: "Tinggi" as Priority,
    text: "Warga membutuhkan bantuan; akses terganggu.",
  },
  {
    level: "Kritis" as Priority,
    text: "Ancaman jiwa langsung; evakuasi mendesak.",
  },
];

const EVIDENCE = [
  {
    id: "LP-0241",
    text: "186 jiwa terdampak di RW 05, bukan penjumlahan laporan.",
  },
  {
    id: "LP-0243",
    text: "42 warga perlu evakuasi; air bertambah, akses terputus.",
  },
  {
    id: "LP-0248",
    text: "Belum terverifikasi dan tidak menjadi dasar keputusan ini.",
  },
];

export function PkdPrioritasContent() {
  const incident = getIncident("KJ-018");
  const [currentPriority, setCurrentPriority] = useState<Priority>(
    incident.priority,
  );
  const [selectedPriority, setSelectedPriority] = useState<Priority>("Sedang");
  const [reason, setReason] = useState("");
  const [confirmedAt, setConfirmedAt] = useState<string | null>(null);

  const confirm = () => {
    setCurrentPriority(selectedPriority);
    setConfirmedAt("30 Okt 2026, 10.05 WIB");
    setReason("");
  };

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
          Rekomendasi prioritas
        </h1>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Prioritas saat ini dan usulan
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-[8px] border border-[#e5e7eb] p-3">
                <p className="text-[10px] font-semibold tracking-wide text-[#6b7280]">
                  SAAT INI • KEPUTUSAN PKD
                </p>
                <div className="mt-1.5">
                  <PriorityPill priority={currentPriority} />
                </div>
                <p className="mt-1.5 text-[11px] text-[#6b7280]">
                  Rina Anggraini •{" "}
                  {confirmedAt ?? "09.20 WIB"}
                </p>
              </div>
              <div className="rounded-[8px] border border-[#e5e7eb] p-3">
                <p className="text-[10px] font-semibold tracking-wide text-[#6b7280]">
                  USULAN AI • BELUM DITERAPKAN
                </p>
                <div className="mt-1.5">
                  <PriorityPill priority="Kritis" />
                </div>
                <p className="mt-1.5 text-[11px] text-[#6b7280]">
                  Analisis ulang • 09.40 WIB
                </p>
              </div>
            </div>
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
            <p className="mt-2 text-[13px] font-semibold text-[#1f2937]">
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
          </section>

          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Bukti pendukung
            </h2>
            <ul className="mt-2 flex flex-col gap-2">
              {EVIDENCE.map((item) => (
                <li key={item.id} className="flex gap-3 text-[12px]">
                  <span className="w-[62px] shrink-0 font-semibold text-[#1f2937]">
                    {item.id}
                  </span>
                  <span className=" leading-[19px] text-[#6b7280]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </PkdCard>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <section className="rounded-[12px] border border-brand-300 bg-white p-4">
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Ubah prioritas secara manual
            </h2>
            <div className="mt-1.5">
              <span className="inline-flex rounded-full bg-brand-100 px-2 py-1 text-[10px] font-semibold text-brand-700">
                {confirmedAt
                  ? "Perubahan dikonfirmasi"
                  : "Perubahan belum dikonfirmasi"}
              </span>
            </div>

            <div className="mt-3">
              <FieldLabel>Prioritas pilihan PKD *</FieldLabel>
              <select
                value={selectedPriority}
                onChange={(event) =>
                  setSelectedPriority(event.target.value as Priority)
                }
                className="h-10 w-full rounded-[8px] border border-[#d1d5db] bg-white px-3 text-[13px] text-[#1f2937] outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              >
                {PRIORITY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>

            <label className="mt-3 block">
              <FieldLabel>Catatan alasan perubahan *</FieldLabel>
              <textarea
                value={reason}
                onChange={(event) => setReason(event.target.value)}
                rows={4}
                className="w-full resize-none rounded-[8px] border border-[#d1d5db] bg-white px-3 py-2 text-[12px] text-[#1f2937] outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </label>

            <p className="mt-2 text-[10px] leading-[16px] text-[#6b7280]">
              Alasan wajib diisi sebelum perubahan dapat dikonfirmasi.
              Prioritas tetap {currentPriority} sampai konfirmasi. Penanda
              &quot;diubah manual&quot; baru dicatat setelah alasan lengkap.
            </p>

            <div className="mt-3 flex gap-2">
              <OutlineButton
                className="flex-1"
                onClick={() => {
                  setSelectedPriority("Sedang");
                  setReason("");
                }}
              >
                Batal
              </OutlineButton>
              <PrimaryButton
                className="flex-1"
                onClick={confirm}
                disabled={!reason.trim()}
              >
                <Check className="size-3.5" aria-hidden />
                Konfirmasi
              </PrimaryButton>
            </div>

            {confirmedAt ? (
              <p className="mt-2 text-[11px] font-medium text-green-700">
                Prioritas diperbarui menjadi {currentPriority} pada{" "}
                {confirmedAt}.
              </p>
            ) : null}
          </section>

          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Panduan empat tingkat
            </h2>
            <ul className="mt-2.5 flex flex-col gap-2">
              {GUIDE.map((item) => (
                <li key={item.level} className="flex items-start gap-2">
                  <PriorityPill priority={item.level} />
                  <span className="text-[11px] leading-[18px] text-[#6b7280]">
                    {item.text}
                  </span>
                </li>
              ))}
            </ul>
          </PkdCard>
        </div>
      </div>
    </div>
  );
}
