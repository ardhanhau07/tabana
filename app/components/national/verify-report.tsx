"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import {
  ChevronDown,
  CircleAlert,
  CircleCheck,
  ImageUp,
  Plus,
  RotateCw,
  Send,
  X,
} from "lucide-react";
import { formatTerdampak, getReport } from "@/app/lib/reports";
import { StatusPill } from "./status-pill";

type VerifyState = "form" | "error" | "success";

interface VerifyReportProps {
  id: string;
  initialState?: VerifyState;
}

interface UploadedFile {
  name: string;
  size: number;
}

const DEFAULT_NOTE =
  "Kondisi lapangan sesuai laporan. Genangan 80–120 cm; akses utama terputus.";

export function VerifyReport({
  id,
  initialState = "form",
}: VerifyReportProps) {
  const report = getReport(id);
  const [state, setState] = useState<VerifyState>(initialState);
  const [label, setLabel] = useState("Terverifikasi");
  const [note, setNote] = useState(
    initialState === "form" ? "" : DEFAULT_NOTE,
  );
  const [file, setFile] = useState<UploadedFile | null>(
    initialState === "success"
      ? { name: "bukti-genangan-rw05.jpg", size: 2.4 * 1024 * 1024 }
      : null,
  );
  const [bannerVisible, setBannerVisible] = useState(true);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const isError = state === "error";
  const isSuccess = state === "success";

  const [street, city] = report.lokasi.split(", ");

  function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const selected = event.target.files?.[0];
    if (!selected) return;

    setFile({ name: selected.name, size: selected.size });
    if (isError) setState("form");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!file) {
      setState("error");
      setBannerVisible(true);
      return;
    }

    setState("success");
    setBannerVisible(true);
  }

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <nav
        className="text-[12px] leading-[20px] text-[#6b7280]"
        aria-label="Breadcrumb"
      >
        <Link href="/nasional/laporan" className="hover:text-[#1f2937]">
          Laporan
        </Link>
        <span className="px-1.5">/</span>
        <Link
          href={`/nasional/laporan/${report.id}`}
          className="hover:text-[#1f2937]"
        >
          {report.id}
        </Link>
        <span className="px-1.5">/</span>
        <span className="text-[#1f2937]">Verifikasi</span>
      </nav>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Verifikasi Laporan
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            {report.id} • {report.incidentId} {report.incidentName}
          </p>
        </div>
        <StatusPill
          status={isSuccess ? "Terverifikasi" : "Menunggu verifikasi"}
          className="self-start sm:mt-2"
        />
      </div>

      {bannerVisible && isError ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-[12px] bg-[#fef2f2] px-4 py-3 text-[#b91c1c]"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0 text-[#dc2626]" />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold leading-[20px]">
              Verifikasi ditolak: bukti belum lengkap
            </p>
            <p className="text-[12px] leading-[20px] text-[#dc2626]">
              Tambah bukti foto atau video yang menunjukkan kondisi lapangan,
              lalu simpan kembali.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Tutup notifikasi"
            className="rounded p-0.5 text-[#dc2626] hover:bg-red-100 hover:text-[#991b1b]"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : null}

      {bannerVisible && isSuccess ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-[12px] bg-[#f0fdf4] px-4 py-3 text-[#166534]"
        >
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-[#16a34a]" />
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold leading-[20px]">
              Laporan terverifikasi
            </p>
            <p className="text-[12px] leading-[20px] text-[#15803d]">
              {report.id} • Disimpan oleh Rina Anggraini, PKD Kabupaten Bandung
              • 30 Okt 2026, 09.20 WIB
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Tutup notifikasi"
            className="rounded p-0.5 text-[#16a34a] hover:bg-green-100 hover:text-[#166534]"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          {isSuccess ? (
            <SuccessCard
              label={label}
              note={note}
              file={file}
              onRemoveFile={() => setFile(null)}
            />
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-[12px] border border-[#e5e7eb] bg-white p-5 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]"
              noValidate
            >
              <h2 className="text-[16px] font-semibold leading-[24px] text-[#1f2937]">
                Verifikasi laporan {report.id}
              </h2>

              <div className="mt-4">
                <label
                  htmlFor="verify-label"
                  className="block text-[12px] font-medium leading-[20px] text-[#6b7280]"
                >
                  Label verifikasi
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="verify-label"
                    value={label}
                    onChange={(event) => setLabel(event.target.value)}
                    className="h-11 w-full appearance-none rounded-[8px] border border-[#d1d5db] bg-white px-3 pr-9 text-[13px] text-[#1f2937] outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  >
                    <option>Terverifikasi</option>
                    <option>Menunggu verifikasi</option>
                    <option>Terindikasi Duplikat</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]" />
                </div>
                <p className="mt-1.5 text-[12px] leading-[20px] text-[#6b7280]">
                  Pilih label berdasarkan hasil pemeriksaan bukti.
                </p>
              </div>

              <div className="mt-4">
                <p className="text-[12px] font-medium leading-[20px] text-[#6b7280]">
                  Bukti foto / video
                </p>
                <label
                  className={`mt-1.5 flex h-[90px] cursor-pointer items-center gap-3 rounded-[8px] border border-dashed px-4 transition ${
                    isError
                      ? "border-[#fca5a5] bg-[#fef2f2] hover:bg-[#fee2e2]"
                      : "border-[#d1d5db] bg-white hover:bg-[#f9fafb]"
                  }`}
                >
                  <input
                    ref={inputRef}
                    type="file"
                    accept="image/jpeg,image/png,video/mp4"
                    className="sr-only"
                    onChange={handleFile}
                  />
                  {isError ? (
                    <ImageUp className="size-5 shrink-0 text-[#dc2626]" />
                  ) : (
                    <ImageUp className="size-5 shrink-0 text-[#6b7280]" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block text-[13px] font-medium leading-[20px] ${
                        isError ? "text-[#b91c1c]" : "text-[#1f2937]"
                      }`}
                    >
                      {isError
                        ? "Bukti belum lengkap"
                        : "Pilih atau unggah foto / video"}
                    </span>
                    <span className="block text-[12px] leading-[20px] text-[#6b7280]">
                      JPG, PNG, MP4 • Maksimal 10 MB
                    </span>
                  </span>
                  {isError ? (
                    <RotateCw className="size-4 shrink-0 text-[#6b7280]" />
                  ) : (
                    <Plus className="size-4 shrink-0 text-[#6b7280]" />
                  )}
                </label>
                {file ? (
                  <FileRow
                    file={file}
                    onRemove={() => {
                      setFile(null);
                      if (inputRef.current) inputRef.current.value = "";
                    }}
                  />
                ) : null}
                <p
                  className={`mt-1.5 text-[12px] leading-[20px] ${
                    isError ? "text-[#dc2626]" : "text-[#6b7280]"
                  }`}
                >
                  {isError
                    ? "Wajib melengkapi bukti kondisi lapangan sebelum menyimpan."
                    : "Tampilkan kondisi kejadian tanpa data pribadi warga."}
                </p>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="verify-note"
                  className="block text-[12px] font-medium leading-[20px] text-[#6b7280]"
                >
                  Catatan
                </label>
                <textarea
                  id="verify-note"
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                  placeholder="Tambahkan hasil pemeriksaan lapangan"
                  rows={3}
                  className="mt-1.5 w-full resize-y rounded-[8px] border border-[#d1d5db] bg-white px-3 py-2 text-[13px] leading-[20px] text-[#1f2937] outline-none transition placeholder:text-[#6b7280] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                />
                <p className="mt-1.5 text-[12px] leading-[20px] text-[#6b7280]">
                  Catatan melengkapi bukti verifikasi.
                </p>
              </div>

              <button
                type="submit"
                className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-[8px] bg-brand-500 px-4 text-[13px] font-semibold text-[#1f2937] transition hover:bg-brand-600 active:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2"
              >
                <Send className="size-4" aria-hidden />
                Simpan verifikasi
              </button>
            </form>
          )}
        </div>

        <div className="min-w-0">
          <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[15px] font-semibold leading-[24px] text-[#1f2937]">
              Ringkasan laporan
            </h2>
            <p className="mt-3 text-[13px] font-semibold leading-[20px] text-[#1f2937]">
              {report.id} • {report.incidentName}
            </p>
            <p className="text-[12px] leading-[20px] text-[#6b7280]">
              {report.incidentId} • {street}
              <br />
              {city?.replace("Kab.", "Kabupaten")}
            </p>

            <div className="mt-4 flex flex-col gap-1">
              <p className="text-[13px] font-semibold leading-[20px] text-[#1f2937]">
                {formatTerdampak(report)} terdampak
              </p>
              {report.perluEvakuasi ? (
                <p className="text-[13px] font-semibold leading-[20px] text-[#1f2937]">
                  {report.perluEvakuasi} jiwa memerlukan evakuasi
                </p>
              ) : null}
              <p className="text-[13px] leading-[20px] text-[#1f2937]">
                {report.kondisi.charAt(0).toUpperCase() + report.kondisi.slice(1)}
              </p>
            </div>

            <Image
              src="/assets/nasional/laporan-banjir.jpg"
              alt={`Foto laporan ${report.id}`}
              width={1244}
              height={308}
              className="mt-4 h-[120px] w-full rounded-[8px] object-cover"
            />
            <p className="mt-2 text-[12px] leading-[20px] text-[#6b7280]">
              Masuk: {report.ringkasanMasuk}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

function FileRow({
  file,
  onRemove,
}: {
  file: UploadedFile;
  onRemove: () => void;
}) {
  return (
    <div className="mt-2 flex items-center gap-3 rounded-[8px] border border-[#e5e7eb] bg-white p-3">
      <Image
        src="/assets/nasional/laporan-banjir.jpg"
        alt=""
        width={88}
        height={64}
        className="h-16 w-20 shrink-0 rounded-[4px] object-cover"
      />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] font-medium leading-[20px] text-[#1f2937]">
          {file.name}
        </p>
        <p className="text-[12px] leading-[20px] text-[#6b7280]">
          {formatSize(file.size)} • Berhasil diunggah
        </p>
      </div>
      <button
        type="button"
        onClick={onRemove}
        aria-label="Hapus bukti"
        className="rounded p-1 text-[#6b7280] hover:bg-[#f9fafb] hover:text-[#1f2937]"
      >
        <X className="size-4" />
      </button>
    </div>
  );
}

function SuccessCard({
  label,
  note,
  file,
  onRemoveFile,
}: {
  label: string;
  note: string;
  file: UploadedFile | null;
  onRemoveFile: () => void;
}) {
  return (
    <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-5 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
      <h2 className="text-[16px] font-semibold leading-[24px] text-[#1f2937]">
        Hasil verifikasi tersimpan
      </h2>

      <div className="mt-4">
        <p className="text-[12px] font-medium leading-[20px] text-[#6b7280]">
          Label verifikasi
        </p>
        <div className="mt-1.5 flex h-11 items-center justify-between rounded-[8px] border border-[#e5e7eb] bg-[#f9fafb] px-3 text-[13px] text-[#6b7280]">
          {label}
          <ChevronDown className="size-4 text-[#6b7280]" aria-hidden />
        </div>
        <p className="mt-1.5 text-[12px] leading-[20px] text-[#6b7280]">
          Label tersimpan pada riwayat laporan.
        </p>
      </div>

      <div className="mt-4">
        <p className="text-[12px] font-medium leading-[20px] text-[#6b7280]">
          Bukti foto / video
        </p>
        {file ? <FileRow file={file} onRemove={onRemoveFile} /> : null}
        <p className="mt-1.5 text-[12px] leading-[20px] text-[#6b7280]">
          Bukti kondisi lapangan tersimpan.
        </p>
      </div>

      <div className="mt-4">
        <p className="text-[12px] font-medium leading-[20px] text-[#6b7280]">
          Catatan
        </p>
        <div className="mt-1.5 min-h-[76px] rounded-[8px] border border-[#e5e7eb] bg-[#f9fafb] px-3 py-2 text-[13px] leading-[20px] text-[#1f2937]">
          {note || DEFAULT_NOTE}
        </div>
        <p className="mt-1.5 text-[12px] leading-[20px] text-[#6b7280]">
          Catatan tersimpan.
        </p>
      </div>

      <p className="mt-4 text-[12px] font-medium leading-[20px] text-[#16a34a]">
        Tersimpan • 30 Okt 2026, 09.20 WIB
      </p>
    </section>
  );
}

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }

  const mb = bytes / (1024 * 1024);
  return `${mb.toFixed(1).replace(".", ",")} MB`;
}
