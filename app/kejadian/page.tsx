import { AppShell } from "@/app/components/layout/app-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function KejadianPage() {
  return (
    <AppShell active="Kejadian">
      <PlaceholderContent
        title="Kejadian"
        description="Pantau kejadian aktif di wilayah Anda."
      />
    </AppShell>
  );
}
