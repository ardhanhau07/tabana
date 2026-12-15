import { getPkdReport } from "@/app/lib/pkd";
import { OsmMap, type MapMarker } from "@/app/components/pkd/osm-map";

export function ReportMap({ reportId }: { reportId: string }) {
  const report = getPkdReport(reportId);
  const markers: MapMarker[] = [
    {
      lat: report.lat,
      lon: report.lon,
      label: `${report.id} · ${report.location}`,
      color: "#dc2626",
      icon: "incident",
    },
  ];

  return (
    <div className="h-[300px] overflow-hidden rounded-lg border border-gray-200">
      <OsmMap
        center={{ lat: report.lat, lon: report.lon }}
        zoom={14}
        markers={markers}
        showMarkerLabels
        className="size-full"
      />
    </div>
  );
}
