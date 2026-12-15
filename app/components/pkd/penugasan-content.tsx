"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ChevronDown,
  CircleCheck,
  ClipboardCheck,
  MapPin,
  Search,
  TriangleAlert,
  X,
} from "lucide-react";
import { ASSIGNMENT_PEOPLE } from "@/app/lib/pkd";
import { OsmMap, type MapMarker } from "@/app/components/pkd/osm-map";
import { PkdCard } from "@/app/components/pkd/ui";

const TABS = ["Semua", "Petugas Lapangan", "Relawan"] as const;
type Tab = (typeof TABS)[number];

const SKILLS = ["Semua keahlian", "Evakuasi", "Medis", "Logistik"] as const;
const RADII = ["Semua jarak", "< 2 km", "2–5 km", "> 5 km"] as const;

type FieldKey = "kejadian" | "kebutuhan" | "lokasi" | "durasi";

const INCIDENTS = [
  {
    id: "KJ-018",
    label: "Banjir, RW 04 Dayeuhkolot",
    location: "Dayeuhkolot, Kabupaten Bandung",
    priority: "Kritis",
    lat: -6.9776,
    lon: 107.6175,
  },
  {
    id: "KJ-017",
    label: "Longsor, Pangalengan",
    location: "Pangalengan, Kabupaten Bandung",
    priority: "Tinggi",
    lat: -7.1724,
    lon: 107.5712,
  },
  {
    id: "KJ-019",
    label: "Banjir, Baleendah",
    location: "Baleendah, Kabupaten Bandung",
    priority: "Sedang",
    lat: -7.0062,
    lon: 107.6034,
  },
];

const PERSON_OFFSET: Record<string, { lat: number; lon: number }> = {
  "PT-012": { lat: -0.0034, lon: -0.0042 },
  "RL-008": { lat: 0.0029, lon: 0.0038 },
  "PT-007": { lat: 0.0022, lon: -0.0026 },
  "RL-011": { lat: -0.0041, lon: 0.0047 },
  "PT-014": { lat: 0.0043, lon: 0.0014 },
};

const UNIT_OFFSETS = [
  { lat: 0.0021, lon: -0.0032 },
  { lat: -0.0032, lon: 0.0021 },
  { lat: -0.0007, lon: 0.0044 },
];

const STATUS_TONE: Record<string, string> = {
  Tersedia: "text-green-600",
  Sibuk: "text-amber-600",
  "Tidak tersedia": "text-[#9ca3af]",
};

const STATUS_DOT: Record<string, string> = {
  Tersedia: "bg-green-600",
  Sibuk: "bg-amber-500",
  "Tidak tersedia": "bg-[#9ca3af]",
};

const PRIORITY_TONE: Record<string, string> = {
  Kritis: "bg-red-50 text-red-600",
  Tinggi: "bg-orange-50 text-brand-600",
  Sedang: "bg-amber-50 text-amber-600",
};

const labelClass = "mb-1 block text-[12px] font-medium text-[#374151]";
const requiredStar = <span className="text-brand-500">*</span>;

export function PkdPenugasanContent() {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<Tab>("Semua");
  const [skill, setSkill] = useState<string>(SKILLS[0]);
  const [radius, setRadius] = useState<string>(RADII[0]);

  const [selectedId, setSelectedId] = useState<string | null>("PT-012");

  const [incidentId, setIncidentId] = useState(INCIDENTS[0].id);
  const [kebutuhan, setKebutuhan] = useState(
    "Evakuasi 24 warga terdampak banjir dan bantu pemindahan ke lokasi aman.",
  );
  const [lokasi, setLokasi] = useState("RW 04, Dayeuhkolot, Kabupaten Bandung");
  const [durasi, setDurasi] = useState("2");
  const [catatan, setCatatan] = useState(
    "Utamakan lansia, anak-anak, dan kelompok rentan.",
  );

  const [errors, setErrors] = useState<FieldKey[]>([]);
  const [banner, setBanner] = useState<"success" | "conflict" | null>(null);
  const [assigned, setAssigned] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  const incident =
    INCIDENTS.find((item) => item.id === incidentId) ?? INCIDENTS[0];

  const filteredPeople = ASSIGNMENT_PEOPLE.filter((person) => {
    if (tab !== "Semua" && person.role !== tab) return false;
    if (skill !== "Semua keahlian" && person.skill !== skill) return false;
    if (radius === "< 2 km" && person.distanceKm >= 2) return false;
    if (radius === "2–5 km" && (person.distanceKm < 2 || person.distanceKm > 5))
      return false;
    if (radius === "> 5 km" && person.distanceKm <= 5) return false;
    if (
      query.trim() &&
      !person.name.toLowerCase().includes(query.trim().toLowerCase())
    )
      return false;
    return true;
  });

  const hasResources = filteredPeople.length > 0;
  const selectedPerson =
    hasResources && selectedId
      ? (ASSIGNMENT_PEOPLE.find((person) => person.id === selectedId) ?? null)
      : null;

  const clearError = (field: FieldKey) => {
    setErrors((current) => current.filter((item) => item !== field));
    setDraftSaved(false);
  };

  const handleAssign = () => {
    if (!selectedPerson) return;

    const missing: FieldKey[] = [];
    if (!incidentId) missing.push("kejadian");
    if (!kebutuhan.trim()) missing.push("kebutuhan");
    if (!lokasi.trim()) missing.push("lokasi");
    if (!durasi.trim()) missing.push("durasi");

    setErrors(missing);

    if (missing.length > 0) {
      setBanner(null);
      return;
    }

    if (selectedPerson.availability === "Sibuk") {
      setBanner("conflict");
      setAssigned(false);
      return;
    }

    setBanner("success");
    setAssigned(true);
    setDraftSaved(false);
  };

  const handleDraft = () => {
    setBanner(null);
    setErrors([]);
    setDraftSaved(true);
  };

  const markers: Array<MapMarker> = [];
  const route: Array<{ lat: number; lon: number }> = [];

  if (hasResources) {
    markers.push({
      lat: incident.lat,
      lon: incident.lon,
      label: `${incident.label.split(",")[0]} • ${incident.location.split(",")[0]}`,
      color: "#dc2626",
      icon: "incident",
      showLabel: true,
    });

    for (const unit of UNIT_OFFSETS) {
      markers.push({
        lat: incident.lat + unit.lat,
        lon: incident.lon + unit.lon,
        label: "Unit lapangan",
        color: "#2563eb",
        icon: "team",
        showLabel: false,
      });
    }

    if (selectedPerson) {
      const offset = PERSON_OFFSET[selectedPerson.id] ?? {
        lat: 0,
        lon: 0,
      };
      const personPoint = {
        lat: incident.lat + offset.lat,
        lon: incident.lon + offset.lon,
      };

      markers.push({
        lat: personPoint.lat,
        lon: personPoint.lon,
        label: `${selectedPerson.name} • ${selectedPerson.distance}`,
        color: "#f97316",
        icon: "resource",
        showLabel: true,
      });

      route.push(
        { lat: incident.lat, lon: incident.lon },
        { lat: incident.lat, lon: personPoint.lon },
        personPoint,
      );
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[11px] leading-4 text-[#9ca3af]">
            <Link href="/penugasan/pantau" className="hover:text-[#6b7280]">
              Penugasan
            </Link>
            <span aria-hidden>/</span>
            <span>Buat penugasan</span>
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-2.5">
            <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937] sm:text-[26px] sm:leading-[34px]">
              Buat Penugasan
            </h1>
            {assigned ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-700">
                <span className="size-1.5 rounded-full bg-green-600" />
                Ditugaskan
              </span>
            ) : null}
          </div>
        </div>

        <Link
          href="/penugasan/pantau"
          className="inline-flex h-9 shrink-0 items-center justify-center self-start rounded-[8px] border border-[#d1d5db] bg-white px-4 text-[12px] font-semibold text-[#1f2937] transition hover:bg-[#f9fafb]"
        >
          Kembali
        </Link>
      </div>

      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-[330px_minmax(0,1fr)_320px]">
        <PkdCard
          padding={false}
          className="flex min-w-0 flex-col overflow-hidden"
        >
          <div className="px-4 pb-3 pt-4">
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Petugas &amp; relawan tersedia
            </h2>

            <div className="relative mt-3">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#9ca3af]"
                aria-hidden
              />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari nama petugas atau relawan"
                aria-label="Cari nama petugas atau relawan"
                className="h-10 w-full rounded-[8px] border border-[#d1d5db] bg-white pl-9 pr-3 text-[12px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </div>

            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {TABS.map((item) => {
                const active = tab === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTab(item)}
                    aria-pressed={active}
                    className={`inline-flex h-8 items-center justify-center whitespace-nowrap rounded-[8px] border px-1.5 text-[10px] font-medium transition ${
                      active
                        ? "border-brand-300 bg-brand-50 text-brand-700"
                        : "border-[#e5e7eb] bg-white text-[#6b7280] hover:bg-[#f9fafb]"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {[
                {
                  value: skill,
                  options: SKILLS,
                  onChange: setSkill,
                  label: "Keahlian",
                },
                {
                  value: radius,
                  options: RADII,
                  onChange: setRadius,
                  label: "Jarak",
                },
              ].map((filter) => (
                <span key={filter.label} className="relative block">
                  <select
                    value={filter.value}
                    onChange={(event) => filter.onChange(event.target.value)}
                    aria-label={filter.label}
                    className="h-9 w-full appearance-none rounded-[8px] border border-[#d1d5db] bg-white pl-3 pr-8 text-[11px] text-[#374151] outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  >
                    {filter.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[#6b7280]"
                    aria-hidden
                  />
                </span>
              ))}
            </div>
          </div>

          {hasResources ? (
            <ul className="flex flex-1 flex-col gap-2 p-3">
              {filteredPeople.map((person) => {
                const selected = person.id === selectedId;
                return (
                  <li key={person.id}>
                    <div
                      className={`rounded-[8px] border px-3 py-2.5 transition ${
                        selected
                          ? "border-brand-500 bg-[#fffaf5]"
                          : "border-[#e5e7eb] bg-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                            selected
                              ? "bg-brand-100 text-brand-600"
                              : "bg-[#f3f4f6] text-[#6b7280]"
                          }`}
                          aria-hidden
                        >
                          {person.initials}
                        </span>

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[12px] font-semibold text-[#1f2937]">
                            {person.name}
                          </p>
                          <p className="truncate text-[11px] leading-4 text-[#6b7280]">
                            {person.role}
                          </p>
                        </div>

                        <button
                          type="button"
                          disabled={!person.selectable}
                          onClick={() =>
                            setSelectedId(selected ? null : person.id)
                          }
                          aria-pressed={selected}
                          className={`inline-flex h-7 shrink-0 items-center justify-center rounded-[6px] px-3 text-[11px] font-semibold transition ${
                            selected
                              ? "bg-brand-500 text-white hover:bg-brand-600"
                              : person.selectable
                                ? "border border-[#d1d5db] bg-white text-[#1f2937] hover:bg-[#f9fafb]"
                                : "cursor-not-allowed border border-[#e5e7eb] bg-[#f9fafb] text-[#c0c4cc]"
                          }`}
                        >
                          {selected ? "Terpilih" : "Pilih"}
                        </button>
                      </div>

                      <div className="mt-1.5 flex items-center justify-between gap-2">
                        <p className="text-[10.5px] leading-4 text-[#9ca3af]">
                          {person.distance} • {person.active} tugas aktif
                        </p>
                        <span
                          className={`inline-flex items-center gap-1.5 text-[10.5px] font-medium ${STATUS_TONE[person.availability]}`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${STATUS_DOT[person.availability]}`}
                          />
                          {person.availability}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center">
              <span className="flex size-10 items-center justify-center rounded-full bg-[#f3f4f6]">
                <ClipboardCheck
                  className="size-5 text-[#6b7280]"
                  aria-hidden
                />
              </span>
              <p className="max-w-[190px] text-[13px] font-semibold leading-[20px] text-[#1f2937]">
                Sumber daya daerah tidak mencukupi
              </p>
              <Link
                href="/eskalasi"
                className="inline-flex h-9 items-center justify-center rounded-[8px] border border-[#d1d5db] bg-white px-4 text-[12px] font-semibold text-[#1f2937] transition hover:bg-[#f9fafb]"
              >
                Ajukan eskalasi
              </Link>
            </div>
          )}
        </PkdCard>

        <div className="flex min-w-0 flex-col gap-3">
          {banner === "success" ? (
            <div className="flex items-start gap-2.5 rounded-[8px] bg-[#ecfdf3] px-3 py-3">
              <CircleCheck
                className="mt-0.5 size-4 shrink-0 text-green-600"
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold leading-5 text-[#166534]">
                  Penugasan berhasil,
                </p>
                <p className="text-[11px] leading-4 text-[#4d7c5f]">
                  notifikasi dikirim ke petugas
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBanner(null)}
                aria-label="Tutup pemberitahuan"
                className="shrink-0 rounded p-0.5 text-[#6b7280] transition hover:bg-black/5"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
          ) : null}

          {banner === "conflict" ? (
            <div className="flex items-start gap-2.5 rounded-[8px] bg-[#fffbeb] px-3 py-3">
              <TriangleAlert
                className="mt-0.5 size-4 shrink-0 text-amber-600"
                aria-hidden
              />
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-semibold leading-5 text-[#92400e]">
                  Petugas tidak tersedia atau bentrok,
                </p>
                <p className="text-[11px] leading-4 text-[#a16207]">
                  pilih petugas lain
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBanner(null)}
                aria-label="Tutup pemberitahuan"
                className="shrink-0 rounded p-0.5 text-[#6b7280] transition hover:bg-black/5"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>
          ) : null}

          <PkdCard className="flex flex-col gap-2.5">
            <label className="block">
              <span className={labelClass}>
                Kejadian {requiredStar}
              </span>
              <span className="relative block">
                <select
                  value={incidentId}
                  onChange={(event) => {
                    setIncidentId(event.target.value);
                    clearError("kejadian");
                  }}
                  aria-invalid={errors.includes("kejadian")}
                  aria-label="Kejadian"
                  className={`h-10 w-full appearance-none rounded-[8px] border bg-white pl-3 pr-[96px] text-[13px] text-[#1f2937] outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 ${
                    errors.includes("kejadian")
                      ? "border-red-400"
                      : "border-[#d1d5db]"
                  }`}
                >
                  {INCIDENTS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <span className="pointer-events-none absolute right-9 top-1/2 -translate-y-1/2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-medium ${PRIORITY_TONE[incident.priority]}`}
                  >
                    <span className="size-1 rounded-full bg-current" />
                    {incident.priority}
                  </span>
                </span>
                <ChevronDown
                  className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]"
                  aria-hidden
                />
              </span>
              {errors.includes("kejadian") ? (
                <span className="mt-1 block text-[11px] leading-4 text-red-600">
                  Wajib diisi
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className={labelClass}>
                Kebutuhan penanganan {requiredStar}
              </span>
              <textarea
                value={kebutuhan}
                onChange={(event) => {
                  setKebutuhan(event.target.value);
                  clearError("kebutuhan");
                }}
                rows={2}
                aria-invalid={errors.includes("kebutuhan")}
                className={`min-h-[74px] w-full resize-none rounded-[8px] border bg-white px-3 py-2.5 text-[13px] leading-[19px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 ${
                  errors.includes("kebutuhan")
                    ? "border-red-400"
                    : "border-[#d1d5db]"
                }`}
              />
              {errors.includes("kebutuhan") ? (
                <span className="mt-1 block text-[11px] leading-4 text-red-600">
                  Wajib diisi
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className={labelClass}>
                Lokasi {requiredStar}
              </span>
              <span className="relative block">
                <MapPin
                  className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]"
                  aria-hidden
                />
                <input
                  value={lokasi}
                  onChange={(event) => {
                    setLokasi(event.target.value);
                    clearError("lokasi");
                  }}
                  placeholder="Cari lokasi penugasan"
                  aria-invalid={errors.includes("lokasi")}
                  className={`h-10 w-full rounded-[8px] border bg-white pl-9 pr-3 text-[13px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 ${
                    errors.includes("lokasi")
                      ? "border-red-400"
                      : "border-[#d1d5db]"
                  }`}
                />
              </span>
              {errors.includes("lokasi") ? (
                <span className="mt-1 block text-[11px] leading-4 text-red-600">
                  Wajib diisi
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className={labelClass}>
                Durasi {requiredStar}
              </span>
              <span className="relative block">
                <input
                  value={durasi}
                  onChange={(event) => {
                    setDurasi(event.target.value);
                    clearError("durasi");
                  }}
                  inputMode="numeric"
                  aria-invalid={errors.includes("durasi")}
                  className={`h-10 w-full rounded-[8px] border bg-white pl-3 pr-12 text-[13px] text-[#1f2937] outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 ${
                    errors.includes("durasi")
                      ? "border-red-400"
                      : "border-[#d1d5db]"
                  }`}
                />
                <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[12px] text-[#6b7280]">
                  jam
                </span>
              </span>
              {errors.includes("durasi") ? (
                <span className="mt-1 block text-[11px] leading-4 text-red-600">
                  Wajib diisi
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className={labelClass}>Catatan (opsional)</span>
              <textarea
                value={catatan}
                onChange={(event) => {
                  setCatatan(event.target.value);
                  setDraftSaved(false);
                }}
                rows={2}
                className="min-h-[70px] w-full resize-none rounded-[8px] border border-[#d1d5db] bg-white px-3 py-2.5 text-[13px] leading-[19px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
              />
            </label>

            <div className="rounded-[8px] border border-[#e5e7eb] bg-[#f9fafb] px-3 py-2.5">
              <p className="text-[11px] leading-4 text-[#6b7280]">
                Petugas dipilih
              </p>
              <div className="mt-0.5 flex items-baseline justify-between gap-3">
                <p
                  className={`truncate text-[13px] ${
                    selectedPerson
                      ? "font-semibold text-[#1f2937]"
                      : "font-normal text-[#9ca3af]"
                  }`}
                >
                  {selectedPerson
                    ? selectedPerson.name
                    : "Belum ada petugas dipilih"}
                </p>
                {selectedPerson ? (
                  <p className="shrink-0 text-[11px] text-[#6b7280]">
                    {selectedPerson.distance} dari kejadian
                  </p>
                ) : null}
              </div>
            </div>

            <button
              type="button"
              onClick={handleAssign}
              disabled={!selectedPerson}
              className="inline-flex h-11 w-full items-center justify-center rounded-[8px] bg-brand-500 text-[13px] font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-[#f9c9a4] disabled:text-white"
            >
              Tugaskan
            </button>

            <button
              type="button"
              onClick={handleDraft}
              className="inline-flex h-10 w-full items-center justify-center rounded-[8px] border border-[#d1d5db] bg-white text-[12.5px] font-semibold text-[#1f2937] transition hover:bg-[#f9fafb]"
            >
              Simpan sebagai belum ditugaskan
            </button>

            <p
              className={`text-[10.5px] leading-4 ${
                draftSaved ? "text-green-600" : "text-[#9ca3af]"
              }`}
            >
              {draftSaved
                ? "Draf tersimpan dan belum dikirim ke petugas."
                : "Keputusan penugasan tercatat pada log aktivitas PKD."}
            </p>
          </PkdCard>
        </div>

        <PkdCard
          padding={false}
          className="flex min-w-0 flex-col overflow-hidden lg:col-span-2 xl:col-span-1"
        >
          <div className="px-4 pb-3 pt-4">
            <h2 className="text-[14px] font-semibold leading-[22px] text-[#1f2937]">
              Lokasi penugasan
            </h2>
            <p className="mt-0.5 text-[11.5px] leading-4 text-[#6b7280]">
              {incident.location}
            </p>
          </div>

          <div className="px-3">
            <OsmMap
              center={{ lat: incident.lat, lon: incident.lon }}
              zoom={15}
              markers={markers}
              route={route}
              showMarkerLabels
              className="h-[280px] rounded-[8px] xl:h-[420px]"
            />
          </div>

          <ul className="space-y-1.5 px-4 py-3">
            {[
              { color: "bg-red-600", label: "Lokasi kejadian" },
              { color: "bg-blue-600", label: "Posisi petugas" },
              {
                color: "bg-brand-500",
                label: "Petugas dipilih & rute",
              },
            ].map((legend) => (
              <li
                key={legend.label}
                className="flex items-center gap-2 text-[11px] text-[#374151]"
              >
                <span className={`size-1.5 rounded-full ${legend.color}`} />
                {legend.label}
              </li>
            ))}
          </ul>
        </PkdCard>
      </div>
    </div>
  );
}
