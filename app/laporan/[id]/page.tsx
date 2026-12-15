import { notFound } from "next/navigation";
import { AppShell } from "@/app/components/layout/app-shell";
import { PkdLaporanDetailContent } from "@/app/components/pkd/laporan-detail-content";
import { PKD_REPORTS } from "@/app/lib/pkd";

export const instant = false;

export function generateStaticParams() {
  return PKD_REPORTS.map((report) => ({ id: report.id }));
}

export default async function LaporanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!PKD_REPORTS.some((report) => report.id === id)) notFound();

  return (
    <AppShell active="Laporan Masuk">
      <PkdLaporanDetailContent id={id} />
    </AppShell>
  );
}
