import { AppShell } from "@/app/components/layout/app-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function LaporanPage() {
  return (
    <AppShell active="Laporan Masuk">
      <PlaceholderContent
        title="Laporan Masuk"
        description="Tinjau dan verifikasi laporan dari masyarakat."
      />
    </AppShell>
  );
}
