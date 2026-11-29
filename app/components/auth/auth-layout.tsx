import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/app/components/common/logo";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white text-gray-900">
      <BrandPanel />
      <main className="flex w-full flex-col lg:w-1/2">
        <div className="flex flex-1 items-center justify-center px-6 py-12 sm:px-10">
          <div className="w-full max-w-[400px]">
            <Link
              href="/"
              className="mb-10 inline-flex w-fit rounded-xl bg-white px-3 py-2 shadow-sm ring-1 ring-gray-100 lg:hidden"
            >
              <Logo size={32} />
            </Link>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}

function BrandPanel() {
  return (
    <aside className="relative hidden w-1/2 overflow-hidden bg-brand-500 lg:flex lg:flex-col">
      <Decorations />
      <div className="relative z-10 flex h-full flex-col p-16 xl:p-20">
        <Link
          href="/"
          className="inline-flex w-fit rounded-xl bg-white px-4 py-3 shadow-sm"
        >
          <Logo size={40} />
        </Link>

        <div className="flex flex-1 flex-col justify-center pb-20">
          <h1 className="max-w-[420px] text-4xl font-bold leading-[1.15] tracking-tight text-gray-900 xl:text-[40px]">
            Koordinasi
            <br />
            respons bencana
          </h1>
          <p className="mt-5 max-w-[420px] text-base leading-relaxed text-gray-900/80">
            Platform terpadu untuk BNPB, pemerintah daerah, dan petugas lapangan
          </p>
        </div>
      </div>
    </aside>
  );
}

function Decorations() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute -bottom-40 -left-32 size-[520px] rounded-full border border-white/20" />
      <div className="absolute -bottom-52 -right-32 size-[460px] rounded-full border border-white/20" />
      <div className="absolute -bottom-16 right-8 size-[280px] rotate-[24deg] rounded-[52px] bg-white/10" />
      <div className="absolute -bottom-24 left-1/2 size-[260px] -translate-x-1/2 rounded-full border border-white/10" />
      <div className="absolute -right-24 -top-24 size-[320px] rounded-full bg-white/5 blur-2xl" />
    </div>
  );
}
