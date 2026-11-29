import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { RiwayatStatusContent } from "@/app/components/nasional/riwayat-status-content";

export default function RiwayatStatusPage() {
  return (
    <NasionalShell active="Status Bahaya">
      <RiwayatStatusContent />
    </NasionalShell>
  );
}
