import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { DetailDokumenContent } from "@/app/components/nasional/detail-dokumen-content";

export const instant = false;

export default async function MintaPerbaikanPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <NasionalShell active="Antrean Eskalasi">
      <DetailDokumenContent docId={id} initialMode="minta-perbaikan" />
    </NasionalShell>
  );
}
