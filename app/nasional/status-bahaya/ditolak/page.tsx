import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { PenetapanStatusContent } from "@/app/components/nasional/penetapan-status-content";

export default function PenetapanStatusDitolakPage() {
  return (
    <NasionalShell active="Status Bahaya">
      <PenetapanStatusContent initialRejected={true} />
    </NasionalShell>
  );
}
