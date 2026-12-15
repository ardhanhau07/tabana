import { AppShell } from "@/app/components/layout/app-shell";
import { PkdSinkronisasiContent } from "@/app/components/pkd/sinkronisasi-content";

export default function SinkronisasiPage() {
  return (
    <AppShell active="Sinkronisasi">
      <PkdSinkronisasiContent />
    </AppShell>
  );
}
