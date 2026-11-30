import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function NasionalSinkronisasiPage() {
  return (
    <NasionalShell active="Sinkronisasi">
      <PlaceholderContent
        title="Sinkronisasi Jaringan PKD"
        description="Pantau status koneksi dan sinkronisasi data seluruh Pusat Komando Daerah."
      />
    </NasionalShell>
  );
}
