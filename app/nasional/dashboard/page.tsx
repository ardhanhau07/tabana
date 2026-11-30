import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { RingkasanNasionalContent } from "@/app/components/nasional/ringkasan-nasional-content";

export default function NasionalDashboardPage() {
  return (
    <NasionalShell active="Ringkasan">
      <RingkasanNasionalContent />
    </NasionalShell>
  );
}
