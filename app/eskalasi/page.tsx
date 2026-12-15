import { AppShell } from "@/app/components/layout/app-shell";
import { PkdEskalasiContent } from "@/app/components/pkd/eskalasi-content";

export default function EskalasiPage() {
  return (
    <AppShell active="Eskalasi">
      <PkdEskalasiContent />
    </AppShell>
  );
}
