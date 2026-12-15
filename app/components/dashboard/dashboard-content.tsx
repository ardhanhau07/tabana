import Link from "next/link";
import {
  ClipboardCheck,
  ClipboardList,
  House,
  Send,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Users,
} from "lucide-react";
import { PKD_INCIDENTS } from "@/app/lib/pkd";
import { OsmMap, type MapMarker } from "@/app/components/pkd/osm-map";
import { PriorityPill } from "@/app/components/pkd/ui";

const SUMMARY = [
  {
    label: "Laporan baru",
    value: "24",
    detail: "Hari ini, sejak 00.00",
    icon: ClipboardList,
  },
  {
    label: "Menunggu verifikasi",
    value: "3",
    detail: "Dari 24 laporan baru",
    icon: ClipboardCheck,
  },
  {
    label: "Kejadian aktif",
    value: "4",
    detail: "1 kritis • 1 tinggi",
    icon: TriangleAlert,
  },
  {
    label: "Tugas berjalan",
    value: "8",
    detail: "5 ditampilkan di pantauan",
    icon: Users,
  },
  {
    label: "Tempat evakuasi penuh",
    value: "1/4",
    detail: "Cangkuang Wetan",
    icon: House,
  },
];

const MARKERS: MapMarker[] = [
  {
    lat: -7.1724,
    lon: 107.5712,
    label: "KJ-017 Longsor Pangalengan • Kritis",
    color: "#dc2626",
    icon: "incident",
  },
  {
    lat: -6.9776,
    lon: 107.6175,
    label: "KJ-018 Banjir Dayeuhkolot • Tinggi",
    color: "#f97316",
    icon: "incident",
  },
  {
    lat: -7.0062,
    lon: 107.6034,
    label: "KJ-019 Banjir Baleendah • Sedang",
    color: "#f59e0b",
    icon: "incident",
  },
  {
    lat: -7.0116,
    lon: 107.5186,
    label: "KJ-020 Pohon tumbang Soreang • Rendah",
    color: "#16a34a",
    icon: "incident",
  },
];

const LEGEND = [
  { label: "Rendah", className: "bg-green-50 text-green-700" },
  { label: "Sedang", className: "bg-amber-50 text-amber-700" },
  { label: "Tinggi", className: "bg-orange-50 text-orange-700" },
  { label: "Kritis", className: "bg-red-50 text-red-700" },
];

export function DashboardContent() {
  const priorityIncidents = PKD_INCIDENTS.slice(0, 3);

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            Ringkasan operasi
          </h1>
        </div>
        <Link
          href="/penugasan"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-[8px] bg-brand-500 px-4 text-[13px] font-semibold text-white transition hover:bg-brand-600"
        >
          <Send className="size-4" aria-hidden />
          Buat penugasan
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {SUMMARY.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-[12px] border border-[#e5e7eb] bg-white p-4"
            >
              <div className="flex min-h-8 items-start justify-between gap-2">
                <p className="text-[12px] leading-4 text-[#6b7280]">
                  {item.label}
                </p>
                <Icon className="mt-0.5 size-4 shrink-0 text-[#9ca3af]" aria-hidden />
              </div>
              <p className="mt-1 text-[24px] font-bold leading-[32px] text-[#1f2937]">
                {item.value}
              </p>
              <p className="mt-0.5 text-[11px] leading-4 text-[#6b7280]">
                {item.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-4">
          <div>
            <h2 className="text-[15px] font-semibold leading-[22px] text-[#1f2937]">
              Peta situasi
            </h2>
            <p className="mt-0.5 text-[12px] leading-[18px] text-[#6b7280]">
              4 kejadian aktif • 2 prioritas tinggi yang telah ditetapkan PKD
            </p>
          </div>

          <OsmMap
            center={{ lat: -7.055, lon: 107.588 }}
            zoom={10}
            markers={MARKERS}
            className="mt-3 h-[230px] w-full rounded-[8px] border border-[#e5e7eb]"
          />

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-medium text-[#6b7280]">
              Legenda:
            </span>
            {LEGEND.map((item) => (
              <span
                key={item.label}
                className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${item.className}`}
              >
                <span className="size-1.5 rounded-full bg-current" />
                {item.label}
              </span>
            ))}
            <span className="ml-auto text-[10px] text-[#9ca3af]">
              Peta OpenStreetMap • posisi ilustratif
            </span>
          </div>
        </section>

        <div className="flex min-w-0 flex-col gap-3">
          <section className="rounded-[12px] border border-brand-300 bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <div className="flex items-center gap-1.5">
              <Sparkles className="size-4 text-brand-600" aria-hidden />
              <h2 className="text-[14px] font-semibold text-[#1f2937]">
                Rekomendasi AI
              </h2>
              <span className="rounded bg-brand-100 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-[#9a3412]">
                AI
              </span>
            </div>
            <p className="mt-2.5 text-[13px] font-semibold leading-[20px] text-[#1f2937]">
              Tinjau usulan Kritis untuk KJ-017
            </p>
            <p className="mt-1.5 text-[12px] leading-[19px] text-[#6b7280]">
              Air 80–120 cm, 42 warga belum dievakuasi dan akses utama terputus.
            </p>
            <p className="mt-2 text-[11px] leading-[18px] text-[#6b7280]">
              Dasar: LP-0241 &amp; LP-0243 • Terverifikasi 09.20
            </p>
          </section>

          <section className="rounded-[12px] border border-[#e5e7eb] bg-white p-4">
            <div className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
              <p className="text-[12px] leading-[19px] text-[#6b7280]">
                <span className="font-semibold text-[#1f2937]">
                  3 laporan perlu verifikasi.
                </span>{" "}
                Usulan ini belum mengubah prioritas atau mengirim petugas.
              </p>
            </div>
            <Link
              href="/prioritas"
              className="mt-3 inline-flex h-9 items-center justify-center rounded-[8px] border border-[#d1d5db] bg-white px-3 text-[12px] font-semibold text-[#1f2937] transition hover:bg-[#f9fafb]"
            >
              Tinjau rekomendasi
            </Link>
          </section>
        </div>
      </div>

      <section className="rounded-[12px] border border-[#e5e7eb] bg-white">
        <div className="px-4 pb-2 pt-4">
          <h2 className="text-[15px] font-semibold leading-[22px] text-[#1f2937]">
            Kejadian prioritas terbaru
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left">
            <thead>
              <tr className="bg-[#f9fafb] text-[11px] text-[#6b7280]">
                <th className="px-4 py-2 font-normal">Kejadian</th>
                <th className="px-4 py-2 font-normal">Lokasi</th>
                <th className="w-[130px] px-4 py-2 font-normal">Terdampak</th>
                <th className="w-[120px] px-4 py-2 font-normal">Prioritas</th>
                <th className="px-4 py-2 font-normal">Kondisi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {priorityIncidents.map((incident) => (
                <tr
                  key={incident.id}
                  className="text-[12px] text-[#1f2937] transition hover:bg-[#f9fafb]"
                >
                  <td className="px-4 py-2.5">
                    <Link
                      href={`/kejadian/${incident.id}`}
                      className="font-medium hover:text-brand-700"
                    >
                      {incident.id} • {incident.name}
                    </Link>
                  </td>
                  <td className="px-4 py-2.5 text-[#6b7280]">
                    {incident.location}
                  </td>
                  <td className="px-4 py-2.5 text-[#6b7280]">
                    {incident.affected} jiwa
                  </td>
                  <td className="px-4 py-2.5">
                    <PriorityPill priority={incident.priority} />
                  </td>
                  <td className="px-4 py-2.5 text-[#6b7280]">
                    {incident.priority === "Kritis"
                      ? "Akses desa tertutup"
                      : incident.priority === "Tinggi"
                        ? "42 warga perlu evakuasi"
                        : "Air 30–50 cm, stabil"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
