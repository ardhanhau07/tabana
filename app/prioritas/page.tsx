import { AppShell } from "@/app/components/layout/app-shell";
import { PkdPrioritasContent } from "@/app/components/pkd/prioritas-content";

export default function PrioritasPage() {
  return (
    <AppShell active="Prioritas">
      <PkdPrioritasContent />
    </AppShell>
  );
}
