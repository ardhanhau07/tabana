"use client";

import Link from "next/link";
import { useState } from "react";
import type { ComponentType, ReactNode } from "react";
import {
  ArrowUpRight,
  Bell,
  ChevronDown,
  ClipboardList,
  Flag,
  House,
  LayoutPanelTop,
  LogOut,
  Menu,
  RefreshCcw,
  Search,
  ShieldCheck,
  TriangleAlert,
  UserRound,
  Users,
  X,
} from "lucide-react";
import { Logo } from "@/app/components/common/logo";

interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Ringkasan", href: "/dashboard", icon: LayoutPanelTop },
  { label: "Laporan Masuk", href: "/laporan", icon: ClipboardList },
  { label: "Kejadian", href: "/kejadian", icon: TriangleAlert },
  { label: "Prioritas", href: "/prioritas", icon: Flag },
  { label: "Penugasan", href: "/penugasan", icon: Users },
  {
    label: "Tempat Evakuasi & Sumberdaya",
    href: "/tempat-evakuasi",
    icon: House,
  },
  { label: "Eskalasi", href: "/eskalasi", icon: ArrowUpRight },
  { label: "Sinkronisasi", href: "/sinkronisasi", icon: RefreshCcw },
];

interface AppShellProps {
  active: string;
  children: ReactNode;
}

export function AppShell({ active, children }: AppShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <div className="hidden lg:flex lg:shrink-0">
        <AppSidebar active={active} />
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
            <AppSidebar
              active={active}
              onNavigate={() => setMenuOpen(false)}
              onClose={() => setMenuOpen(false)}
            />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopBar onMenuClick={() => setMenuOpen(true)} />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

function AppSidebar({
  active,
  onNavigate,
  onClose,
}: {
  active: string;
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  return (
    <aside className="flex h-full w-[254px] flex-col border-r border-gray-200 bg-white">
      <div className="flex items-center justify-between px-5 py-4">
        <Link href="/dashboard" onClick={onNavigate}>
          <Logo size={36} />
        </Link>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup menu"
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
          >
            <X className="size-5" />
          </button>
        ) : null}
      </div>

      <div className="px-5 pb-3">
        <p className="text-[10px] font-semibold tracking-[0.12em] text-gray-500">
          PUSAT KOMANDO DAERAH
        </p>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        {NAV_ITEMS.map((item) => {
          const isActive = item.label === active;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`flex items-start gap-2.5 rounded-lg px-3 py-2 text-[13px] font-medium transition ${
                isActive
                  ? "bg-brand-100 text-brand-700"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon
                className={`mt-0.5 size-[18px] shrink-0 ${
                  isActive ? "text-brand-600" : "text-gray-500"
                }`}
              />
              <span className="leading-5">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto space-y-3 border-t border-gray-100 p-3">
        <div className="rounded-xl bg-gray-50 p-3">
          <p className="text-[10px] font-semibold tracking-[0.12em] text-gray-500">
            WILAYAH AKTIF
          </p>
          <p className="mt-1.5 text-[13px] font-semibold text-gray-900">
            Kabupaten Bandung
          </p>
          <p className="mt-0.5 text-xs text-gray-500">Jawa Barat • PKD</p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2 py-1 text-[11px] font-medium text-green-700">
            <span className="size-1.5 rounded-full bg-green-600" />
            Terhubung ke pusat
          </span>
        </div>

        <div className="px-1 pb-1">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="size-4 text-brand-600" />
            <p className="text-xs font-semibold text-gray-900">
              Keputusan tetap di PKD
            </p>
          </div>
          <p className="mt-1 text-[11px] leading-4 text-gray-500">
            AI merekomendasikan. PKD meninjau dan mengonfirmasi.
          </p>
        </div>
      </div>
    </aside>
  );
}

function AppTopBar({ onMenuClick }: { onMenuClick: () => void }) {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <header className="flex h-16 shrink-0 items-center gap-4 border-b border-gray-200 bg-white px-4 sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Buka menu"
        className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <div className="relative w-full max-w-[300px]">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gray-500" />
        <input
          type="search"
          placeholder="Cari laporan, kejadian, atau tugas..."
          className="h-9 w-full rounded-lg border border-transparent bg-gray-100 pl-9 pr-3 text-[13px] text-gray-900 outline-none transition placeholder:text-gray-500 focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      <div className="ml-auto flex items-center gap-4">
        <span className="hidden items-center gap-1.5 text-xs font-medium text-green-700 sm:inline-flex">
          <span className="size-1.5 rounded-full bg-green-600" />
          Tersinkron
        </span>

        <button
          type="button"
          aria-label="Notifikasi"
          className="relative rounded-lg p-1.5 text-gray-600 hover:bg-gray-100"
        >
          <Bell className="size-[18px]" />
          <span className="absolute right-1 top-1 flex size-3.5 items-center justify-center rounded-full bg-brand-500 text-[9px] font-bold text-white">
            3
          </span>
        </button>

        <div className="h-6 w-px bg-gray-200" />

        <div className="relative">
          <button
            type="button"
            onClick={() => setAccountOpen((value) => !value)}
            aria-expanded={accountOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-lg p-1 text-left hover:bg-gray-50"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
              RA
            </span>
            <span className="hidden sm:block">
              <span className="block text-[13px] font-semibold leading-4 text-gray-900">
                Rina Anggraini
              </span>
              <span className="block text-[11px] leading-4 text-gray-500">
                Koordinator PKD
              </span>
            </span>
            <ChevronDown className="size-4 text-gray-500" />
          </button>

          {accountOpen ? (
            <>
              <button
                type="button"
                aria-label="Tutup menu akun"
                className="fixed inset-0 z-10 cursor-default"
                onClick={() => setAccountOpen(false)}
              />
              <div
                role="menu"
                className="absolute right-0 z-20 mt-2 w-60 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
              >
                <div className="px-2.5 py-2">
                  <p className="text-[13px] font-semibold text-gray-900">
                    Rina Anggraini
                  </p>
                  <p className="text-[11px] text-gray-500">
                    rina.anggraini@tabana.id
                  </p>
                </div>
                <div className="my-1 h-px bg-gray-100" />
                <Link
                  href="/nasional/dashboard"
                  role="menuitem"
                  onClick={() => setAccountOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-gray-700 hover:bg-gray-100"
                >
                  <LayoutPanelTop className="size-4 text-gray-500" />
                  Beralih ke Pusat Komando Nasional
                </Link>
                <Link
                  href="/profil"
                  role="menuitem"
                  onClick={() => setAccountOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-gray-700 hover:bg-gray-100"
                >
                  <UserRound className="size-4 text-gray-500" />
                  Profil & pengaturan akun
                </Link>
                <Link
                  href="/"
                  role="menuitem"
                  onClick={() => setAccountOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] text-red-600 hover:bg-red-50"
                >
                  <LogOut className="size-4" />
                  Keluar
                </Link>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
