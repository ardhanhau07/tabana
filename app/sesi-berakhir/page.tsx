import Link from "next/link";
import { Send } from "lucide-react";
import { AppShell } from "@/app/components/layout/app-shell";
import { DashboardContent } from "@/app/components/dashboard/dashboard-content";

export default function SesiBerakhirPage() {
  return (
    <AppShell active="Ringkasan">
      <div className="relative">
        <div aria-hidden className="pointer-events-none select-none">
          <DashboardContent />
        </div>

        <div className="fixed inset-0 z-30 flex items-center justify-center bg-gray-900/25 p-4 backdrop-blur-[1px]">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="session-expired-title"
            className="w-full max-w-[440px] rounded-xl border border-gray-200 bg-white p-6 shadow-xl"
          >
            <div className="flex size-12 items-center justify-center rounded-full bg-brand-100 text-brand-600">
              <Send className="size-5" aria-hidden />
            </div>
            <h1
              id="session-expired-title"
              className="mt-4 text-xl font-bold tracking-tight text-gray-900"
            >
              Sesi Anda berakhir
            </h1>
            <p className="mt-2 text-[13px] leading-6 text-gray-500">
              Demi keamanan, silakan masuk kembali. Data yang belum tersimpan
              tetap aman di perangkat.
            </p>
            <div className="mt-5 flex justify-end">
              <Link
                href="/"
                className="inline-flex h-10 items-center justify-center rounded-lg bg-brand-500 px-4 text-[13px] font-semibold text-white transition hover:bg-brand-600"
              >
                Masuk kembali
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
