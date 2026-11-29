import { AppShell } from "@/app/components/layout/app-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function PenugasanPage() {
  return (
    <AppShell active="Penugasan">
      <PlaceholderContent
        title="Penugasan"
        description="Kelola penugasan petugas lapangan."
      />
    </AppShell>
  );
}
