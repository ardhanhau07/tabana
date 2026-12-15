import { AppShell } from "@/app/components/layout/app-shell";
import { PkdKejadianContent } from "@/app/components/pkd/kejadian-content";

export default function KejadianPage() {
  return (
    <AppShell active="Kejadian">
      <PkdKejadianContent />
    </AppShell>
  );
}
