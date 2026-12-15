import { notFound } from "next/navigation";
import { AppShell } from "@/app/components/layout/app-shell";
import { PkdKejadianDetailContent } from "@/app/components/pkd/kejadian-detail-content";
import { PKD_INCIDENTS } from "@/app/lib/pkd";

export const instant = false;

export function generateStaticParams() {
  return PKD_INCIDENTS.map((incident) => ({ id: incident.id }));
}

export default async function KejadianDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!PKD_INCIDENTS.some((incident) => incident.id === id)) notFound();

  return (
    <AppShell active="Kejadian">
      <PkdKejadianDetailContent id={id} />
    </AppShell>
  );
}
