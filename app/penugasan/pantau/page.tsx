import { AppShell } from "@/app/components/layout/app-shell";
import { PkdPantauContent } from "@/app/components/pkd/pantau-content";

export default function PantauTugasPage() {
  return (
    <AppShell active="Penugasan">
      <PkdPantauContent />
    </AppShell>
  );
}
