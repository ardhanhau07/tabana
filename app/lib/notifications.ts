export type NotificationTone = "blue" | "orange" | "red" | "amber" | "green";

export interface PkdNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  tone: NotificationTone;
  important: boolean;
  read: boolean;
  href: string;
}

const INITIAL: PkdNotification[] = [
  {
    id: "NT-01",
    title: "Laporan baru masuk",
    body: "Banjir di RW 05 Dayeuhkolot, 42 warga terdampak.",
    time: "2 mnt lalu",
    tone: "blue",
    important: false,
    read: false,
    href: "/laporan/LP-0248",
  },
  {
    id: "NT-02",
    title: "Penugasan ditolak",
    body: "Agus Permana menolak tugas evakuasi. Alasan: jadwal bentrok.",
    time: "15 mnt lalu",
    tone: "orange",
    important: true,
    read: false,
    href: "/penugasan/pantau",
  },
  {
    id: "NT-03",
    title: "Status eskalasi ditetapkan",
    body: "Pusat Komando menetapkan Siaga 2 untuk banjir Dayeuhkolot.",
    time: "1 jam lalu",
    tone: "red",
    important: true,
    read: false,
    href: "/kejadian/KJ-018",
  },
  {
    id: "NT-04",
    title: "Laporan terindikasi duplikat",
    body: "2 laporan mirip di RW 05 Dayeuhkolot.",
    time: "Kemarin",
    tone: "amber",
    important: false,
    read: true,
    href: "/laporan/LP-0248",
  },
  {
    id: "NT-05",
    title: "Data berhasil tersinkron",
    body: "3 laporan dari perangkat offline diterima.",
    time: "Kemarin",
    tone: "green",
    important: false,
    read: true,
    href: "/sinkronisasi",
  },
  {
    id: "NT-06",
    title: "Rekomendasi prioritas baru",
    body: "AI mengusulkan prioritas Kritis untuk KJ-018.",
    time: "Kemarin",
    tone: "amber",
    important: true,
    read: true,
    href: "/prioritas",
  },
  {
    id: "NT-07",
    title: "Tugas evakuasi selesai",
    body: "TG-070 pembersihan jalan Soreang selesai.",
    time: "2 hari lalu",
    tone: "green",
    important: false,
    read: true,
    href: "/penugasan/pantau",
  },
];

let state = INITIAL;
const listeners = new Set<() => void>();

export function subscribeNotifications(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getNotifications() {
  return state;
}

export function getServerNotifications() {
  return INITIAL;
}

function commit(next: PkdNotification[]) {
  state = next;
  listeners.forEach((listener) => listener());
}

export function markNotificationRead(id: string) {
  if (!state.some((item) => item.id === id && !item.read)) return;
  commit(state.map((item) => (item.id === id ? { ...item, read: true } : item)));
}

export function markAllNotificationsRead() {
  if (!state.some((item) => !item.read)) return;
  commit(state.map((item) => ({ ...item, read: true })));
}
