import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { ZonaDistribusiContent } from "@/app/components/nasional/zona-distribusi-content";

export default function ZonaDistribusiPage() {
  return (
    <NasionalShell active="Zona & Titik Distribusi">
      <ZonaDistribusiContent />
    </NasionalShell>
  );
}
