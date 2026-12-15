"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Eye,
  LayoutDashboard,
  Menu,
  Search,
  TriangleAlert,
  X,
} from "lucide-react";
import { Logo } from "@/app/components/common/logo";
import type { GovernmentScope } from "@/app/lib/government";

export type GovernmentNavItem = "Ringkasan" | "Kejadian" | "Status Eskalasi";

const NAV_ITEMS: Array<{
  label: GovernmentNavItem;
  path: string;
  icon: typeof LayoutDashboard;
}> = [
  { label: "Ringkasan", path: "", icon: LayoutDashboard },
  { label: "Kejadian", path: "/kejadian", icon: TriangleAlert },
  { label: "Status Eskalasi", path: "/status-eskalasi", icon: ArrowUpRight },
];

export function GovernmentShell({
  scope,
  active,
  children,
}: {
  scope: GovernmentScope;
  active: GovernmentNavItem;
  children: ReactNode;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f9fafb] text-[#1f2937]">
      <div className="hidden shrink-0 lg:flex">
        <GovernmentSidebar scope={scope} active={active} />
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Tutup menu"
            className="absolute inset-0 bg-gray-900/40"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex">
            <GovernmentSidebar
              scope={scope}
              active={active}
              onNavigate={() => setMenuOpen(false)}
              onClose={() => setMenuOpen(false)}
            />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[52px] shrink-0 items-center gap-3 border-b border-[#e5e7eb] bg-white px-4 sm:px-5">
          <button
            type="button"
            aria-label="Buka menu"
            onClick={() => setMenuOpen(true)}
            className="rounded-md p-1.5 text-[#6b7280] hover:bg-gray-100 lg:hidden"
          >
            <Menu className="size-5" aria-hidden />
          </button>

          <div className="relative hidden w-full max-w-[250px] sm:block">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[#6b7280]"
              aria-hidden
            />
            <input
              type="search"
              placeholder="Cari kejadian atau wilayah..."
              aria-label="Cari kejadian atau wilayah"
              className="h-8 w-full rounded-[7px] border border-transparent bg-[#f9fafb] pl-8 pr-2.5 text-[11px] text-[#1f2937] outline-none placeholder:text-[#9ca3af] focus:border-brand-300 focus:bg-white"
            />
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3">
            <span className="inline-flex h-[24px] items-center gap-1 rounded-full bg-[#ffedd5] px-2 text-[10px] font-medium text-[#9a3412]">
              <Eye className="size-3" aria-hidden />
              <span className="hidden sm:inline">Mode pantau</span>
            </span>
            <span className="inline-flex h-[24px] items-center gap-1.5 rounded-full bg-[#f0fdf4] px-2 text-[10px] font-medium text-[#166534]">
              <span className="size-1.5 rounded-full bg-[#16a34a]" />
              <span className="hidden sm:inline">Tersinkron</span>
            </span>
            <span className="hidden h-6 w-px bg-[#e5e7eb] sm:block" />
            <span className="flex size-7 items-center justify-center rounded-full bg-[#ffedd5] text-[10px] font-semibold text-[#9a3412]">
              {scope === "pusat" ? "MK" : "PD"}
            </span>
            <span className="hidden min-w-0 sm:block">
              <span className="block truncate text-[11px] font-semibold leading-4 text-[#1f2937]">
                {scope === "pusat" ? "Maya Kusumawati" : "Pemerintah Daerah"}
              </span>
              <span className="block truncate text-[10px] leading-3 text-[#6b7280]">
                {scope === "pusat" ? "Pemerintah Pusat" : "Kabupaten Bandung"}
              </span>
            </span>
          </div>
        </header>

        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

function GovernmentSidebar({
  scope,
  active,
  onNavigate,
  onClose,
}: {
  scope: GovernmentScope;
  active: GovernmentNavItem;
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  const basePath = `/pemerintah/${scope}`;
  const scopeName =
    scope === "pusat" ? "PEMERINTAH PUSAT" : "PEMERINTAH DAERAH";

  return (
    <aside className="flex h-full min-h-screen w-[180px] flex-col border-r border-[#e5e7eb] bg-white px-[17px] py-3">
      <div className="flex items-center justify-between">
        <Link
          href={basePath}
          aria-label="Tabana — Ringkasan"
          onClick={onNavigate}
          className="flex items-center gap-1.5"
        >
          <Logo size={25} isFull={false} />
          <span>
            <span className="block text-[15px] font-bold leading-4 text-[#1f2937]">
              tabana
            </span>
            <span className="mt-0.5 block text-[6px] font-semibold tracking-[0.16em] text-[#6b7280]">
              KOORDINASI BNPB
            </span>
          </span>
        </Link>
        {onClose ? (
          <button
            type="button"
            aria-label="Tutup menu"
            onClick={onClose}
            className="rounded-md p-1 text-[#6b7280] hover:bg-gray-100"
          >
            <X className="size-4" aria-hidden />
          </button>
        ) : null}
      </div>

      <p className="mt-5 text-[8px] font-semibold tracking-[0.14em] text-[#6b7280]">
        {scopeName}
      </p>

      <nav className="mt-2 flex flex-col gap-1" aria-label="Navigasi utama">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = item.label === active;
          return (
            <Link
              key={item.label}
              href={`${basePath}${item.path}`}
              onClick={onNavigate}
              aria-current={isActive ? "page" : undefined}
              className={`flex h-[32px] items-center gap-2 rounded-[6px] px-2 text-[11px] font-semibold transition ${
                isActive
                  ? "bg-[#ffedd5] text-[#9a3412]"
                  : "text-[#1f2937] hover:bg-gray-50"
              }`}
            >
              <Icon
                className={`size-[14px] shrink-0 ${
                  isActive ? "text-[#ea580c]" : "text-[#1f2937]"
                }`}
                aria-hidden
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <section className="mt-4 rounded-[8px] bg-[#f9fafb] p-2.5">
        <p className="text-[8px] font-semibold tracking-[0.12em] text-[#6b7280]">
          CAKUPAN PEMANTAUAN
        </p>
        <p className="mt-1.5 text-[10px] font-semibold leading-4 text-[#1f2937]">
          {scope === "pusat" ? "Seluruh Indonesia" : "Kabupaten Bandung"}
        </p>
        <p className="text-[9px] leading-4 text-[#6b7280]">
          {scope === "pusat" ? "Seluruh provinsi" : "Jawa Barat"}
        </p>
      </section>
    </aside>
  );
}
