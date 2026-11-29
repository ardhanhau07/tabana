import Link from "next/link";
import { Lock } from "lucide-react";
import { AppShell } from "@/app/components/layout/app-shell";

export default function AksesDitolakPage() {
  return (
    <AppShell active="Ringkasan">
      <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center p-6">
        <div className="w-full max-w-[480px] rounded-xl border border-gray-200 bg-white px-8 py-12 text-center shadow-sm">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-brand-100 text-brand-600">
            <Lock className="size-7" aria-hidden />
          </div>
          <h1 className="mt-6 text-2xl font-bold leading-snug text-gray-900">
            Anda tidak memiliki akses
            <br />
            ke halaman ini
          </h1>
          <p className="mt-3 text-[13px] text-gray-500">
            Halaman ini hanya untuk peran tertentu.
          </p>
          <Link
            href="/dashboard"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-brand-500 px-6 text-sm font-semibold text-gray-900 transition hover:bg-brand-600"
          >
            Kembali ke Ringkasan
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
