import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { PeringatanDiniContent } from "@/app/components/nasional/peringatan-dini-content";

export default function PeringatanDiniPage() {
  return (
    <NasionalShell active="Peringatan Dini">
      <PeringatanDiniContent />
    </NasionalShell>
  );
}
