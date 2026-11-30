import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { PenetapanStatusContent } from "@/app/components/nasional/penetapan-status-content";

export default function PenetapanStatusPage() {
  return (
    <NasionalShell active="Status Bahaya">
      <PenetapanStatusContent initialRejected={false} />
    </NasionalShell>
  );
}
