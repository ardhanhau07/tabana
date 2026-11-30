import { notFound } from "next/navigation";
import { NasionalShell } from "@/app/components/layout/nasional-shell";
import { VerifyReport } from "@/app/components/national/verify-report";
import { REPORT_IDS } from "@/app/lib/reports";

export const instant = false;

export function generateStaticParams() {
  return REPORT_IDS.map((id) => ({ id }));
}

export default async function NasionalVerifikasiLaporanBerhasilPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!REPORT_IDS.includes(id)) notFound();

  return (
    <NasionalShell active="Laporan">
      <VerifyReport id={id} initialState="success" />
    </NasionalShell>
  );
}
