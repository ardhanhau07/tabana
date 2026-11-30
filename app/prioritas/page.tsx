import { AppShell } from "@/app/components/layout/app-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function PrioritasPage() {
  return (
    <AppShell active="Prioritas">
      <PlaceholderContent
        title="Prioritas"
        description="Tentukan prioritas penanganan kejadian."
      />
    </AppShell>
  );
}
