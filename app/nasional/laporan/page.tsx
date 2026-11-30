import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function NasionalLaporanPage() {
  return (
    <NasionalShell active="Laporan">
      <PlaceholderContent
        title="Laporan Nasional"
        description="Rekapitulasi dan tinjauan laporan lintas wilayah."
      />
    </NasionalShell>
  );
}
