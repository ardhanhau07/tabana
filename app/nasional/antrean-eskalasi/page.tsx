import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { AntreanEskalasiContent } from "@/app/components/nasional/antrean-eskalasi-content";

export default function AntreanEskalasiPage() {
  return (
    <NasionalShell active="Antrean Eskalasi">
      <AntreanEskalasiContent />
    </NasionalShell>
  );
}
