import {
  ArrowRight,
  ClipboardCheck,
  ClipboardList,
  House,
  MapPin,
  Send,
  Sparkles,
  TriangleAlert,
  Users,
} from "lucide-react";

const SUMMARY = [
  {
    label: "Laporan baru",
    value: "24",
    detail: "Hari ini, sejak 00.00",
    icon: ClipboardList,
  },
  {
    label: "Menunggu verifikasi",
    value: "6",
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
    detail: "4 ditampilkan di pantauan",
    icon: Users,
  },
  {
    label: "Tempat evakuasi penuh",
    value: "1/4",
    detail: "Cangkuang Wetan",
    icon: House,
  },
];

const INCIDENTS = [
  {
    id: "KJT-017",
    name: "Longsor Pengalengan",
    location: "Pengalengan",
    updated: "28 Des",
    priority: "Kritis",
    status: "Akan diverifikasi",
  },
  {
    id: "KJT-018",
    name: "Banjir Cileuncang",
    location: "Dayeuhkolot",
    updated: "18m lalu",
    priority: "Tinggi",
    status: "42 warga perlu evakuasi",
  },
  {
    id: "KJT-019",
    name: "Banjir Baleendah",
    location: "Baleendah",
    updated: "6d lalu",
    priority: "Sedang",
    status: "Air 30–50 cm, stabil",
  },
];

export function DashboardContent() {
  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-5 p-4 sm:p-6 lg:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[28px] font-bold tracking-tight text-gray-900">
            Ringkasan operasi
          </h1>
          <p className="mt-1 text-[13px] text-gray-500">
            Pantau situasi dan tentukan respons di Kabupaten Bandung.
          </p>
        </div>
        <button
          type="button"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand-500 px-4 text-[13px] font-semibold text-gray-900 transition hover:bg-brand-600"
        >
          <Send className="size-4" />
          Buat penugasan
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        {SUMMARY.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-gray-200 bg-white p-4"
            >
              <div className="flex min-h-8 items-start justify-between gap-2">
                <p className="text-xs leading-4 text-gray-500">{item.label}</p>
                <Icon className="mt-0.5 size-4 shrink-0 text-gray-400" />
              </div>
              <p className="mt-1 text-2xl font-bold text-gray-900">
                {item.value}
              </p>
              <p className="mt-0.5 text-[11px] text-gray-500">{item.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <section className="rounded-xl border border-gray-200 bg-white p-4 lg:col-span-2">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">
                Peta situasi
              </h2>
              <p className="mt-0.5 text-xs text-gray-500">
                4 kejadian aktif • 2 prioritas tinggi
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2 py-1 text-[11px] font-medium text-green-700">
              <span className="size-1.5 rounded-full bg-green-600" />
              Terhubung
            </span>
          </div>

          <div
            className="relative mt-3 h-[240px] overflow-hidden rounded-lg"
            style={{
              backgroundColor: "#eaf4ea",
              backgroundImage:
                "radial-gradient(circle at 30% 40%, rgba(34,197,94,0.16), transparent 45%), radial-gradient(circle at 72% 62%, rgba(249,115,22,0.16), transparent 42%)",
            }}
          >
            <div className="absolute inset-0 opacity-40 [background-image:linear-gradient(to_right,#cfe3cf_1px,transparent_1px),linear-gradient(to_bottom,#cfe3cf_1px,transparent_1px)] [background-size:40px_40px]" />
            <MapPin className="absolute left-[30%] top-[36%] size-6 fill-red-500 text-red-600" />
            <MapPin className="absolute left-[62%] top-[54%] size-6 fill-brand-500 text-brand-600" />
            <MapPin className="absolute left-[46%] top-[70%] size-5 fill-amber-400 text-amber-500" />
            <span className="absolute left-[34%] top-[38%] rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-gray-700 shadow-sm">
              Pengalengan
            </span>
            <span className="absolute left-[66%] top-[56%] rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-gray-700 shadow-sm">
              Dayeuhkolot
            </span>
            <span className="absolute bottom-2 left-2 rounded-md bg-white/90 px-2 py-1 text-[10px] font-medium text-gray-600 shadow-sm">
              Kabupaten Bandung
            </span>
          </div>
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-4">
          <div className="flex items-center gap-1.5">
            <Sparkles className="size-4 text-brand-600" />
            <h2 className="text-sm font-semibold text-gray-900">
              Rekomendasi AI
            </h2>
          </div>
          <p className="mt-2 text-[13px] font-semibold text-gray-900">
            Tingkat sedang. Kirim unit ke KJT-018.
          </p>
          <p className="mt-1 text-xs leading-5 text-gray-500">
            Air 30–50 cm. 42 warga belum dievakuasi dan akses jalan mulai
            terputus.
          </p>
          <p className="mt-2 text-[11px] text-gray-400">
            Diperbarui 4 menit lalu
          </p>
          <button
            type="button"
            className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 px-3 py-1.5 text-[11px] font-semibold text-brand-700 transition hover:bg-brand-100"
          >
            Tinjau rekomendasi
            <ArrowRight className="size-3.5" />
          </button>
        </section>
      </div>

      <section className="rounded-xl border border-gray-200 bg-white p-4">
        <h2 className="text-sm font-semibold text-gray-900">
          Kejadian prioritas terbaru
        </h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-gray-100 text-[11px] text-gray-500">
                <th className="py-2 pr-4 font-medium">Kejadian</th>
                <th className="py-2 pr-4 font-medium">Lokasi</th>
                <th className="py-2 pr-4 font-medium">Diperbarui</th>
                <th className="py-2 pr-4 font-medium">Prioritas</th>
                <th className="py-2 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {INCIDENTS.map((incident) => (
                <tr key={incident.id} className="text-[12px] text-gray-700">
                  <td className="py-2.5 pr-4 font-medium text-gray-900">
                    {incident.id} — {incident.name}
                  </td>
                  <td className="py-2.5 pr-4">{incident.location}</td>
                  <td className="py-2.5 pr-4 text-gray-500">
                    {incident.updated}
                  </td>
                  <td className="py-2.5 pr-4">
                    <PriorityPill priority={incident.priority} />
                  </td>
                  <td className="py-2.5 text-gray-500">{incident.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function PriorityPill({ priority }: { priority: string }) {
  const style =
    priority === "Kritis"
      ? "bg-red-50 text-red-700"
      : priority === "Tinggi"
        ? "bg-brand-50 text-brand-700"
        : "bg-amber-50 text-amber-700";

  return (
    <span
      className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold ${style}`}
    >
      {priority}
    </span>
  );
}
