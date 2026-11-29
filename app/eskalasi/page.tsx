import { AppShell } from "@/app/components/layout/app-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function EskalasiPage() {
  return (
    <AppShell active="Eskalasi">
      <PlaceholderContent
        title="Eskalasi"
        description="Ajukan dan pantau eskalasi ke tingkat pusat."
      />
    </AppShell>
  );
}
