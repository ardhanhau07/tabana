"use client";

import Link from "next/link";
import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { OsmMap } from "@/app/components/pkd/osm-map";
import { LencanaSiaga, type SiagaLevel } from "./lencana-siaga";
import {
  NATIONAL_MAP_CENTER,
  NATIONAL_MAP_MARKERS,
} from "@/app/lib/government";

const WILAYAH_SIAGA: { name: string; count: string; siaga: SiagaLevel }[] = [
  { name: "Aceh", count: "3 kejadian", siaga: "Siaga 2" },
  { name: "Sumatera Barat", count: "2 kejadian", siaga: "Siaga 2" },
  { name: "Jawa Tengah", count: "3 kejadian", siaga: "Siaga 2" },
  { name: "Jawa Barat", count: "4 kejadian", siaga: "Siaga 3" },
  { name: "Kalimantan Selatan", count: "2 kejadian", siaga: "Siaga 3" },
  { name: "Sulawesi Selatan", count: "2 kejadian", siaga: "Siaga 4" },
];

const PERLU_TINJAUAN = [
  {
    id: "ESK-026",
    meta: "ESK-026 · Kab. Bandung",
    title: "KJ-018 · Banjir Dayeuhkolot",
    detail: "186 jiwa · 42 perlu evakuasi",
    href: "/nasional/antrean-eskalasi/ESK-026",
  },
  {
    id: "ESK-025",
    meta: "ESK-025 · Kab. Pesisir Selatan",
    title: "KJ-041 · Banjir Batang Kapas",
    detail: "320 jiwa · Akses desa terputus",
    href: "/nasional/antrean-eskalasi/ESK-026",
  },
];

export function RingkasanNasionalContent() {
  const [mapZoom, setMapZoom] = useState(4);

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-[28px] leading-[36px] font-semibold text-[#1f2937]">
            Ringkasan nasional
          </h1>
        </div>
        <span className="inline-flex h-[28px] w-fit shrink-0 items-center rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
          30 Okt 2026 · 09.50 WIB
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#1f2937] bg-[#a5a6f6] p-4 text-[#1f2937]">
          <p className="text-[13px] leading-[20px]">Kejadian aktif</p>
          <p className="text-[28px] leading-[36px] font-semibold">24</p>
          <p className="text-[13px] leading-[20px]">Tersebar di 12 provinsi</p>
        </div>

        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-[#f0fdf4] p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Eskalasi menunggu
          </p>
          <p className="text-[28px] leading-[36px] font-semibold text-[#1f2937]">
            12
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Dokumen menunggu tinjauan
          </p>
        </div>

        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-[#ffedd5] p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Wilayah Siaga 2
          </p>
          <p className="text-[28px] leading-[36px] font-semibold text-[#1f2937]">
            3
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Status resmi tertinggi saat ini
          </p>
        </div>

        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-[#e5e7eb] p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Warga terdampak
          </p>
          <p className="text-[28px] leading-[36px] font-semibold text-[#1f2937]">
            2.486
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Agregat 24 kejadian aktif
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        <section className="flex w-full flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)] xl:w-[744px] xl:shrink-0">
          <h2 className="text-[16px] leading-none font-semibold text-[#1f2937]">
            Sebaran kejadian nasional
          </h2>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Pratinjau 8 dari 12 provinsi · 24 kejadian aktif secara nasional
          </p>

          <div className="relative h-[254px] overflow-hidden rounded-[8px] border border-[#e5e7eb]">
            <OsmMap
              center={NATIONAL_MAP_CENTER}
              zoom={mapZoom}
              markers={NATIONAL_MAP_MARKERS}
              showMarkerLabels
              className="size-full"
            />
            <div className="absolute top-3 right-3 flex flex-col overflow-hidden rounded-[6px] border border-gray-300 bg-white shadow-sm">
              <button
                type="button"
                aria-label="Perbesar peta"
                onClick={() => setMapZoom((zoom) => Math.min(7, zoom + 1))}
                disabled={mapZoom >= 7}
                className="flex size-8 items-center justify-center border-b border-gray-200 text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus className="size-4" />
              </button>
              <button
                type="button"
                aria-label="Perkecil peta"
                onClick={() => setMapZoom((zoom) => Math.max(3, zoom - 1))}
                disabled={mapZoom <= 3}
                className="flex size-8 items-center justify-center text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus className="size-4" />
              </button>
            </div>
            <div className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-[6px] bg-white/90 px-2 py-1 text-[10px] leading-none">
              <span className="font-semibold text-[#1f2937]">Indonesia</span>
              <span className="text-[#6b7280]">/ OpenStreetMap</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <span className="text-[11px] text-[#6b7280]">Status resmi</span>
            <LencanaSiaga tingkat="Siaga 1" />
            <LencanaSiaga tingkat="Siaga 2" />
            <LencanaSiaga tingkat="Siaga 3" />
            <LencanaSiaga tingkat="Siaga 4" />
          </div>
        </section>

        <section className="flex min-w-0 flex-1 flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
          <h2 className="text-[16px] leading-none font-semibold text-[#1f2937]">
            Status Siaga per wilayah
          </h2>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            6 dari 12 provinsi aktif
          </p>

          <div className="flex flex-col gap-2.5 pt-1">
            {WILAYAH_SIAGA.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex flex-col gap-0.5 leading-none">
                  <p className="text-[13px] font-semibold text-[#1f2937]">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-[#6b7280]">{item.count}</p>
                </div>
                <LencanaSiaga tingkat={item.siaga} />
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="flex flex-col gap-3 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
        <div className="flex items-center justify-between">
          <h2 className="text-[16px] leading-snug font-semibold text-[#1f2937]">
            Perlu tinjauan nasional
          </h2>
          <span className="text-[12px] font-medium text-[#6b7280]">
            {PERLU_TINJAUAN.length} item
          </span>
        </div>

        <div className="divide-y divide-[#f3f4f6] border-t border-[#f3f4f6]">
          {PERLU_TINJAUAN.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between gap-4 py-3 first:pt-3.5 last:pb-1"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="truncate text-[14px] leading-snug font-semibold text-[#1f2937]">
                  {doc.title}
                </p>
                <p className="truncate text-[11.5px] leading-normal text-[#6b7280]">
                  {doc.meta}
                </p>
                <p className="text-[13px] leading-[18px] text-[#4b5563]">
                  {doc.detail}
                </p>
              </div>

              <Link
                href={doc.href}
                className="inline-flex h-[38px] shrink-0 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[13.5px] font-semibold text-[#1f2937] transition hover:border-[#d1d5db] hover:bg-[#f9fafb] focus-visible:ring-2 focus-visible:ring-[#1f2937]/20 focus-visible:outline-none active:scale-[0.99]"
              >
                Tinjau
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
