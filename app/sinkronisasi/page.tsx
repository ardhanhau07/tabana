import { AppShell } from "@/app/components/layout/app-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function SinkronisasiPage() {
  return (
    <AppShell active="Sinkronisasi">
      <PlaceholderContent
        title="Sinkronisasi"
        description="Kelola sinkronisasi data dengan pusat komando."
      />
    </AppShell>
  );
}
