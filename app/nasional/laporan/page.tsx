import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { ReportList } from "@/app/components/national/report-list";

export default function NasionalLaporanPage() {
  return (
    <NasionalShell active="Laporan">
      <ReportList />
    </NasionalShell>
  );
}
