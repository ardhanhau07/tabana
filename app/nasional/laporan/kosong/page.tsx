import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { ReportList } from "@/app/components/national/report-list";

export default function NasionalLaporanKosongPage() {
  return (
    <NasionalShell active="Laporan">
      <ReportList initialSearch="LP-9999" forceEmpty />
    </NasionalShell>
  );
}
