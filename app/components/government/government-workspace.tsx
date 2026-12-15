import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  getGovernmentIncident,
  type GovernmentScope,
} from "@/app/lib/government";
import { GovernmentDashboardContent } from "./government-dashboard-content";
import { GovernmentEscalationsContent } from "./government-escalations-content";
import { GovernmentIncidentDetailContent } from "./government-incident-detail-content";
import { GovernmentIncidentsContent } from "./government-incidents-content";
import {
  GovernmentShell,
  type GovernmentNavItem,
} from "./government-shell";

export function GovernmentWorkspace({
  scope,
  active,
  incidentId,
}: {
  scope: GovernmentScope;
  active: GovernmentNavItem;
  incidentId?: string;
}) {
  let content: ReactNode;

  if (active === "Ringkasan") {
    content = <GovernmentDashboardContent scope={scope} />;
  } else if (active === "Status Eskalasi") {
    content = <GovernmentEscalationsContent scope={scope} />;
  } else if (incidentId) {
    const incident = getGovernmentIncident(scope, incidentId);
    if (!incident) notFound();
    content = (
      <GovernmentIncidentDetailContent scope={scope} incident={incident} />
    );
  } else {
    content = <GovernmentIncidentsContent scope={scope} />;
  }

  return (
    <GovernmentShell scope={scope} active={active}>
      {content}
    </GovernmentShell>
  );
}
