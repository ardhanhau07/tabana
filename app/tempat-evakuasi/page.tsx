import { AppShell } from "@/app/components/layout/app-shell";
import { PkdEvakuasiContent } from "@/app/components/pkd/evakuasi-content";

export default function TempatEvakuasiPage() {
  return (
    <AppShell active="Tempat Evakuasi & Sumber Daya">
      <PkdEvakuasiContent />
    </AppShell>
  );
}
