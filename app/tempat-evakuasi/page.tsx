import { AppShell } from "@/app/components/layout/app-shell";
import { PlaceholderContent } from "@/app/components/layout/placeholder-content";

export default function TempatEvakuasiPage() {
  return (
    <AppShell active="Tempat Evakuasi & Sumberdaya">
      <PlaceholderContent
        title="Tempat Evakuasi & Sumberdaya"
        description="Pantau kapasitas tempat evakuasi dan ketersediaan sumber daya."
      />
    </AppShell>
  );
}
