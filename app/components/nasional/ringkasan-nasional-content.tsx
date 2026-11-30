"use client";

import Link from "next/link";
import { LencanaSiaga, type SiagaLevel } from "./lencana-siaga";

interface MapPinItem {
  label: string;
  left: string;
  top: string;
  pinSrc: string;
}

const MAP_PINS: MapPinItem[] = [
  {
    label: "Aceh",
    left: "left-[39px]",
    top: "top-[18px]",
    pinSrc: "/assets/nasional/pin-siaga2.svg",
  },
  {
    label: "Sumbar",
    left: "left-[102px]",
    top: "top-[76px]",
    pinSrc: "/assets/nasional/pin-siaga2.svg",
  },
  {
    label: "Jabar",
    left: "left-[193px]",
    top: "top-[154px]",
    pinSrc: "/assets/nasional/pin-siaga3.svg",
  },
  {
    label: "Jateng",
    left: "left-[269px]",
    top: "top-[162px]",
    pinSrc: "/assets/nasional/pin-siaga2.svg",
  },
  {
    label: "Kalsel",
    left: "left-[295px]",
    top: "top-[92px]",
    pinSrc: "/assets/nasional/pin-siaga3.svg",
  },
  {
    label: "Sulsel",
    left: "left-[371px]",
    top: "top-[98px]",
    pinSrc: "/assets/nasional/pin-siaga4.svg",
  },
  {
    label: "Maluku",
    left: "left-[473px]",
    top: "top-[95px]",
    pinSrc: "/assets/nasional/pin-siaga4.svg",
  },
  {
    label: "Papua",
    left: "left-[631px]",
    top: "top-[130px]",
    pinSrc: "/assets/nasional/pin-siaga4.svg",
  },
];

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
  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Ringkasan nasional
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Situasi terkini lintas wilayah dan dokumen yang membutuhkan
            keputusan nasional.
          </p>
        </div>
        <span className="inline-flex h-[28px] w-fit shrink-0 items-center rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
          30 Okt 2026 · 09.50 WIB
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#1f2937] bg-[#a5a6f6] p-4 text-[#1f2937]">
          <p className="text-[13px] leading-[20px]">Kejadian aktif</p>
          <p className="text-[28px] font-semibold leading-[36px]">24</p>
          <p className="text-[13px] leading-[20px]">Tersebar di 12 provinsi</p>
        </div>

        <div className="flex h-[104px] flex-col gap-1 rounded-[12px] border border-[#e5e7eb] bg-[#f0fdf4] p-4">
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Eskalasi menunggu
          </p>
          <p className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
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
          <p className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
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
          <p className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            2.486
          </p>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Agregat 24 kejadian aktif
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        <section className="flex w-full flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)] xl:w-[744px] xl:shrink-0">
          <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
            Sebaran kejadian nasional
          </h2>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Pratinjau 8 dari 12 provinsi · 24 kejadian aktif secara nasional
          </p>

          <div className="overflow-x-auto rounded-[8px] bg-[#dcecf5]">
            <div className="relative h-[254px] w-[712px] overflow-hidden rounded-[8px] bg-[#dcecf5]">
              <div className="absolute left-[16px] top-[8px] h-[224px] w-[680px]">
                <img
                  alt="Peta Kepulauan Indonesia"
                  className="block max-w-none"
                  src="/assets/nasional/kepulauan-indonesia.svg"
                />
              </div>

              <div className="absolute left-[252px] top-[32px] h-[83px] w-[56px]">
                <div className="absolute inset-[-0.2%_-0.2%_-0.39%_-0.33%]">
                  <img
                    alt=""
                    className="block max-w-none"
                    src="/assets/nasional/batas-provinsi.svg"
                  />
                </div>
              </div>

              <div className="absolute left-[167px] top-[171px] h-[24px] w-[132px]">
                <div className="absolute inset-[-3.06%_-0.14%_-3.03%_-0.11%]">
                  <img
                    alt=""
                    className="block max-w-none"
                    src="/assets/nasional/jalan-lintas-jawa.svg"
                  />
                </div>
              </div>

              <p className="absolute left-[62px] top-[67px] text-[9px] text-[#849380]">
                SUMATRA
              </p>
              <p className="absolute left-[250px] top-[44px] text-[9px] text-[#849380]">
                KALIMANTAN
              </p>
              <p className="absolute left-[550px] top-[111px] text-[9px] text-[#849380]">
                PAPUA
              </p>
              <p className="absolute left-[205px] top-[153px] text-[11px] italic text-[#7693a0]">
                Laut Jawa
              </p>
              <p className="absolute left-[444px] top-[51px] text-[11px] italic text-[#7693a0]">
                Laut Sulawesi
              </p>

              {MAP_PINS.map((pin) => (
                <div
                  key={pin.label}
                  className={`absolute flex flex-col items-center gap-px ${pin.left} ${pin.top}`}
                >
                  <div className="relative flex h-[29px] w-[24px] flex-col items-center">
                    <div className="relative h-[27px] w-[22px]">
                      <div className="absolute inset-[-11.11%_-18.18%_-18.52%_-18.18%]">
                        <img
                          alt=""
                          className="block max-w-none"
                          src={pin.pinSrc}
                        />
                      </div>
                    </div>
                    <div className="absolute left-[5px] top-[5px] flex size-[14px] items-center justify-center rounded-[7px] bg-white">
                      <div className="relative size-[8.5px]">
                        <img
                          alt=""
                          className="block max-w-none"
                          src="/assets/nasional/waves.svg"
                        />
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] font-semibold leading-none text-[#1f2937]">
                    {pin.label}
                  </p>
                </div>
              ))}

              <div className="absolute bottom-[8px] left-[12px] flex items-center gap-1.5 rounded-[6px] bg-white p-1.5 text-[10px] leading-none">
                <span className="font-semibold text-[#1f2937]">Indonesia</span>
                <span className="text-[#6b7280]">
                  / Peta wilayah ilustratif
                </span>
              </div>

              <div className="absolute right-[12px] top-[12px] flex flex-col items-center gap-2.5 rounded-[4px] bg-white p-1.5 text-[18px] leading-none text-black">
                <span>+</span>
                <span>−</span>
              </div>

              <div className="absolute bottom-[8px] right-[12px]">
                <p className="whitespace-pre text-[9px] leading-none text-[#6b7280]">
                  {"━━━━  500 km"}
                </p>
              </div>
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
          <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
            Status Siaga per wilayah
          </h2>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Pratinjau 6 dari 12 provinsi aktif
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

      <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
        <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
          Perlu tinjauan nasional
        </h2>
        <p className="text-[13px] leading-[20px] text-[#6b7280]">
          Pratinjau 2 dari 12 dokumen menunggu · Saran AI tidak mengubah status
          resmi
        </p>

        <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
          {PERLU_TINJAUAN.map((doc) => (
            <div
              key={doc.id}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-[11px] leading-none text-[#6b7280]">
                  {doc.meta}
                </p>
                <p className="text-[14px] font-semibold leading-none text-[#1f2937]">
                  {doc.title}
                </p>
                <p className="text-[13px] leading-[20px] text-[#6b7280]">
                  {doc.detail}
                </p>
              </div>
              <Link
                href={doc.href}
                className="inline-flex h-[40px] shrink-0 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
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
