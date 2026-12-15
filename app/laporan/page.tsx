import { AppShell } from "@/app/components/layout/app-shell";
import { PkdLaporanContent } from "@/app/components/pkd/laporan-content";

export default function LaporanPage() {
  return (
    <AppShell active="Laporan Masuk">
      <PkdLaporanContent />
    </AppShell>
  );
}
