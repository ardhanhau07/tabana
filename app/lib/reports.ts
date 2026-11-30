export type ReportStatus =
  | "Terverifikasi"
  | "Menunggu verifikasi"
  | "Terindikasi Duplikat";

export interface Report {
  id: string;
  incidentId: string;
  incidentName: string;
  wilayah: string;
  jiwa: number;
  kk: number | null;
  status: ReportStatus;
  waktuMasuk: string;
  jenis: string;
  lokasi: string;
  kondisi: string;
  perluEvakuasi: number | null;
  fotoCaption: string;
  ringkasanMasuk: string;
}

export const REPORT_DATE = "Jumat, 30 Oktober 2026";

export const REPORTS: Report[] = [
  {
    id: "LP-0241",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    wilayah: "Kab. Bandung",
    jiwa: 186,
    kk: 54,
    status: "Terverifikasi",
    waktuMasuk: "09.10 WIB",
    jenis: "Banjir",
    lokasi: "RW 05 Dayeuhkolot, Kab. Bandung",
    kondisi: "air 80–120 cm, akses utama terputus.",
    perluEvakuasi: 42,
    fotoCaption: "Foto pendukung LP-0241 • 30 Okt 2026, 09.10 WIB",
    ringkasanMasuk: "30 Okt 2026, 09.10 WIB",
  },
  {
    id: "LP-0243",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    wilayah: "Kab. Bandung",
    jiwa: 186,
    kk: 54,
    status: "Terverifikasi",
    waktuMasuk: "09.18 WIB",
    jenis: "Banjir",
    lokasi: "RW 05 Dayeuhkolot, Kab. Bandung",
    kondisi: "air 80–120 cm, akses utama terputus.",
    perluEvakuasi: 42,
    fotoCaption: "Foto pendukung LP-0243 • 30 Okt 2026, 09.18 WIB",
    ringkasanMasuk: "30 Okt 2026, 09.18 WIB",
  },
  {
    id: "LP-0248",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    wilayah: "Kab. Bandung",
    jiwa: 42,
    kk: null,
    status: "Menunggu verifikasi",
    waktuMasuk: "09.42 WIB",
    jenis: "Banjir",
    lokasi: "RW 05 Dayeuhkolot, Kab. Bandung",
    kondisi: "genangan setinggi 60 cm di jalan lingkungan.",
    perluEvakuasi: null,
    fotoCaption: "Foto pendukung LP-0248 • 30 Okt 2026, 09.42 WIB",
    ringkasanMasuk: "30 Okt 2026, 09.42 WIB",
  },
  {
    id: "LP-0249",
    incidentId: "KJ-018",
    incidentName: "Banjir Dayeuhkolot",
    wilayah: "Kab. Bandung",
    jiwa: 186,
    kk: 54,
    status: "Terindikasi Duplikat",
    waktuMasuk: "09.45 WIB",
    jenis: "Banjir",
    lokasi: "RW 05 Dayeuhkolot, Kab. Bandung",
    kondisi: "laporan serupa dengan LP-0241 dan LP-0243.",
    perluEvakuasi: 42,
    fotoCaption: "Foto pendukung LP-0249 • 30 Okt 2026, 09.45 WIB",
    ringkasanMasuk: "30 Okt 2026, 09.45 WIB",
  },
];

export const REPORT_IDS = REPORTS.map((report) => report.id);

export function getReport(id: string): Report {
  return REPORTS.find((report) => report.id === id) ?? REPORTS[0];
}

export function formatTerdampak(report: Report): string {
  return report.kk
    ? `${report.jiwa} jiwa / ${report.kk} KK`
    : `${report.jiwa} jiwa`;
}

export const WILAYAH_OPTIONS = ["Seluruh wilayah", "Kab. Bandung"];
export const JENIS_OPTIONS = ["Semua jenis kejadian", "Banjir"];
export const STATUS_OPTIONS: Array<"Semua status" | ReportStatus> = [
  "Semua status",
  "Terverifikasi",
  "Menunggu verifikasi",
  "Terindikasi Duplikat",
];
