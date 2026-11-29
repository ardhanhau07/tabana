"use client";

import Link from "next/link";
import { Check, Info, Send } from "lucide-react";
import { LencanaSiaga } from "./lencana-siaga";

const TIMELINE = [
  {
    id: "1",
    badge: "Keputusan terakhir · Masih berlaku",
    title: "Siaga 4 → Siaga 3 · Peningkatan",
    time: "30 Okt 2026 · 08.30 WIB",
    official: "Aditya Pranata · Pejabat Pusat Komando",
    reason:
      "Alasan: Hujan berlanjut; air mencapai 60 cm dan mulai memasuki rumah warga.",
  },
  {
    id: "2",
    title: "Siaga 3 → Siaga 4 · Penurunan",
    time: "29 Okt 2026 · 18.00 WIB",
    official: "Maya Kusumawardani · Pejabat Pusat Komando",
    reason:
      "Alasan: Air surut ke 20 cm, akses desa kembali terbuka dan evakuasi awal selesai.",
  },
  {
    id: "3",
    title: "Siaga 4 → Siaga 3 · Peningkatan",
    time: "29 Okt 2026 · 10.00 WIB",
    official: "Maya Kusumawardani · Pejabat Pusat Komando",
    reason:
      "Alasan: Luapan Citarum menggenangi RW 05; kesiapsiagaan dan pemantauan diperketat.",
  },
];

export function RiwayatStatusContent() {
  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <p className="text-[12px] leading-none text-[#6b7280]">
            Status Bahaya / KJ-018 / Riwayat
          </p>
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Riwayat status eskalasi
          </h1>
          <p className="text-[13px] leading-[20px] text-[#f97316]">
            KJ-018 · Banjir Dayeuhkolot, Kabupaten Bandung · Jejak keputusan
            resmi.
          </p>
        </div>

        <Link
          href="/nasional/antrean-eskalasi/ESK-026"
          className="inline-flex h-[40px] w-fit shrink-0 items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
        >
          Kembali ke dokumen
        </Link>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        {/* Left column */}
        <div className="flex w-full flex-col gap-4 xl:w-[720px] xl:shrink-0">
          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Linimasa keputusan resmi
            </h2>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Terbaru terlebih dahulu · 3 perubahan tercatat · Seluruh waktu
              dalam WIB
            </p>

            <div className="flex flex-col gap-2 pt-1">
              {TIMELINE.map((item) => (
                <div key={item.id} className="flex flex-col items-start gap-2">
                  {item.badge ? (
                    <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f0fdf4] px-2.5 text-[12px] font-medium text-[#16a34a]">
                      <span className="size-[5px] rounded-full bg-[#16a34a]" />
                      {item.badge}
                    </span>
                  ) : null}

                  <div className="flex w-full items-start gap-4">
                    <div className="flex w-[28px] shrink-0 flex-col items-center">
                      <span className="flex size-[28px] items-center justify-center rounded-full bg-[#16a34a] text-white">
                        <Check className="size-4 stroke-[2.5]" />
                      </span>
                      <span className="h-[45px] w-[2px] bg-[#16a34a]" />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col gap-1.5 pb-6 pt-[3px]">
                      <p className="text-[14px] font-semibold leading-none text-[#1f2937]">
                        {item.title}
                      </p>
                      <div className="text-[13px] leading-[1.6] text-[#6b7280]">
                        <p>{item.time}</p>
                        <p>{item.official}</p>
                        <p>{item.reason}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Setiap perubahan mencatat status sebelumnya, status baru, alasan,
            pejabat, dan waktu. Dokumen yang masih ditinjau tidak dimasukkan
            sebagai keputusan.
          </p>
        </div>

        {/* Right column */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Status resmi saat ini
            </h2>
            <div className="flex items-center gap-3">
              <LencanaSiaga tingkat="Siaga 3" />
              <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f0fdf4] px-2.5 text-[12px] font-medium text-[#16a34a]">
                <span className="size-[5px] rounded-full bg-[#16a34a]" />
                Resmi
              </span>
            </div>
            <p className="text-[14px] leading-[20px] text-[#1f2937]">
              30 Oktober 2026 · 08.30 WIB
            </p>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Ditetapkan oleh Aditya Pranata berdasarkan kondisi lapangan saat
              itu.
            </p>
          </section>

          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Usulan yang belum diputuskan
            </h2>

            <span className="inline-flex h-[28px] w-fit items-center gap-1.5 rounded-full bg-[#eff6ff] px-2.5 text-[12px] font-medium text-[#2563eb]">
              <span className="size-[5px] rounded-full bg-[#2563eb]" />
              ESK-026 · Menunggu tinjauan
            </span>

            <div className="flex items-center gap-3">
              <LencanaSiaga tingkat="Siaga 3" />
              <span className="text-[12px] text-black">→</span>
              <LencanaSiaga tingkat="Siaga 2" />
            </div>

            <p className="text-[13px] leading-[20px] text-[#1f2937]">
              Saran AI: Siaga 2. Air naik 20 cm / 30 menit, 42 warga perlu
              evakuasi dan kapasitas daerah kurang.
            </p>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              Dikirim Rina Anggraini · PKD Kabupaten Bandung · 30 Okt, 09.45
              WIB.
            </p>

            <div className="flex items-start gap-3 rounded-[8px] bg-[#eff6ff] p-4">
              <Info className="size-5 shrink-0 text-[#2563eb]" />
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <p className="text-[14px] font-semibold leading-none text-[#2563eb]">
                  Belum menjadi keputusan
                </p>
                <p className="text-[13px] leading-[20px] text-[#1f2937]">
                  Usulan ini tidak ditampilkan sebagai status yang telah
                  berlaku.
                </p>
              </div>
            </div>

            <div className="pt-1">
              <Link
                href="/nasional/status-bahaya/penetapan"
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-[8px] bg-[#f97316] px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-[#ea580c]"
              >
                <Send className="size-[18px]" />
                Tinjau ESK-026
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
