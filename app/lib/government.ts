import { PKD_INCIDENTS, type Priority } from "@/app/lib/pkd";
import type { MapMarker } from "@/app/components/pkd/osm-map";
import type { SiagaLevel } from "@/app/components/nasional/lencana-siaga";

export type GovernmentScope = "pusat" | "daerah";

export interface GovernmentIncident {
  id: string;
  name: string;
  type: string;
  region: string;
  province: string;
  location: string;
  status: "Dalam penanganan" | "Dipantau";
  priority: Priority;
  affected: number;
  startedAt: string;
  lat: number;
  lon: number;
  summary: string;
  condition: string;
  evacuated?: number;
  needingEvacuation?: number;
  taskCount?: number;
  activeTasks?: number;
  completedTasks?: number;
  timeline?: Array<{ time: string; text: string }>;
}

export const NATIONAL_MAP_CENTER = { lat: -2.3, lon: 118 };

export const NATIONAL_MAP_MARKERS: MapMarker[] = [
  {
    label: "Aceh",
    lat: 5.55,
    lon: 95.32,
    color: "#ea580c",
    icon: "incident",
  },
  {
    label: "Sumbar",
    lat: -0.95,
    lon: 100.35,
    color: "#ea580c",
    icon: "incident",
  },
  {
    label: "Jabar",
    lat: -6.91,
    lon: 107.61,
    color: "#eab308",
    icon: "incident",
  },
  {
    label: "Jateng",
    lat: -7.15,
    lon: 110.14,
    color: "#ea580c",
    icon: "incident",
  },
  {
    label: "Kalsel",
    lat: -3.32,
    lon: 114.59,
    color: "#eab308",
    icon: "incident",
  },
  {
    label: "Sulsel",
    lat: -5.15,
    lon: 119.43,
    color: "#16a34a",
    icon: "incident",
  },
  {
    label: "Maluku",
    lat: -3.66,
    lon: 128.19,
    color: "#16a34a",
    icon: "incident",
  },
  {
    label: "Papua",
    lat: -2.53,
    lon: 140.72,
    color: "#16a34a",
    icon: "incident",
  },
];

const NATIONAL_INCIDENTS: GovernmentIncident[] = [
  {
    id: "KJ-018",
    name: "Banjir Dayeuhkolot",
    type: "Banjir",
    region: "Kabupaten Bandung",
    province: "Jawa Barat",
    location: "Dayeuhkolot",
    status: "Dalam penanganan",
    priority: "Tinggi",
    affected: 186,
    startedAt: "30 Okt 2026 · 08.55 WIB",
    lat: -6.9776,
    lon: 107.6175,
    summary:
      "Luapan Sungai Citarum menggenangi RW 05 Dayeuhkolot. Dari 186 warga terdampak, 144 sudah berada di tempat aman dan 42 masih membutuhkan evakuasi.",
    condition:
      "Ketinggian air 80–120 cm. Akses utama terputus; jalur alternatif tersedia melalui Jl. Mengger.",
    evacuated: 144,
    needingEvacuation: 42,
    taskCount: 4,
    activeTasks: 3,
    completedTasks: 1,
    timeline: [
      { time: "08.55 WIB", text: "Laporan awal diterima." },
      { time: "09.10 WIB", text: "Ketinggian air tercatat 80–120 cm." },
      { time: "09.20 WIB", text: "PKD menetapkan laporan terverifikasi." },
      { time: "09.30 WIB", text: "Tim lapangan mulai membantu evakuasi." },
    ],
  },
  {
    id: "KJ-041",
    name: "Banjir Batang Kapas",
    type: "Banjir",
    region: "Kabupaten Pesisir Selatan",
    province: "Sumatera Barat",
    location: "Batang Kapas",
    status: "Dalam penanganan",
    priority: "Tinggi",
    affected: 320,
    startedAt: "30 Okt 2026 · 08.40 WIB",
    lat: -1.35,
    lon: 100.57,
    summary:
      "Banjir berdampak pada permukiman di Batang Kapas dan memutus sebagian akses desa.",
    condition:
      "Pemantauan tinggi muka air dan dukungan evakuasi sedang dilakukan.",
  },
  {
    id: "KJ-052",
    name: "Banjir Pesisir Demak",
    type: "Banjir pesisir",
    region: "Kabupaten Demak",
    province: "Jawa Tengah",
    location: "Pesisir Demak",
    status: "Dipantau",
    priority: "Sedang",
    affected: 214,
    startedAt: "30 Okt 2026 · 08.25 WIB",
    lat: -6.89,
    lon: 110.64,
    summary:
      "Genangan pesisir berdampak pada warga di sejumlah desa di Kabupaten Demak.",
    condition:
      "Ketinggian air dipantau; akses utama masih dapat dilalui.",
  },
  {
    id: "KJ-063",
    name: "Banjir Aceh Utara",
    type: "Banjir",
    region: "Kabupaten Aceh Utara",
    province: "Aceh",
    location: "Aceh Utara",
    status: "Dalam penanganan",
    priority: "Kritis",
    affected: 156,
    startedAt: "30 Okt 2026 · 08.05 WIB",
    lat: 5.05,
    lon: 97.31,
    summary:
      "Banjir berdampak pada permukiman dan memerlukan koordinasi lintas wilayah.",
    condition:
      "Tim daerah melakukan pendataan dan menyiapkan dukungan penanganan.",
  },
];

const REGIONAL_INCIDENTS: GovernmentIncident[] = PKD_INCIDENTS.map(
  (incident) => ({
    id: incident.id,
    name: incident.name,
    type: incident.type,
    region: "Kabupaten Bandung",
    province: "Jawa Barat",
    location: incident.location,
    status:
      incident.status === "Aktif" ? "Dalam penanganan" : "Dipantau",
    priority: incident.priority,
    affected: incident.affected,
    startedAt: incident.reportedAt.replace(", ", " · "),
    lat: incident.lat,
    lon: incident.lon,
    summary: incident.summary,
    condition: incident.condition,
    evacuated: incident.affected - incident.evacuate,
    needingEvacuation: incident.evacuate,
  }),
);

export function isGovernmentScope(value: string): value is GovernmentScope {
  return value === "pusat" || value === "daerah";
}

export function getGovernmentIncidents(scope: GovernmentScope) {
  return scope === "pusat" ? NATIONAL_INCIDENTS : REGIONAL_INCIDENTS;
}

export function getGovernmentIncident(
  scope: GovernmentScope,
  id: string,
) {
  return getGovernmentIncidents(scope).find((incident) => incident.id === id);
}

export interface GovernmentEscalation {
  id: string;
  incidentId: string;
  incidentName: string;
  region: string;
  officialStatus: SiagaLevel;
  documentStatus: "Ditetapkan" | "Menunggu tinjauan";
  history: Array<{
    date: string;
    time: string;
    previousStatus: SiagaLevel;
    status: SiagaLevel;
    reason: string;
    author: string;
  }>;
}

export const GOVERNMENT_ESCALATIONS: GovernmentEscalation[] = [
  {
    id: "ESK-026",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    region: "Kabupaten Bandung",
    officialStatus: "Siaga 2",
    documentStatus: "Ditetapkan",
    history: [
      {
        date: "30 Okt 2026",
        time: "09.50 WIB",
        previousStatus: "Siaga 3",
        status: "Siaga 2",
        reason:
          "Air naik 20 cm dalam 30 menit dan akses utama terputus. Evakuasi 42 warga memerlukan dukungan tambahan.",
        author: "Aditya Pranata",
      },
      {
        date: "30 Okt 2026",
        time: "08.30 WIB",
        previousStatus: "Siaga 4",
        status: "Siaga 3",
        reason:
          "Hujan berlanjut; air mencapai 60 cm dan mulai memasuki rumah warga.",
        author: "Aditya Pranata",
      },
      {
        date: "29 Okt 2026",
        time: "18.00 WIB",
        previousStatus: "Siaga 3",
        status: "Siaga 4",
        reason:
          "Air surut ke 20 cm, akses desa kembali terbuka, dan evakuasi awal selesai.",
        author: "Maya Kusumawardani",
      },
    ],
  },
  {
    id: "ESK-025",
    incidentId: "KJ-041",
    incidentName: "Banjir Batang Kapas",
    region: "Pesisir Selatan",
    officialStatus: "Siaga 2",
    documentStatus: "Menunggu tinjauan",
    history: [
      {
        date: "30 Okt 2026",
        time: "09.15 WIB",
        previousStatus: "Siaga 3",
        status: "Siaga 2",
        reason:
          "Dokumen eskalasi diterima dan menunggu tinjauan pejabat pusat.",
        author: "Pemerintah Daerah",
      },
    ],
  },
  {
    id: "ESK-019",
    incidentId: "KJ-071",
    incidentName: "Banjir Kalimantan Selatan",
    region: "Kalimantan Selatan",
    officialStatus: "Siaga 3",
    documentStatus: "Ditetapkan",
    history: [
      {
        date: "30 Okt 2026",
        time: "08.40 WIB",
        previousStatus: "Siaga 4",
        status: "Siaga 3",
        reason: "Dampak banjir meluas ke beberapa kecamatan.",
        author: "Aditya Pranata",
      },
    ],
  },
  {
    id: "ESK-014",
    incidentId: "KJ-084",
    incidentName: "Banjir Sulawesi Selatan",
    region: "Sulawesi Selatan",
    officialStatus: "Siaga 4",
    documentStatus: "Ditetapkan",
    history: [
      {
        date: "29 Okt 2026",
        time: "16.20 WIB",
        previousStatus: "Siaga 3",
        status: "Siaga 4",
        reason: "Kondisi wilayah mulai terkendali.",
        author: "Aditya Pranata",
      },
    ],
  },
];

export function getGovernmentEscalations(scope: GovernmentScope) {
  return scope === "pusat"
    ? GOVERNMENT_ESCALATIONS
    : GOVERNMENT_ESCALATIONS.filter(
        (escalation) => escalation.region === "Kabupaten Bandung",
      );
}
