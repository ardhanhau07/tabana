import { ChangePasswordForm } from "./change-password-form";

const LOGIN_HISTORY = [
  {
    time: "31 Okt 2025, 09.42 WIB",
    device: "Chrome • Windows",
    success: true,
  },
  {
    time: "30 Okt 2025, 08.15 WIB",
    device: "Chrome • Android",
    success: true,
  },
  {
    time: "29 Okt 2025, 16.30 WIB",
    device: "Chrome • Windows",
    success: false,
  },
];

export function ProfileContent() {
  return (
    <div className="mx-auto w-full max-w-[1200px] p-4 sm:p-6 lg:p-8">
      <h1 className="text-[28px] font-bold tracking-tight text-gray-900">
        Profil &amp; Pengaturan Akun
      </h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[400px_minmax(0,1fr)]">
        <section className="h-fit rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex size-16 items-center justify-center rounded-full bg-brand-100 text-xl font-bold text-brand-600">
            RA
          </div>
          <h2 className="mt-4 text-[22px] font-bold tracking-tight text-gray-900">
            Rina Anggraini
          </h2>
          <span className="mt-2 flex w-full rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700">
            Pusat Komando Daerah
          </span>

          <div className="mt-8">
            <p className="text-xs text-gray-500">Wilayah</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              Kabupaten Bandung
            </p>
            <p className="text-[13px] text-gray-500">Jawa Barat</p>
          </div>

          <div className="mt-6">
            <p className="text-xs text-gray-500">Tingkat akses</p>
            <p className="mt-1 text-sm font-semibold text-gray-900">
              Koordinasi daerah
            </p>
          </div>
        </section>

        <div className="min-w-0 space-y-6">
          <ChangePasswordForm />

          <section className="rounded-xl border border-gray-200 bg-white p-6">
            <h2 className="text-lg font-semibold text-gray-900">
              Riwayat login
            </h2>

            <div className="mt-5 overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 text-xs text-gray-500">
                    <th className="whitespace-nowrap px-4 py-2.5 font-medium">
                      Waktu
                    </th>
                    <th className="whitespace-nowrap px-4 py-2.5 font-medium">
                      Perangkat
                    </th>
                    <th className="whitespace-nowrap px-4 py-2.5 font-medium">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {LOGIN_HISTORY.map((entry) => (
                    <tr
                      key={entry.time}
                      className="text-[13px] text-gray-700"
                    >
                      <td className="whitespace-nowrap px-4 py-3">
                        {entry.time}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3">
                        {entry.device}
                      </td>
                      <td className="px-4 py-3">
                        <StatusPill success={entry.success} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ success }: { success: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ${
        success
          ? "bg-green-50 text-green-700"
          : "bg-brand-50 text-brand-700"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          success ? "bg-green-600" : "bg-brand-500"
        }`}
      />
      {success ? "Berhasil" : "Gagal"}
    </span>
  );
}
