import Image from "next/image";
import Link from "next/link";
import { FileText, ShieldCheck, Sparkles } from "lucide-react";
import { formatTerdampak, getReport } from "@/app/lib/reports";
import { ReportMap } from "./report-map";
import { StatusPill } from "./status-pill";

export function ReportDetail({ id }: { id: string }) {
  const report = getReport(id);
  const wilayah = report.wilayah.replace("Kab.", "Kabupaten");
  const needsVerification = report.status === "Menunggu verifikasi";
  const isDuplicate = report.status === "Terindikasi Duplikat";

  const aiTitle = isDuplicate
    ? "Laporan terindikasi duplikat"
    : needsVerification
      ? "Laporan baru menunggu verifikasi"
      : "Banjir meluas di Dayeuhkolot";
  const aiBody = isDuplicate
    ? "Laporan LP-0249 serupa dengan LP-0241 dan LP-0243: lokasi, waktu, dan jumlah terdampak sama."
    : needsVerification
      ? "Genangan 60 cm di jalan lingkungan; 42 jiwa terdampak. Menunggu pemeriksaan bukti lapangan."
      : "Air 80–120 cm; 42 jiwa perlu evakuasi. LP-0241 dan LP-0243 mengarah ke kejadian yang sama.";

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <nav className="text-[12px] leading-[20px] text-[#6b7280]" aria-label="Breadcrumb">
        <Link href="/nasional/laporan" className="hover:text-[#1f2937]">
          Laporan
        </Link>
        <span className="px-1.5">/</span>
        <span className="text-[#1f2937]">{report.id}</span>
      </nav>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Detail Laporan
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            {report.incidentId} • {report.incidentName} • {wilayah}
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <StatusPill status={report.status} />
          <Link
            href={`/nasional/laporan/${report.id}/verifikasi`}
            className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[#e5e7eb] bg-white px-3 text-[12px] font-semibold text-[#1f2937] transition hover:bg-[#f9fafb]"
          >
            <ShieldCheck className="size-4 text-brand-600" aria-hidden />
            {needsVerification ? "Verifikasi laporan" : "Perbarui verifikasi"}
          </Link>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-5 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-[24px] text-[#1f2937]">
              {report.id} • {report.incidentName}
            </h2>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-1">
                <p className="text-[12px] text-[#6b7280]">Jenis kejadian</p>
                <p className="text-[13px] font-semibold text-[#1f2937]">
                  {report.jenis}
                </p>
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-[12px] text-[#6b7280]">Lokasi</p>
                <p className="text-[13px] font-semibold text-[#1f2937]">
                  {report.lokasi}
                </p>
              </div>
            </div>

            <p className="mt-4 text-[13px] leading-[20px] text-[#1f2937]">
              Kondisi: {report.kondisi}
            </p>
            <p className="mt-1 text-[13px] font-semibold leading-[20px] text-[#1f2937]">
              {formatTerdampak(report)} terdampak
              {report.perluEvakuasi
                ? ` • ${report.perluEvakuasi} jiwa perlu evakuasi`
                : ""}
            </p>

            <Image
              src="/assets/nasional/laporan-banjir.jpg"
              alt={`Foto pendukung ${report.id}`}
              width={1244}
              height={308}
              className="mt-4 h-[200px] w-full rounded-[8px] object-cover"
            />
            <p className="mt-2 text-[12px] leading-[20px] text-[#6b7280]">
              {report.fotoCaption}
            </p>
          </section>

          <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-5 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-[24px] text-[#1f2937]">
              Lokasi laporan
            </h2>
            <div className="mt-4">
              <ReportMap reportId={report.id} />
            </div>
          </section>
        </div>

        <div className="flex min-w-0 flex-col gap-4">
          <section className="rounded-[12px] border border-[#ea580c] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-brand-600" aria-hidden />
              <h2 className="text-[15px] font-semibold text-[#1f2937]">
                Ringkasan AI
              </h2>
              <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#9a3412]">
                AI
              </span>
            </div>
            <p className="mt-3 text-[14px] font-semibold leading-[20px] text-[#1f2937]">
              {aiTitle}
            </p>
            <p className="mt-2 text-[13px] leading-[20px] text-[#6b7280]">
              {aiBody}
            </p>
            <p className="mt-3 flex items-center gap-1.5 text-[12px] text-[#6b7280]">
              <FileText className="size-3.5" aria-hidden />
              AI hanya merekomendasikan
            </p>
          </section>

          <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[15px] font-semibold text-[#1f2937]">
              Usulan laporan sekejadian
            </h2>
            {needsVerification ? (
              <>
                <p className="mt-3 text-[13px] font-semibold text-[#1f2937]">
                  Belum ada usulan pengelompokan
                </p>
                <p className="mt-2 text-[13px] leading-[20px] text-[#6b7280]">
                  Laporan ini belum memiliki kemiripan dengan laporan lain.
                </p>
              </>
            ) : (
              <>
                <p className="mt-3 text-[13px] font-semibold text-brand-600">
                  {isDuplicate
                    ? "LP-0241 • Kemiripan 98%"
                    : "LP-0243 • Kemiripan 96%"}
                </p>
                <p className="mt-2 text-[13px] leading-[20px] text-[#1f2937]">
                  {isDuplicate
                    ? "Lokasi RW 05 sama, waktu berselisih 4 menit, dan jumlah terdampak identik."
                    : "Lokasi RW 05 sama, waktu berselisih 8 menit, dan pola genangan 80–120 cm serupa."}
                </p>
              </>
            )}
            <p className="mt-3 text-[12px] leading-[20px] text-[#6b7280]">
              Usulan pengelompokan diputuskan oleh PKD.
            </p>
          </section>

          <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[15px] font-semibold text-[#1f2937]">
              Riwayat verifikasi
            </h2>

            {report.status === "Terverifikasi" ? (
              <>
                <div className="mt-3">
                  <p className="text-[13px] font-semibold text-[#16a34a]">
                    Terverifikasi
                  </p>
                  <p className="mt-1 text-[13px] leading-[20px] text-[#1f2937]">
                    Rina Anggraini • PKD Kabupaten Bandung
                  </p>
                  <p className="text-[12px] leading-[20px] text-[#6b7280]">
                    30 Okt 2026, 09.20 WIB
                  </p>
                  <p className="mt-2 text-[13px] leading-[20px] text-[#1f2937]">
                    Bukti: foto genangan RW 05 dan video akses jalan. Kondisi
                    lapangan sesuai isi laporan.
                  </p>
                </div>

                <div className="mt-4">
                  <p className="text-[13px] font-semibold leading-[20px] text-[#1f2937]">
                    Menunggu verifikasi • 09.10 WIB
                  </p>
                  <p className="mt-0.5 text-[12px] leading-[20px] text-[#6b7280]">
                    Petugas penerima PKD • Bukti awal: 1 foto
                  </p>
                </div>
              </>
            ) : (
              <div className="mt-3">
                <p
                  className={`text-[13px] font-semibold ${
                    isDuplicate ? "text-[#dc2626]" : "text-[#b45309]"
                  }`}
                >
                  {report.status} • {report.waktuMasuk}
                </p>
                <p className="mt-1 text-[12px] leading-[20px] text-[#6b7280]">
                  {isDuplicate
                    ? "Sistem mendeteksi kemiripan dengan LP-0241 dan LP-0243."
                    : "Petugas penerima PKD • Bukti awal: 1 foto"}
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
