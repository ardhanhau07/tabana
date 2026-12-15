import { EVACUATION_SITES } from "@/app/lib/pkd";
import { PkdCard, ProgressBar, StatusPill } from "@/app/components/pkd/ui";

const STATS = [
  {
    label: "Penghuni terdaftar",
    value: "644 jiwa",
    detail: "4 tempat evakuasi",
    className: "bg-[#f0fdf4] border-[#bbf7d0]",
    valueClass: "text-[#166534]",
  },
  {
    label: "Kapasitas total",
    value: "900 jiwa",
    detail: "256 tempat masih tersedia",
    className: "bg-[#f5f3ff] border-[#ddd6fe]",
    valueClass: "text-[#5b21b6]",
  },
  {
    label: "Tempat penuh",
    value: "1 lokasi",
    detail: "EV-001 • 200 / 200",
    className: "bg-[#fdf2f8] border-[#fbcfe8]",
    valueClass: "text-[#9d174d]",
  },
  {
    label: "Sumber daya tersedia",
    value: "4 personel",
    detail: "1 perahu siap pakai",
    className: "bg-[#fffbeb] border-[#fde68a]",
    valueClass: "text-[#92400e]",
  },
];

export function PkdEvakuasiContent() {
  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
          Tempat evakuasi &amp; sumber daya
        </h1>
        <p className="text-[13px] leading-[20px] text-[#6b7280]">
          Data tempat evakuasi dan sumber daya untuk seluruh operasi, termasuk
          kejadian hari sebelumnya.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {STATS.map((stat) => (
          <section
            key={stat.label}
            className={`rounded-[12px] border p-4 ${stat.className}`}
          >
            <p className="text-[11px] font-medium text-[#6b7280]">
              {stat.label}
            </p>
            <p className={`mt-1 text-[24px] font-bold leading-[32px] ${stat.valueClass}`}>
              {stat.value}
            </p>
            <p className="mt-0.5 text-[11px] text-[#6b7280]">{stat.detail}</p>
          </section>
        ))}
      </div>

      <PkdCard padding={false} className="overflow-hidden">
        <div className="px-4 pb-2 pt-4">
          <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
            Tempat evakuasi
          </h2>
          <p className="mt-0.5 text-[11px] leading-[18px] text-[#6b7280]">
            4 lokasi • Penghuni tidak melebihi kapasitas • Pendataan terakhir
            09.40 WIB
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="hidden w-full min-w-[860px] text-left lg:table">
            <thead>
              <tr className="bg-[#f9fafb] text-[11px] text-[#6b7280]">
                <th className="px-4 py-2 font-normal">Tempat / ID</th>
                <th className="w-[190px] px-4 py-2 font-normal">
                  Penghuni / kapasitas
                </th>
                <th className="w-[120px] px-4 py-2 font-normal">Status</th>
                <th className="px-4 py-2 font-normal">Fasilitas</th>
                <th className="px-4 py-2 font-normal">Logistik</th>
                <th className="w-[80px] px-4 py-2 font-normal">Personel</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {EVACUATION_SITES.map((site) => {
                const percent = Math.round(
                  (site.occupied / site.capacity) * 100,
                );
                return (
                  <tr key={site.id} className="text-[12px]">
                    <td className="px-4 py-3">
                      <span className="block font-medium text-[#1f2937]">
                        {site.id} • {site.name}
                      </span>
                      <span className="block text-[11px] text-[#6b7280]">
                        {site.location}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] text-[#1f2937]">
                          {site.occupied} / {site.capacity} jiwa
                        </span>
                        <span className="text-[11px] font-semibold text-[#1f2937]">
                          {percent}%
                        </span>
                      </div>
                      <div className="mt-1">
                        <ProgressBar
                          value={percent}
                          tone={
                            percent >= 100
                              ? "red"
                              : percent >= 85
                                ? "amber"
                                : "green"
                          }
                        />
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusPill
                        status={site.status}
                        tone={
                          site.status === "Penuh"
                            ? "red"
                            : site.status === "Hampir penuh"
                              ? "amber"
                              : "green"
                        }
                      />
                    </td>
                    <td className="px-4 py-3 text-[#6b7280]">
                      {site.facilities}
                    </td>
                    <td className="px-4 py-3 text-[#6b7280]">
                      {site.logistics}
                    </td>
                    <td className="px-4 py-3 text-[#6b7280]">
                      {site.personnel} aktif
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <ul className="divide-y divide-[#e5e7eb] lg:hidden">
          {EVACUATION_SITES.map((site) => {
            const percent = Math.round((site.occupied / site.capacity) * 100);
            return (
              <li key={site.id} className="px-4 py-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[12px] font-medium text-[#1f2937]">
                      {site.id} • {site.name}
                    </p>
                    <p className="text-[11px] text-[#6b7280]">{site.location}</p>
                  </div>
                  <StatusPill
                    status={site.status}
                    tone={
                      site.status === "Penuh"
                        ? "red"
                        : site.status === "Hampir penuh"
                          ? "amber"
                          : "green"
                    }
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#1f2937]">
                    {site.occupied} / {site.capacity} jiwa
                  </span>
                  <span className="text-[11px] font-semibold text-[#1f2937]">
                    {percent}%
                  </span>
                </div>
                <div className="mt-1">
                  <ProgressBar
                    value={percent}
                    tone={
                      percent >= 100
                        ? "red"
                        : percent >= 85
                          ? "amber"
                          : "green"
                    }
                  />
                </div>
                <p className="mt-1.5 text-[10px] leading-[16px] text-[#6b7280]">
                  {site.facilities} • {site.logistics} • {site.personnel}{" "}
                  personel
                </p>
              </li>
            );
          })}
        </ul>
      </PkdCard>

      <div className="grid gap-4 lg:grid-cols-2">
        <PkdCard>
          <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
            Sumber daya untuk KJ-018
          </h2>
          <div className="mt-2 grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <p className="text-[12px] leading-[19px] text-[#6b7280]">
              2 petugas dan 2 relawan, tidak termasuk 30 personel aktif di
              tempat evakuasi.
            </p>
            <div className="rounded-[8px] bg-[#f9fafb] px-3 py-2">
              <p className="text-[12px] font-semibold text-brand-700">
                1 perahu tersedia
              </p>
              <p className="mt-0.5 text-[10px] leading-[16px] text-[#6b7280]">
                Dari 4 unit: 2 digunakan, 1 perawatan, 1 siap pakai.
              </p>
            </div>
          </div>
        </PkdCard>

        <PkdCard>
          <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
            Catatan alokasi
          </h2>
          <p className="mt-2 text-[12px] leading-[19px] text-[#6b7280]">
            KJ-018 membutuhkan 6 personel dan 3 perahu untuk evakuasi lanjutan
            42 warga. Tersedia 4 personel dan 1 perahu, sehingga kurang 2
            personel dan 2 perahu. EV-001 penuh: 42 warga dapat diarahkan ke
            EV-003 yang masih memiliki 106 tempat; alokasi tetap memerlukan
            keputusan PKD.
          </p>
        </PkdCard>
      </div>
    </div>
  );
}
