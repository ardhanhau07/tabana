import Link from "next/link";
import {
  CircleX,
  ClipboardList,
  ListChecks,
  RefreshCw,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import {
  markNotificationRead,
  type NotificationTone,
  type PkdNotification,
} from "@/app/lib/notifications";

const TONE_STYLES: Record<
  NotificationTone,
  { wrapper: string; icon: string; Icon: LucideIcon }
> = {
  blue: {
    wrapper: "bg-[#eff6ff]",
    icon: "text-[#2563eb]",
    Icon: ClipboardList,
  },
  orange: {
    wrapper: "bg-[#fff7ed]",
    icon: "text-[#ea580c]",
    Icon: CircleX,
  },
  red: {
    wrapper: "bg-[#fef2f2]",
    icon: "text-[#dc2626]",
    Icon: TriangleAlert,
  },
  amber: {
    wrapper: "bg-[#fffbeb]",
    icon: "text-[#d97706]",
    Icon: ListChecks,
  },
  green: {
    wrapper: "bg-[#f0fdf4]",
    icon: "text-[#16a34a]",
    Icon: RefreshCw,
  },
};

export function NotificationItem({
  notification,
  onNavigate,
}: {
  notification: PkdNotification;
  onNavigate?: () => void;
}) {
  const tone = TONE_STYLES[notification.tone];
  const Icon = tone.Icon;

  return (
    <Link
      href={notification.href}
      onClick={() => {
        markNotificationRead(notification.id);
        onNavigate?.();
      }}
      className={`flex gap-3 px-4 py-4 transition hover:bg-[#f9fafb] ${
        notification.read ? "bg-white" : "bg-[#fffbf5]"
      }`}
    >
      <span
        className={`mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full ${tone.wrapper}`}
      >
        <Icon className={`size-[18px] ${tone.icon}`} aria-hidden />
      </span>

      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-3">
          <span className="min-w-0 flex-1 truncate text-[13px] font-semibold leading-5 text-[#1f2937]">
            {notification.title}
          </span>
          <span className="shrink-0 text-[10px] leading-4 text-[#9ca3af]">
            {notification.time}
          </span>
        </span>
        <span className="mt-0.5 flex items-center justify-between gap-3">
          <span className="min-w-0 flex-1 truncate text-[12px] leading-[18px] text-[#6b7280]">
            {notification.body}
          </span>
          {notification.read ? null : (
            <span className="size-1.5 shrink-0 rounded-full bg-brand-500" />
          )}
        </span>
      </span>
    </Link>
  );
}
