"use client";

import { useState, useSyncExternalStore } from "react";
import { NotificationItem } from "@/app/components/notifications/notification-item";
import {
  PkdCard,
  OutlineButton,
} from "@/app/components/pkd/ui";
import {
  getNotifications,
  getServerNotifications,
  markAllNotificationsRead,
  subscribeNotifications,
} from "@/app/lib/notifications";

const TABS = ["Semua", "Belum dibaca", "Penting"] as const;
type Tab = (typeof TABS)[number];

export function NotificationListContent() {
  const notifications = useSyncExternalStore(
    subscribeNotifications,
    getNotifications,
    getServerNotifications,
  );
  const [tab, setTab] = useState<Tab>("Semua");

  const unreadCount = notifications.filter((item) => !item.read).length;
  const filtered = notifications.filter((item) => {
    if (tab === "Belum dibaca") return !item.read;
    if (tab === "Penting") return item.important;
    return true;
  });

  return (
    <div className="mx-auto flex w-full max-w-[880px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
            Notifikasi
          </h1>
          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            {unreadCount > 0
              ? `${unreadCount} notifikasi belum dibaca.`
              : "Semua notifikasi sudah dibaca."}
          </p>
        </div>
        <OutlineButton
          onClick={markAllNotificationsRead}
          disabled={unreadCount === 0}
          className="self-start text-[12px]"
        >
          Tandai semua dibaca
        </OutlineButton>
      </div>

      <PkdCard padding={false} className="overflow-hidden">
        <div className="flex gap-5 border-b border-[#f3f4f6] px-4 pt-2">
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

        <div className="divide-y divide-[#f3f4f6]">
          {filtered.length > 0 ? (
            filtered.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
              />
            ))
          ) : (
            <p className="px-4 py-12 text-center text-[12px] text-[#6b7280]">
              Tidak ada notifikasi di tab ini.
            </p>
          )}
        </div>
      </PkdCard>
    </div>
  );
}
