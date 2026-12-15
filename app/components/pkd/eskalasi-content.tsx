"use client";

import { useState } from "react";
import { Check, Send, ShieldCheck } from "lucide-react";
import { ESCALATION_FIELDS } from "@/app/lib/pkd";
import {
  PkdCard,
  PrimaryButton,
  StatusPill,
} from "@/app/components/pkd/ui";

export function PkdEskalasiContent() {
  const [reviewed, setReviewed] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            Penyusunan dokumen eskalasi
          </h1>
        </div>
        <StatusPill
          status={sent ? "Terkirim ke Pusat" : "Draf • Belum dikirim"}
          tone={sent ? "green" : "amber"}
        />
      </div>

      {sent ? (
        <div className="flex items-start gap-2 rounded-[12px] bg-green-50 px-4 py-3">
          <Check className="mt-0.5 size-4 shrink-0 text-green-700" aria-hidden />
          <div>
            <p className="text-[12px] font-semibold text-green-800">
              Dokumen eskalasi terkirim
            </p>
            <p className="mt-0.5 text-[11px] leading-[18px] text-green-700">
              ESK-026 menunggu tinjauan Pusat Komando Nasional. PKD tetap
              bertanggung jawab atas isi pengajuan.
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <div className="flex min-w-0 flex-col gap-4">
          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Kebutuhan vs kapasitas daerah
            </h2>
            <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
              Untuk evakuasi 42 warga • 10.00–12.00 WIB
            </p>

            <table className="mt-2 w-full text-left">
              <thead>
                <tr className="border-b border-[#e5e7eb] text-[11px] text-[#6b7280]">
                  <th className="py-1.5 font-normal">Sumber daya</th>
                  <th className="w-14 py-1.5 text-right font-normal">Butuh</th>
                  <th className="w-12 py-1.5 text-right font-normal">Ada</th>
                  <th className="w-16 py-1.5 text-right font-normal">Kurang</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e5e7eb]">
                <tr className="text-[12px] text-[#1f2937]">
                  <td className="py-2">Personel</td>
                  <td className="py-2 text-right">6</td>
                  <td className="py-2 text-right">4</td>
                  <td className="py-2 text-right font-semibold text-red-600">
                    2
                  </td>
                </tr>
                <tr className="text-[12px] text-[#1f2937]">
                  <td className="py-2">Perahu</td>
                  <td className="py-2 text-right">3</td>
                  <td className="py-2 text-right">1</td>
                  <td className="py-2 text-right font-semibold text-red-600">
                    2
                  </td>
                </tr>
              </tbody>
            </table>
          </PkdCard>

          <PkdCard>
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Dasar draf AI
            </h2>
            <p className="mt-2 text-[12px] leading-[19px] text-[#1f2937]">
              LP-0241 &amp; LP-0243 terverifikasi; KJ-018 tercatat 186 jiwa
              terdampak. Rekap daerah: 4 personel dan 1 perahu siap pakai.
            </p>
            <p className="mt-1.5 text-[11px] leading-[18px] text-[#6b7280]">
              AI mengusulkan Siaga 2 karena air naik, akses terputus dan
              kekurangan kapasitas. PKD meninjau isi sebelum mengirim.
            </p>
            <div className="mt-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-semibold text-brand-700">
                <span className="size-1.5 rounded-full bg-brand-500" />
                Siaga 2
              </span>
            </div>
          </PkdCard>

          <PkdCard>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-brand-600" aria-hidden />
              <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
                Tanggung jawab PKD
              </h2>
            </div>
            <p className="mt-1.5 text-[12px] leading-[19px] text-[#6b7280]">
              Tinjau kondisi, jumlah warga dan kebutuhan. Tombol kirim
              merupakan konfirmasi PKD untuk mengajukan dokumen, bukan
              persetujuan eskalasi.
            </p>
          </PkdCard>
        </div>

        <PkdCard>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
                AI • Draf yang dapat diedit PKD
              </h2>
              <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
                Dihasilkan 09.40 WIB dari data terverifikasi • Semua isian dapat
                disunting
              </p>
            </div>
            <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#9a3412]">
              AI
            </span>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {ESCALATION_FIELDS.map((field) => (
              <label key={field.label} className="block">
                <span className="mb-1 block text-[11px] font-medium text-[#6b7280]">
                  {field.label}
                </span>
                <textarea
                  defaultValue={field.value}
                  rows={3}
                  disabled={sent}
                  className="w-full resize-none rounded-[8px] border border-[#d1d5db] bg-[#f9fafb] px-2.5 py-2 text-[11px] leading-[17px] text-[#1f2937] outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20 disabled:opacity-70"
                />
              </label>
            ))}
          </div>

          <label className="mt-3 flex items-start gap-2">
            <input
              type="checkbox"
              checked={reviewed}
              onChange={(event) => setReviewed(event.target.checked)}
              disabled={sent}
              className="mt-0.5 size-3.5 rounded border-[#d1d5db] accent-brand-500"
            />
            <span className="text-[11px] leading-[18px] text-[#6b7280]">
              Saya telah meninjau draf AI, angka kebutuhan, dan sumber daya
              daerah. Keputusan pengajuan menjadi tanggung jawab PKD.
            </span>
          </label>

          <div className="mt-3 flex flex-col gap-2 border-t border-[#e5e7eb] pt-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[10px] text-[#6b7280]">
              Konfirmasi oleh Rina Anggraini • PKD
            </p>
            <PrimaryButton
              onClick={() => setSent(true)}
              disabled={!reviewed || sent}
            >
              <Send className="size-4" aria-hidden />
              {sent ? "Terkirim ke Pusat" : "Kirim ke Pusat Komando"}
            </PrimaryButton>
          </div>
        </PkdCard>
      </div>
    </div>
  );
}
