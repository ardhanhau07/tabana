"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Bell } from "lucide-react";
import { NotificationItem } from "@/app/components/notifications/notification-item";
import {
  getNotifications,
  getServerNotifications,
  markAllNotificationsRead,
  subscribeNotifications,
} from "@/app/lib/notifications";

const TABS = ["Semua", "Belum dibaca", "Penting"] as const;
type Tab = (typeof TABS)[number];

export function NotificationBell() {
  const notifications = useSyncExternalStore(
    subscribeNotifications,
    getNotifications,
    getServerNotifications,
  );
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("Semua");
  const wrapperRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((item) => !item.read).length;
  const visible = notifications
    .filter((item) => {
      if (tab === "Belum dibaca") return !item.read;
      if (tab === "Penting") return item.important;
      return true;
    })
    .slice(0, 5);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        aria-label={
          unreadCount > 0
            ? `Notifikasi, ${unreadCount} belum dibaca`
            : "Notifikasi"
        }
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((value) => !value)}
        className={`relative rounded-lg p-1.5 text-gray-600 transition hover:bg-gray-100 ${
          open ? "bg-gray-100" : ""
        }`}
      >
        <Bell className="size-[18px]" />
        {unreadCount > 0 ? (
          <span className="absolute right-1 top-1 flex size-3.5 items-center justify-center rounded-full bg-brand-500 text-[9px] font-bold text-white">
            {unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div
          role="dialog"
          aria-label="Notifikasi"
          className="fixed left-3 right-3 top-[64px] z-40 overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white shadow-[0_16px_40px_rgba(31,41,55,0.16)] sm:absolute sm:left-auto sm:right-0 sm:top-[calc(100%+22px)] sm:w-[400px]"
        >
          <div className="flex items-start justify-between gap-3 px-4 pb-2.5 pt-4">
            <h2 className="text-[16px] font-semibold leading-6 text-[#1f2937]">
              Notifikasi
            </h2>
            <button
              type="button"
              onClick={markAllNotificationsRead}
              disabled={unreadCount === 0}
              className="text-[12px] font-semibold text-brand-600 transition hover:text-brand-700 disabled:cursor-default disabled:text-[#9ca3af]"
            >
              Tandai semua dibaca
            </button>
          </div>

          <div className="flex gap-5 border-b border-[#f3f4f6] px-4">
            {TABS.map((item) => {
              const active = tab === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTab(item)}
                  aria-pressed={active}
                  className={`-mb-px border-b-2 pb-2 text-[12px] font-medium transition ${
                    active
                      ? "border-brand-500 text-brand-600"
                      : "border-transparent text-[#6b7280] hover:text-[#1f2937]"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <div className="max-h-[min(430px,calc(100vh-230px))] divide-y divide-[#f3f4f6] overflow-y-auto">
            {visible.length > 0 ? (
              visible.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  notification={notification}
                  onNavigate={() => setOpen(false)}
                />
              ))
            ) : (
              <p className="px-4 py-10 text-center text-[12px] text-[#6b7280]">
                Tidak ada notifikasi di tab ini.
              </p>
            )}
          </div>

          <Link
            href="/notifikasi"
            onClick={() => setOpen(false)}
            className="flex h-[52px] items-center justify-center border-t border-[#f3f4f6] text-[13px] font-semibold text-brand-600 transition hover:bg-[#fffbf5]"
          >
            Lihat semua notifikasi
          </Link>
        </div>
      ) : null}
    </div>
  );
}
