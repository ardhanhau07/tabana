import { AppShell } from "@/app/components/layout/app-shell";
import { DashboardContent } from "@/app/components/dashboard/dashboard-content";

export default function DashboardPage() {
  return (
    <AppShell active="Ringkasan">
      <DashboardContent />
    </AppShell>
  );
}
