"use client";

import Link from "next/link";
import { useState } from "react";
import type { ComponentType, ReactNode } from "react";
import {
  ChevronDown,
  ClipboardList,
  Files,
  Globe,
  LayoutDashboard,
  LogOut,
  MapPinned,
  Menu,
  Radio,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { Logo } from "@/app/components/common/logo";

export type NasionalMenuLabel =
  | "Ringkasan"
  | "Antrean Eskalasi"
  | "Status Bahaya"
  | "Zona & Titik Distribusi"
  | "Peringatan Dini"
  | "Laporan"
  | "Sinkronisasi";

interface NavItem {
  label: NasionalMenuLabel;
  href: string;
  icon: ComponentType<{ className?: string }>;
  multiline?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Ringkasan",
    href: "/nasional/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Antrean Eskalasi",
    href: "/nasional/antrean-eskalasi",
    icon: Files,
  },
  {
    label: "Status Bahaya",
    href: "/nasional/status-bahaya",
    icon: ShieldAlert,
  },
  {
    label: "Zona & Titik Distribusi",
    href: "/nasional/zona-distribusi",
    icon: MapPinned,
    multiline: true,
  },
  {
    label: "Peringatan Dini",
    href: "/nasional/peringatan-dini",
    icon: Radio,
  },
  {
    label: "Laporan",
    href: "/nasional/laporan",
    icon: ClipboardList,
  },
  {
    label: "Sinkronisasi",
    href: "/nasional/sinkronisasi",
    icon: RefreshCw,
  },
];

interface NasionalShellProps {
  active: NasionalMenuLabel;
  children: ReactNode;
  syncStatus?: "online" | "offline";
}

export function NasionalShell({
  active,
  children,
  syncStatus = "online",
}: NasionalShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#f9fafb] text-[#1f2937]">
      <div className="hidden lg:flex lg:shrink-0">
        <NasionalSidebar active={active} syncStatus={syncStatus} />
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
            <NasionalSidebar
              active={active}
              syncStatus={syncStatus}
              onNavigate={() => setMenuOpen(false)}
              onClose={() => setMenuOpen(false)}
            />
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <NasionalTopBar
          onMenuClick={() => setMenuOpen(true)}
          syncStatus={syncStatus}
        />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

function NasionalSidebar({
  active,
  syncStatus,
  onNavigate,
  onClose,
}: {
  active: NasionalMenuLabel;
  syncStatus: "online" | "offline";
  onNavigate?: () => void;
  onClose?: () => void;
}) {
  return (
    <aside className="flex h-full min-h-screen w-[256px] flex-col gap-6 border-r border-[#e5e7eb] bg-white p-6">
      <div className="flex items-center justify-between">
        <Link href="/nasional/dashboard" onClick={onNavigate}>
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

      <div className="flex flex-col gap-2">
        <p className="text-[10px] font-semibold tracking-[1.2px] text-[#9a3412]">
          PUSAT KOMANDO NASIONAL
        </p>

        <nav className="flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const isActive = item.label === active;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`flex items-center gap-2.5 rounded-[8px] p-3 text-[13px] font-semibold transition ${
                  item.multiline ? "min-h-[60px]" : "h-[46px]"
                } ${
                  isActive
                    ? "bg-[#ffedd5] text-[#9a3412]"
                    : "bg-white text-[#6b7280] hover:bg-gray-50"
                }`}
              >
                <Icon
                  className={`size-[19px] shrink-0 ${
                    isActive ? "text-[#9a3412]" : "text-[#6b7280]"
                  }`}
                />
                <span className="leading-snug">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-2 rounded-[8px] bg-[#f9fafb] p-3">
        <p className="text-[10px] font-semibold tracking-[1.2px] text-[#6b7280]">
          CAKUPAN NASIONAL
        </p>
        <p className="text-[14px] font-semibold leading-none text-[#1f2937]">
          Seluruh Indonesia
        </p>
        <p className="text-[13px] leading-[20px] text-[#6b7280]">
          Koordinasi lintas wilayah
        </p>
        <span
          className={`inline-flex h-[28px] w-fit items-center gap-1.5 rounded-full px-2.5 text-[12px] font-medium ${
            syncStatus === "online"
              ? "bg-[#f0fdf4] text-[#16a34a]"
              : "bg-[#fffbeb] text-[#ea580c]"
          }`}
        >
          <span
            className={`size-[5px] rounded-full ${
              syncStatus === "online" ? "bg-[#16a34a]" : "bg-[#ea580c]"
            }`}
          />
          {syncStatus === "online"
            ? "Jaringan PKD terhubung"
            : "Jaringan PKD offline"}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <ShieldCheck className="size-5 text-[#ea580c]" />
        <p className="text-[14px] font-semibold leading-snug text-[#1f2937]">
          Keputusan oleh pejabat nasional
        </p>
        <p className="text-[13px] leading-[20px] text-[#6b7280]">
          AI memberi rekomendasi. Status resmi hanya berubah setelah konfirmasi
          pejabat.
        </p>
      </div>
    </aside>
  );
}

function NasionalTopBar({
  onMenuClick,
  syncStatus,
}: {
  onMenuClick: () => void;
  syncStatus: "online" | "offline";
}) {
  const [accountOpen, setAccountOpen] = useState(false);

  return (
    <header className="flex h-[72px] shrink-0 items-center justify-between border-b border-[#e5e7eb] bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Buka menu"
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu className="size-5" />
        </button>

        <div className="flex items-center gap-2.5">
          <Globe className="size-5 text-[#ea580c]" />
          <div className="flex flex-col gap-0.5 leading-none">
            <p className="text-[13px] font-semibold text-[#1f2937]">
              Pusat Komando / Nasional
            </p>
            <p className="text-[11px] text-[#6b7280]">
              Jumat, 30 Oktober 2026
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-5">
        <span
          className={`hidden h-[28px] items-center gap-1.5 rounded-full px-2.5 text-[13px] font-medium sm:inline-flex ${
            syncStatus === "online"
              ? "bg-[#f0fdf4] text-[#166534]"
              : "bg-[#ffedd5] text-[#9a3412]"
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${
              syncStatus === "online" ? "bg-[#16a34a]" : "bg-[#b45309]"
            }`}
          />
          {syncStatus === "online" ? "Tersinkron" : "Offline"}
        </span>

        <div className="hidden h-8 w-px bg-[#e5e7eb] sm:block" />

        <div className="relative">
          <button
            type="button"
            onClick={() => setAccountOpen((val) => !val)}
            aria-expanded={accountOpen}
            aria-haspopup="menu"
            className="flex items-center gap-2 rounded-lg p-1 text-left transition hover:bg-gray-50"
          >
            <span className="flex size-[34px] items-center justify-center rounded-full bg-[#ffedd5] text-[12px] font-semibold text-black">
              AP
            </span>
            <span className="hidden sm:flex sm:flex-col sm:gap-0.5 sm:leading-none">
              <span className="text-[13px] font-semibold text-[#1f2937]">
                Aditya Pranata
              </span>
              <span className="text-[11px] text-[#6b7280]">
                Pejabat Pusat Komando
              </span>
            </span>
            <ChevronDown className="hidden size-4 text-gray-400 sm:block" />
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
                className="absolute right-0 z-20 mt-2 w-64 rounded-xl border border-gray-200 bg-white p-1.5 shadow-lg"
              >
                <div className="px-2.5 py-2">
                  <p className="text-[13px] font-semibold text-gray-900">
                    Aditya Pranata
                  </p>
                  <p className="text-[11px] text-gray-500">
                    aditya.pranata@bnpb.go.id
                  </p>
                </div>
                <div className="my-1 h-px bg-gray-100" />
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
