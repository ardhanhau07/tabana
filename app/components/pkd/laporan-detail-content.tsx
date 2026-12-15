"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  FileText,
  Link2,
  Send,
  Sparkles,
  Upload,
} from "lucide-react";
import { getPkdReport } from "@/app/lib/pkd";
import {
  FieldLabel,
  FilterSelect,
  OutlineButton,
  PkdCard,
  PrimaryButton,
  StatusPill,
} from "@/app/components/pkd/ui";

const PHOTO_FRAMES = [
  { position: "18% 22%", scale: 1.5 },
  { position: "52% 38%", scale: 1.35 },
  { position: "82% 24%", scale: 1.5 },
  { position: "24% 72%", scale: 1.45 },
  { position: "58% 66%", scale: 1.3 },
  { position: "88% 78%", scale: 1.55 },
];

export function PkdLaporanDetailContent({ id }: { id: string }) {
  const report = getPkdReport(id);
  const [duplicateLinked, setDuplicateLinked] = useState(false);
  const [aiAccepted, setAiAccepted] = useState(false);
  const [verificationTitle, setVerificationTitle] = useState(
    "Sesuai kondisi lapangan",
  );
  const [evidence, setEvidence] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [verified, setVerified] = useState(report.status === "Terverifikasi");
  const [submitted, setSubmitted] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const status = verified ? "Terverifikasi" : report.status;

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <Link
        href="/laporan"
        className="inline-flex w-fit items-center gap-1.5 text-[12px] text-[#6b7280] hover:text-[#1f2937]"
      >
        <ArrowLeft className="size-3.5" aria-hidden />
        Laporan masuk
      </Link>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            Detail laporan {report.id}
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            {report.incidentName} • Dilaporkan {report.reporter},{" "}
            {report.date} pukul {report.waktu}
          </p>
        </div>
        <StatusPill status={status} tone={verified ? "green" : "amber"} />
      </div>

      <PkdCard>
        <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
          Informasi utama
        </h2>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {PHOTO_FRAMES.map((frame, index) => (
            <div
              key={`${frame.position}-${index}`}
              className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-[#f3f4f6]"
            >
              <Image
                src="/assets/nasional/laporan-banjir.jpg"
                alt={`Foto laporan ${report.id} ${index + 1}`}
                fill
                sizes="(min-width: 768px) 300px, 45vw"
                className="object-cover"
                style={{
                  objectPosition: frame.position,
                  transform: `scale(${frame.scale})`,
                }}
              />
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-[11px] text-[#6b7280]">Lokasi</p>
            <p className="mt-0.5 text-[13px] font-medium text-[#1f2937]">
              {report.location}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#6b7280]">Terdampak (laporan)</p>
            <p className="mt-0.5 text-[13px] font-medium text-[#1f2937]">
              {report.affected} jiwa / {report.households} KK
            </p>
          </div>
        </div>

        <p className="mt-2.5 text-[13px] leading-[20px] text-[#1f2937]">
          {report.condition}
        </p>
        <p className="mt-1.5 text-[11px] text-[#6b7280]">
          Koordinat: {report.lat.toFixed(4)}, {report.lon.toFixed(4)} •{" "}
          {report.incidentId
            ? `Tertaut ke ${report.incidentId}`
            : "Belum tertaut ke kejadian"}
        </p>
        <p className="mt-1 text-[11px] text-[#9ca3af]">{report.caption}</p>
      </PkdCard>

      <section className="rounded-[12px] border border-brand-300 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="size-4 text-brand-600" aria-hidden />
            <h2 className="text-[14px] font-semibold text-[#1f2937]">
              Rekomendasi AI
            </h2>
            <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#9a3412]">
              AI
            </span>
          </div>
          <StatusPill status="Kritis" tone="red" />
        </div>

        <p className="mt-2.5 text-[13px] font-semibold text-[#1f2937]">
          AI • Indikasi kebutuhan evakuasi
        </p>
        <p className="mt-1.5 text-[12px] leading-[19px] text-[#6b7280]">
          {report.id} mencatat {report.affected} warga masih membutuhkan
          evakuasi dan air naik ke {report.waterLevel}. Cocokkan dengan bukti
          lapangan sebelum menyimpulkan hasil evakuasi.
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[#6b7280]">
          <FileText className="size-3.5" aria-hidden />
          Foto laporan • {report.id} • Diterima {report.waktu}
        </p>

        <div className="mt-3 flex flex-col gap-2 sm:flex-row">
          <PrimaryButton
            onClick={() => setAiAccepted(true)}
            className="sm:min-w-[180px]"
          >
            <Check className="size-4" aria-hidden />
            {aiAccepted ? "Rekomendasi disetujui" : "Setuju"}
          </PrimaryButton>
          <OutlineButton className="sm:flex-1">Ubah</OutlineButton>
        </div>

        {aiAccepted ? (
          <p className="mt-2 text-[12px] font-medium text-green-700">
            Rekomendasi AI disetujui. Tindak lanjut menunggu keputusan PKD.
          </p>
        ) : null}
      </section>

      <p className="text-[11px] leading-[18px] text-[#6b7280]">
        AI membantu merangkum, bukan memverifikasi laporan. Hasil akhir dan
        penetapan ditetapkan PKD.
      </p>

      {report.duplicate ? (
        <section className="rounded-[12px] border border-brand-300 bg-white p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-[14px] font-semibold text-[#1f2937]">
                AI • Usulan laporan sekejadian
              </h2>
              <p className="mt-0.5 text-[11px] text-[#6b7280]">
                {report.id} &amp; LP-0241 → KJ-018
              </p>
            </div>
            <span className="rounded bg-brand-50 px-2 py-1 text-[10px] font-semibold text-brand-700">
              Kemiripan 96%
            </span>
          </div>

          <p className="mt-2 text-[12px] leading-[19px] text-[#6b7280]">
            Alasan: lokasi berbeda &lt;20 m; waktu 22 menit dari LP-0243;
            sama-sama 80–120 cm di RW 05.
          </p>
          <p className="mt-1 text-[11px] leading-[18px] text-[#6b7280]">
            Sisi bukti: bukti duplikat; 42 jiwa tidak berbeda dari 186 pada
            KJ-018.
          </p>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            {duplicateLinked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700">
                <Check className="size-3.5" aria-hidden />
                Ditautkan ke KJ-018
              </span>
            ) : (
              <StatusPill status="Terindikasi Duplikat" tone="red" />
            )}
            <PrimaryButton
              onClick={() => setDuplicateLinked(true)}
              disabled={duplicateLinked}
            >
              <Link2 className="size-4" aria-hidden />
              {duplicateLinked ? "Sudah ditautkan" : "Konfirmasi & Tautkan"}
            </PrimaryButton>
          </div>
        </section>
      ) : null}

      <PkdCard>
        <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
          Verifikasi laporan oleh PKD
        </h2>

        {verified ? (
          <div className="mt-3 flex items-start gap-2 rounded-[8px] bg-green-50 px-3 py-2.5">
            <Check className="mt-0.5 size-4 shrink-0 text-green-700" aria-hidden />
            <div>
              <p className="text-[12px] font-semibold text-green-800">
                Laporan terverifikasi
              </p>
              <p className="mt-0.5 text-[11px] leading-[18px] text-green-700">
                Diverifikasi oleh Siti Rahma • PT-012 pada 30 Okt 2026, 09.44
                WIB. Bukti lapangan lengkap.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-3 grid gap-3 sm:grid-cols-[minmax(0,1fr)_260px]">
              <FilterSelect
                label="Hasil verifikasi *"
                value={verificationTitle}
                onChange={setVerificationTitle}
                options={[
                  "Sesuai kondisi lapangan",
                  "Perlu pemeriksaan lanjutan",
                  "Tidak sesuai laporan",
                ]}
              />
              <label className="block">
                <FieldLabel>Verifikator</FieldLabel>
                <input
                  value="Siti Rahma • PT-012"
                  readOnly
                  className="h-10 w-full rounded-[8px] border border-[#d1d5db] bg-[#f9fafb] px-3 text-[13px] text-[#1f2937] outline-none"
                />
              </label>
            </div>

            <div className="mt-3">
              <FieldLabel>Bukti foto/video verifikasi *</FieldLabel>
              <input
                ref={fileRef}
                type="file"
                accept="image/*,video/*"
                className="hidden"
                onChange={(event) =>
                  setEvidence(event.target.files?.[0]?.name ?? null)
                }
              />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="flex w-full items-center gap-3 rounded-[8px] border border-dashed border-[#d1d5db] bg-[#f9fafb] px-3 py-3 text-left transition hover:border-brand-400 hover:bg-brand-50/40"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-white shadow-sm">
                  <Upload className="size-4 text-[#6b7280]" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium text-[#1f2937]">
                    {evidence ?? "Unggah foto atau video lapangan"}
                  </span>
                  <span className="block text-[11px] text-[#6b7280]">
                    JPG, PNG, MP4 • Maks. 10 MB per berkas
                  </span>
                </span>
                <span className="text-[18px] leading-none text-[#9ca3af]">
                  +
                </span>
              </button>
            </div>

            <label className="mt-3 block">
              <FieldLabel>Temuan lapangan / verifikasi</FieldLabel>
              <textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                rows={3}
                placeholder="Tuliskan temuan atau bukti yang mendukung hasil verifikasi."
                className="w-full rounded-[8px] border border-[#d1d5db] bg-white px-3 py-2 text-[13px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </label>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] leading-[18px] text-[#6b7280]">
                Verifikasi hanya setelah bukti lengkap.
              </p>
              <PrimaryButton
                onClick={() => {
                  setSubmitted(true);
                  if (evidence) setVerified(true);
                }}
                disabled={!evidence}
              >
                <Send className="size-4" aria-hidden />
                Konfirmasi verifikasi
              </PrimaryButton>
            </div>

            {submitted && !evidence ? (
              <p className="mt-2 text-[11px] font-medium text-red-600">
                Unggah bukti verifikasi terlebih dahulu.
              </p>
            ) : null}
          </>
        )}
      </PkdCard>
    </div>
  );
}
