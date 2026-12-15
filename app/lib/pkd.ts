export type Priority = "Kritis" | "Tinggi" | "Sedang" | "Rendah";

export interface PkdIncident {
  id: string;
  name: string;
  type: string;
  location: string;
  fullLocation: string;
  priority: Priority;
  status: string;
  affected: number;
  households: number;
  evacuate: number;
  updated: string;
  reportedAt: string;
  lat: number;
  lon: number;
  summary: string;
  condition: string;
  waterLevel: string;
  linkedReports: number;
}

export const PKD_WILAYAH = {
  name: "Kabupaten Bandung",
  province: "Jawa Barat",
  code: "PKD",
  coordinator: "Rina Anggraini",
};

export const TODAY = "Jumat, 30 Oktober 2026";

export const PKD_INCIDENTS: PkdIncident[] = [
  {
    id: "KJ-018",
    name: "Banjir Dayeuhkolot",
    type: "Banjir",
    location: "Dayeuhkolot",
    fullLocation: "RW 05 Dayeuhkolot, Kabupaten Bandung",
    priority: "Tinggi",
    status: "Aktif",
    affected: 186,
    households: 54,
    evacuate: 42,
    updated: "09.30 WIB",
    reportedAt: "30 Okt 2026, 06.55 WIB",
    lat: -6.9776,
    lon: 107.6175,
    summary:
      "Laporan Citarum mengalami kenaikan. Dari 186 jiwa terdampak, 144 telah menuju tempat aman dan 42 masih membutuhkan evakuasi.",
    condition:
      "Air sedang naik, naik 20 cm dalam 30 menit. Jalur alternatif melalui Jl. Mengger.",
    waterLevel: "80–120 cm",
    linkedReports: 2,
  },
  {
    id: "KJ-017",
    name: "Longsor Pangalengan",
    type: "Tanah longsor",
    location: "Pangalengan",
    fullLocation: "Desa Margamulya, Pangalengan, Kabupaten Bandung",
    priority: "Kritis",
    status: "Aktif",
    affected: 28,
    households: 8,
    evacuate: 12,
    updated: "08.55 WIB",
    reportedAt: "30 Okt 2026, 06.15 WIB",
    lat: -7.1724,
    lon: 107.5712,
    summary:
      "Material menutup akses desa. Tiga rumah rusak berat dan evakuasi masih berjalan.",
    condition: "Akses desa tertutup material longsor setinggi 2 meter.",
    waterLevel: "—",
    linkedReports: 1,
  },
  {
    id: "KJ-019",
    name: "Banjir Baleendah",
    type: "Banjir",
    location: "Baleendah",
    fullLocation: "Kelurahan Baleendah, Kabupaten Bandung",
    priority: "Sedang",
    status: "Aktif",
    affected: 64,
    households: 18,
    evacuate: 0,
    updated: "09.28 WIB",
    reportedAt: "30 Okt 2026, 07.40 WIB",
    lat: -7.0062,
    lon: 107.6034,
    summary:
      "Genangan stabil di permukiman. Dua titik pengungsian mulai terisi.",
    condition: "Air 30–50 cm, stabil. Akses lingkungan masih dapat dilalui.",
    waterLevel: "30–50 cm",
    linkedReports: 1,
  },
  {
    id: "KJ-020",
    name: "Pohon tumbang Soreang",
    type: "Pohon tumbang",
    location: "Soreang",
    fullLocation: "Jl. Raya Soreang, Kabupaten Bandung",
    priority: "Rendah",
    status: "Dalam penanganan",
    affected: 0,
    households: 0,
    evacuate: 0,
    updated: "09.16 WIB",
    reportedAt: "30 Okt 2026, 09.16 WIB",
    lat: -7.0116,
    lon: 107.5186,
    summary: "Pohon tumbang menutup sebagian badan jalan. Tidak ada korban.",
    condition: "Jalur dapat dilalui satu kendaraan bergantian.",
    waterLevel: "—",
    linkedReports: 1,
  },
];

export function getIncident(id: string): PkdIncident {
  return (
    PKD_INCIDENTS.find((incident) => incident.id === id) ?? PKD_INCIDENTS[0]
  );
}

export type ReportStatus = "Menunggu verifikasi" | "Terverifikasi";

export interface PkdReport {
  id: string;
  incidentId: string | null;
  incidentName: string;
  reporter: string;
  channel: string;
  waktu: string;
  date: string;
  location: string;
  lat: number;
  lon: number;
  affected: number;
  households: number;
  status: ReportStatus;
  duplicate: boolean;
  condition: string;
  waterLevel: string;
  caption: string;
}

export const PKD_REPORTS: PkdReport[] = [
  {
    id: "LP-0248",
    incidentId: null,
    incidentName: "Banjir Dayeuhkolot",
    reporter: "Akil Pratama",
    channel: "Masyarakat",
    waktu: "09.42 WIB",
    date: "30 Oktober 2026",
    location: "RW 05 Dayeuhkolot",
    lat: -6.9776,
    lon: 107.6175,
    affected: 42,
    households: 12,
    status: "Menunggu verifikasi",
    duplicate: true,
    condition:
      "Air 80–120 cm. Warga di beberapa rumah sedang dalam proses evakuasi.",
    waterLevel: "80–120 cm",
    caption: "Foto laporan LP-0248 • 30 Okt 2026, 09.42 WIB",
  },
  {
    id: "LP-0247",
    incidentId: "KJ-017",
    incidentName: "Longsor Pangalengan",
    reporter: "Kepala Desa Margamulya",
    channel: "Pemerintah desa",
    waktu: "09.35 WIB",
    date: "30 Oktober 2026",
    location: "Desa Margamulya, Pangalengan",
    lat: -7.1724,
    lon: 107.5712,
    affected: 28,
    households: 8,
    status: "Terverifikasi",
    duplicate: false,
    condition: "Material longsor menutup akses desa. Tiga rumah rusak berat.",
    waterLevel: "—",
    caption: "Foto laporan LP-0247 • 30 Okt 2026, 09.35 WIB",
  },
  {
    id: "LP-0246",
    incidentId: null,
    incidentName: "Banjir Baleendah",
    reporter: "Posyandu Baleendah",
    channel: "Masyarakat",
    waktu: "09.28 WIB",
    date: "30 Oktober 2026",
    location: "Kelurahan Baleendah",
    lat: -7.0062,
    lon: 107.6034,
    affected: 64,
    households: 18,
    status: "Menunggu verifikasi",
    duplicate: false,
    condition: "Air 30–50 cm, stabil. Dua titik pengungsian mulai terisi.",
    waterLevel: "30–50 cm",
    caption: "Foto laporan LP-0246 • 30 Okt 2026, 09.28 WIB",
  },
  {
    id: "LP-0245",
    incidentId: "KJ-020",
    incidentName: "Pohon tumbang Soreang",
    reporter: "Petugas Dishub",
    channel: "Petugas lapangan",
    waktu: "09.16 WIB",
    date: "30 Oktober 2026",
    location: "Jl. Raya Soreang",
    lat: -7.0116,
    lon: 107.5186,
    affected: 0,
    households: 0,
    status: "Terverifikasi",
    duplicate: false,
    condition: "Pohon tumbang menutup sebagian badan jalan. Tidak ada korban.",
    waterLevel: "—",
    caption: "Foto laporan LP-0245 • 30 Okt 2026, 09.16 WIB",
  },
  {
    id: "LP-0243",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    reporter: "Siti Rahma",
    channel: "Petugas PKD",
    waktu: "09.10 WIB",
    date: "30 Oktober 2026",
    location: "RW 05 Dayeuhkolot",
    lat: -6.9776,
    lon: 107.6175,
    affected: 186,
    households: 54,
    status: "Terverifikasi",
    duplicate: false,
    condition: "Air 80–120 cm, akses utama terputus, 42 jiwa perlu evakuasi.",
    waterLevel: "80–120 cm",
    caption: "Foto laporan LP-0243 • 30 Okt 2026, 09.10 WIB",
  },
  {
    id: "LP-0241",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    reporter: "Rina Anggraini",
    channel: "Petugas PKD",
    waktu: "08.55 WIB",
    date: "30 Oktober 2026",
    location: "RW 05 Dayeuhkolot",
    lat: -6.9776,
    lon: 107.6175,
    affected: 186,
    households: 54,
    status: "Terverifikasi",
    duplicate: false,
    condition: "Air 80–120 cm, akses utama mulai terputus.",
    waterLevel: "80–120 cm",
    caption: "Foto laporan LP-0241 • 30 Okt 2026, 08.55 WIB",
  },
];

export function getPkdReport(id: string): PkdReport {
  return PKD_REPORTS.find((report) => report.id === id) ?? PKD_REPORTS[0];
}

export type TaskStatus =
  | "Dikerjakan"
  | "Diterima"
  | "Ditugaskan"
  | "Selesai"
  | "Belum ditugaskan";

export interface PkdTask {
  id: string;
  title: string;
  incidentId: string;
  incidentName: string;
  team: string;
  personnel: number;
  status: TaskStatus;
  outcome: string;
  location: string;
  window: string;
  description: string;
  lead: string;
}

export const PKD_TASKS: PkdTask[] = [
  {
    id: "TG-071",
    title: "Evakuasi warga",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    team: "Tim Alfa",
    personnel: 4,
    status: "Dikerjakan",
    outcome: "12 warga dibantu ke titik aman",
    location: "Dayeuhkolot",
    window: "09.30–11.30 WIB",
    description:
      "12 warga telah dibantu ke titik aman sejak 09.30. Terdapat 144 warga yang sudah aman; 42 warga masih menunggu evakuasi lanjutan.",
    lead: "Agus Permana",
  },
  {
    id: "TG-072",
    title: "Buka akses",
    incidentId: "KJ-017",
    incidentName: "Longsor Pangalengan",
    team: "Tim Bravo",
    personnel: 6,
    status: "Diterima",
    outcome: "Tim menuju lokasi",
    location: "Pangalengan",
    window: "09.35–12.00 WIB",
    description: "Tim menuju lokasi untuk membuka akses desa yang tertutup material.",
    lead: "Dedi Saputra",
  },
  {
    id: "TG-073",
    title: "Distribusi logistik",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    team: "Relawan Tagana",
    personnel: 5,
    status: "Ditugaskan",
    outcome: "Menunggu penerimaan",
    location: "Baleendah",
    window: "10.00–13.00 WIB",
    description: "Distribusi 400 paket makanan siap saji ke dua titik pengungsian.",
    lead: "Nia Lestari",
  },
  {
    id: "TG-074",
    title: "Pendataan warga",
    incidentId: "KJ-019",
    incidentName: "Banjir Baleendah",
    team: "Tim Charlie",
    personnel: 3,
    status: "Dikerjakan",
    outcome: "38 dari 80 warga didata",
    location: "Soreang",
    window: "09.00–12.00 WIB",
    description: "Pendataan warga terdampak di titik pengungsian EV-004.",
    lead: "Siti Rahma",
  },
  {
    id: "TG-070",
    title: "Bersihkan jalan",
    incidentId: "KJ-020",
    incidentName: "Pohon tumbang Soreang",
    team: "Tim Delta",
    personnel: 4,
    status: "Selesai",
    outcome: "Jalan dapat dilalui 09.10",
    location: "Soreang",
    window: "08.30–09.10 WIB",
    description: "Pembersihan pohon tumbang di Jl. Raya Soreang.",
    lead: "Hendra Wijaya",
  },
];

export function getTask(id: string): PkdTask {
  return PKD_TASKS.find((task) => task.id === id) ?? PKD_TASKS[0];
}

export interface AssignmentPerson {
  id: string;
  name: string;
  initials: string;
  role: "Petugas Lapangan" | "Relawan";
  code: string;
  location: string;
  skill: string;
  distance: string;
  distanceKm: number;
  active: number;
  availability: "Tersedia" | "Sibuk" | "Tidak tersedia";
  selectable: boolean;
}

export const ASSIGNMENT_PEOPLE: AssignmentPerson[] = [
  {
    id: "PT-012",
    name: "Siti Rahma",
    initials: "SR",
    role: "Petugas Lapangan",
    code: "PT-012",
    location: "Dayeuhkolot",
    skill: "Evakuasi",
    distance: "1,2 km",
    distanceKm: 1.2,
    active: 1,
    availability: "Tersedia",
    selectable: true,
  },
  {
    id: "RL-008",
    name: "Dedi Saputra",
    initials: "DS",
    role: "Relawan",
    code: "RL-008",
    location: "Baleendah",
    skill: "Logistik",
    distance: "1,8 km",
    distanceKm: 1.8,
    active: 0,
    availability: "Tersedia",
    selectable: true,
  },
  {
    id: "PT-007",
    name: "Agus Permana",
    initials: "AP",
    role: "Petugas Lapangan",
    code: "PT-007",
    location: "Dayeuhkolot",
    skill: "Evakuasi",
    distance: "2,4 km",
    distanceKm: 2.4,
    active: 2,
    availability: "Sibuk",
    selectable: true,
  },
  {
    id: "RL-011",
    name: "Nia Lestari",
    initials: "NL",
    role: "Relawan",
    code: "RL-011",
    location: "Soreang",
    skill: "Medis",
    distance: "3,1 km",
    distanceKm: 3.1,
    active: 0,
    availability: "Tidak tersedia",
    selectable: false,
  },
  {
    id: "PT-014",
    name: "Rizky Fauzi",
    initials: "RF",
    role: "Petugas Lapangan",
    code: "PT-014",
    location: "Dayeuhkolot",
    skill: "Evakuasi",
    distance: "3,6 km",
    distanceKm: 3.6,
    active: 0,
    availability: "Tersedia",
    selectable: true,
  },
];

export interface EvacuationSite {
  id: string;
  name: string;
  location: string;
  capacity: number;
  occupied: number;
  status: "Tersedia" | "Hampir penuh" | "Penuh";
  facilities: string;
  logistics: string;
  personnel: number;
}

export const EVACUATION_SITES: EvacuationSite[] = [
  {
    id: "EV-001",
    name: "Cangkuang Wetan",
    location: "Dayeuhkolot",
    capacity: 200,
    occupied: 200,
    status: "Penuh",
    facilities: "4 toilet • pos medis",
    logistics: "Makan 200 paket/hari",
    personnel: 8,
  },
  {
    id: "EV-002",
    name: "GOR Baleendah",
    location: "Baleendah",
    capacity: 300,
    occupied: 270,
    status: "Hampir penuh",
    facilities: "6 toilet • dapur umum",
    logistics: "Makan 270 paket/hari",
    personnel: 10,
  },
  {
    id: "EV-003",
    name: "Balai Dayeuhkolot",
    location: "Dayeuhkolot",
    capacity: 200,
    occupied: 94,
    status: "Tersedia",
    facilities: "4 toilet • ruang laktasi",
    logistics: "Makan 94 paket/hari",
    personnel: 6,
  },
  {
    id: "EV-004",
    name: "Gedung Soreang",
    location: "Soreang",
    capacity: 200,
    occupied: 80,
    status: "Tersedia",
    facilities: "4 toilet • pos medis",
    logistics: "Makan 80 paket/hari",
    personnel: 6,
  },
];

export interface PriorityRecommendation {
  rank: number;
  incidentId: string;
  incidentName: string;
  location: string;
  score: number;
  priority: Priority;
  indicators: string[];
  recommendation: string;
  impact: string;
}

export const PRIORITY_RECOMMENDATIONS: PriorityRecommendation[] = [
  {
    rank: 1,
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    location: "Dayeuhkolot",
    score: 92,
    priority: "Kritis",
    indicators: [
      "42 jiwa perlu evakuasi",
      "Akses utama terputus",
      "Air naik 20 cm dalam 30 menit",
    ],
    recommendation: "Tambah 2 perahu karet dan kirim tim medis ke RW 05.",
    impact: "186 jiwa / 54 KK terdampak",
  },
  {
    rank: 2,
    incidentId: "KJ-017",
    incidentName: "Longsor Pangalengan",
    location: "Pangalengan",
    score: 85,
    priority: "Kritis",
    indicators: ["3 rumah rusak berat", "Akses desa tertutup", "18 jiwa mengungsi"],
    recommendation: "Kerahkan alat berat dan buka jalur alternatif desa.",
    impact: "28 jiwa terdampak",
  },
  {
    rank: 3,
    incidentId: "KJ-019",
    incidentName: "Banjir Baleendah",
    location: "Baleendah",
    score: 71,
    priority: "Sedang",
    indicators: ["Air 30–50 cm", "2 titik pengungsian terisi", "0 jiwa perlu evakuasi"],
    recommendation: "Tambah pasokan air bersih dan pantau kenaikan muka air.",
    impact: "64 jiwa terdampak",
  },
  {
    rank: 4,
    incidentId: "KJ-020",
    incidentName: "Pohon tumbang Soreang",
    location: "Soreang",
    score: 32,
    priority: "Rendah",
    indicators: ["Jalan dapat dilalui", "Tanpa korban", "Pembersihan selesai"],
    recommendation: "Catat sebagai gangguan terbatas, tidak perlu eskalasi.",
    impact: "0 jiwa terdampak",
  },
];

export interface EscalationField {
  label: string;
  value: string;
}

export const ESCALATION_FIELDS: EscalationField[] = [
  {
    label: "Kondisi kejadian",
    value:
      "KJ-018: banjir 80–120 cm di RW 05 Dayeuhkolot. Akses utama terputus.",
  },
  {
    label: "Jumlah terdampak",
    value:
      "186 jiwa / 54 KK. 144 sudah aman; 42 masih perlu evakuasi. Tidak dihitung ganda.",
  },
  {
    label: "Kebutuhan operasi",
    value: "Evakuasi lanjutan pukul 10.00–12.00: 6 personel dan 3 perahu.",
  },
  {
    label: "Sumber daya daerah",
    value:
      "Tersedia 4 personel dan 1 perahu. Mohon tambahan 2 personel dan 2 perahu.",
  },
  {
    label: "Saran status dari AI",
    value: "Siaga 2 — usulan untuk ditinjau, bukan penetapan otomatis.",
  },
  {
    label: "Alasan pendukung AI",
    value:
      "Air naik 20 cm / 30 menit; akses terputus dan kapasitas daerah belum cukup.",
  },
];
