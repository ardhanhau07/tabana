import { notFound } from "next/navigation";
import { GovernmentWorkspace } from "@/app/components/government/government-workspace";
import {
  getGovernmentIncidents,
  isGovernmentScope,
} from "@/app/lib/government";

export const instant = false;

export function generateStaticParams() {
  return (["pusat", "daerah"] as const).flatMap((scope) =>
    getGovernmentIncidents(scope).map((incident) => ({
      scope,
      id: incident.id,
    })),
  );
}

export default async function GovernmentIncidentPage({
  params,
}: {
  params: Promise<{ scope: string; id: string }>;
}) {
  const { scope, id } = await params;
  if (!isGovernmentScope(scope)) notFound();

  return (
    <GovernmentWorkspace
      scope={scope}
      active="Kejadian"
      incidentId={id}
    />
  );
}
