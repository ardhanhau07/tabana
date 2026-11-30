"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, Send } from "lucide-react";

interface DokumenMasuk {
  id: string;
  incidentId: string;
  title: string;
  region: string;
  affected: string;
  status: string;
  time: string;
  sender: string;
  pkd: string;
  aiSummary: string;
}

const DOKUMEN_MASUK: DokumenMasuk[] = [
  {
    id: "ESK-026",
    incidentId: "KJ-018",
    title: "Banjir Dayeuhkolot",
    region: "Kab. Bandung",
    affected: "186 jiwa",
    status: "Menunggu tinjauan",
    time: "09.45",
    sender: "Rina Anggraini",
    pkd: "PKD Kabupaten Bandung",
    aiSummary:
      "Saran AI: Siaga 2 · Status resmi KJ-018 masih Siaga 3. Belum diputuskan.",
  },
  {
    id: "ESK-025",
    incidentId: "KJ-041",
    title: "Banjir Batang Kapas",
    region: "Pesisir Selatan",
    affected: "320 jiwa",
    status: "Menunggu tinjauan",
    time: "09.38",
    sender: "Hendra Wijaya",
    pkd: "PKD Kabupaten Pesisir Selatan",
    aiSummary:
      "Saran AI: Siaga 2 · Status resmi KJ-041 masih Siaga 3. Belum diputuskan.",
  },
  {
    id: "ESK-024",
    incidentId: "KJ-038",
    title: "Banjir Demak",
    region: "Kab. Demak",
    affected: "245 jiwa",
    status: "Menunggu tinjauan",
    time: "09.30",
    sender: "Siti Aminah",
    pkd: "PKD Kabupaten Demak",
    aiSummary:
      "Saran AI: Siaga 2 · Status resmi KJ-038 masih Siaga 3. Belum diputuskan.",
  },
  {
    id: "ESK-023",
    incidentId: "KJ-034",
    title: "Banjir Aceh Utara",
    region: "Aceh Utara",
    affected: "412 jiwa",
    status: "Menunggu tinjauan",
    time: "09.22",
    sender: "Teuku Firmansyah",
    pkd: "PKD Kabupaten Aceh Utara",
    aiSummary:
      "Saran AI: Siaga 2 · Status resmi KJ-034 masih Siaga 3. Belum diputuskan.",
  },
];

export function AntreanEskalasiContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedId, setSelectedId] = useState("ESK-026");

  const filteredDocs = DOKUMEN_MASUK.filter((doc) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      doc.id.toLowerCase().includes(q) ||
      doc.incidentId.toLowerCase().includes(q) ||
      doc.title.toLowerCase().includes(q) ||
      doc.region.toLowerCase().includes(q)
    );
  });

  const selectedDoc =
    DOKUMEN_MASUK.find((doc) => doc.id === selectedId) ?? DOKUMEN_MASUK[0];

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
          Antrean dokumen eskalasi
        </h1>
        <p className="text-[13px] leading-[20px] text-[#6b7280]">
          Tinjau pengajuan PKD sebelum menetapkan perubahan status bahaya.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#eff6ff] px-2.5 text-[12px] font-medium text-[#2563eb]">
          <span className="size-[5px] rounded-full bg-[#2563eb]" />
          12 menunggu tinjauan
        </span>
        <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#ffedd5] px-2.5 text-[12px] font-medium text-[#9a3412]">
          <span className="size-[5px] rounded-full bg-[#9a3412]" />
          9 usulan peningkatan
        </span>
        <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
          <span className="size-[5px] rounded-full bg-[#6b7280]" />
          3 usulan penurunan
        </span>
      </div>

      <div className="rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-[390px]">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-[18px] -translate-y-1/2 text-[#6b7280]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ID dokumen, kejadian, atau wilayah"
              className="h-[38px] w-full rounded-[8px] bg-[#f9fafb] pl-9 pr-3 text-[13px] text-[#1f2937] outline-none placeholder:text-[#6b7280] focus:ring-2 focus:ring-brand-500/20"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
              <span className="size-[5px] rounded-full bg-[#6b7280]" />
              Seluruh wilayah
            </span>
            <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#eff6ff] px-2.5 text-[12px] font-medium text-[#2563eb]">
              <span className="size-[5px] rounded-full bg-[#2563eb]" />
              Menunggu tinjauan
            </span>
            <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
              <span className="size-[5px] rounded-full bg-[#6b7280]" />
              Terbaru ↓
            </span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
        <div className="flex flex-col gap-1 p-4">
          <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
            Dokumen masuk
          </h2>
          <p className="text-[12px] leading-none text-[#6b7280]">
            Pratinjau 4 dari 12 dokumen · 30 Oktober 2026 · Waktu masuk dalam
            WIB
          </p>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[720px]">
            <div className="flex h-[36px] items-center gap-3 bg-[#f9fafb] px-4 text-[12px] text-[#6b7280]">
              <p className="min-w-0 flex-1">Kejadian / ID dokumen</p>
              <p className="w-[160px] shrink-0">Wilayah asal</p>
              <p className="w-[85px] shrink-0">Terdampak</p>
              <p className="w-[185px] shrink-0">Status dokumen</p>
              <p className="w-[55px] shrink-0">Masuk</p>
            </div>

            {filteredDocs.map((doc) => {
              const isSelected = doc.id === selectedDoc.id;
              return (
                <div
                  key={doc.id}
                  onClick={() => setSelectedId(doc.id)}
                  className={`flex h-[64px] cursor-pointer items-center gap-3 border-t border-[#e5e7eb] px-4 transition ${
                    isSelected ? "bg-orange-50/40" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-1 leading-none">
                    <p className="text-[13px] text-[#1f2937]">{doc.title}</p>
                    <p className="text-[11px] text-[#6b7280]">
                      {doc.id} · {doc.incidentId}
                    </p>
                  </div>

                  <p className="w-[160px] shrink-0 text-[13px] text-[#6b7280]">
                    {doc.region}
                  </p>

                  <div className="w-[85px] shrink-0">
                    <span className="inline-flex h-[28px] items-center rounded-full bg-white px-2.5 text-[13px] font-medium text-[#1f2937]">
                      {doc.affected}
                    </span>
                  </div>

                  <div className="w-[185px] shrink-0">
                    <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#eff6ff] px-2.5 text-[13px] font-medium text-[#2563eb]">
                      <span className="size-1.5 rounded-full bg-[#2563eb]" />
                      {doc.status}
                    </span>
                  </div>

                  <p className="w-[55px] shrink-0 text-[13px] text-[#6b7280]">
                    {doc.time}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] leading-[20px] text-[#6b7280]">
          Menampilkan 1–4 dari 12 dokumen
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
          >
            Sebelumnya
          </button>
          <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#ffedd5] px-2.5 text-[12px] font-medium text-[#9a3412]">
            <span className="size-[5px] rounded-full bg-[#9a3412]" />
            1 / 3
          </span>
          <button
            type="button"
            className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
          >
            Berikutnya
          </button>
        </div>
      </div>

      <div className="rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <p className="text-[14px] font-semibold leading-none text-[#1f2937]">
              {selectedDoc.id} · {selectedDoc.pkd} · {selectedDoc.sender}
            </p>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              {selectedDoc.aiSummary}
            </p>
          </div>
          <Link
            href={`/nasional/antrean-eskalasi/${selectedDoc.id}`}
            className="inline-flex h-[40px] shrink-0 items-center justify-center gap-2 rounded-[8px] bg-[#f97316] px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-[#ea580c]"
          >
            <Send className="size-[18px]" />
            Buka detail dokumen
          </Link>
        </div>
      </div>
    </div>
  );
}
