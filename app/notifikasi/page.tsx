import { AppShell } from "@/app/components/layout/app-shell";
import { NotificationListContent } from "@/app/components/notifications/notification-list-content";

export default function NotifikasiPage() {
  return (
    <AppShell active="">
      <NotificationListContent />
    </AppShell>
  );
}
