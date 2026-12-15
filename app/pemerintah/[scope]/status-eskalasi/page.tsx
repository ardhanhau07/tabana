import { notFound } from "next/navigation";
import { GovernmentWorkspace } from "@/app/components/government/government-workspace";
import { isGovernmentScope } from "@/app/lib/government";

export const instant = false;

export function generateStaticParams() {
  return [{ scope: "pusat" }, { scope: "daerah" }];
}

export default async function GovernmentEscalationsPage({
  params,
}: {
  params: Promise<{ scope: string }>;
}) {
  const { scope } = await params;
  if (!isGovernmentScope(scope)) notFound();

  return <GovernmentWorkspace scope={scope} active="Status Eskalasi" />;
}
