import { AppShell } from "@/app/components/layout/app-shell";
import { PkdPenugasanContent } from "@/app/components/pkd/penugasan-content";

export default function PenugasanPage() {
  return (
    <AppShell active="Penugasan">
      <PkdPenugasanContent />
    </AppShell>
  );
}
