"use client";

import { useState } from "react";
import { Cross, Droplet, House, Send } from "lucide-react";

interface LokasiItem {
  id: string;
  name: string;
  fullName: string;
  sub: string;
  jenis: string;
  kapasitasLabel: string;
  kapasitasValue: string;
  kapasitasUnitLabel: string;
  koordinat: string;
  status: string;
  catatan: string;
}

const INITIAL_LOKASI: LokasiItem[] = [
  {
    id: "ZE-01",
    name: "Zona evakuasi RW 05",
    fullName: "Zona evakuasi RW 05 Dayeuhkolot",
    sub: "ZE-01 · RW 05",
    jenis: "Evakuasi",
    kapasitasLabel: "42 jiwa",
    kapasitasValue: "42",
    kapasitasUnitLabel: "Kapasitas (jiwa)",
    koordinat: "−6.9882, 107.6218",
    status: "Aktif",
    catatan:
      "Titik kumpul utama warga RW 05. Jalur evakuasi melalui sisi utara.",
  },
  {
    id: "AB-01",
    name: "Pos air bersih",
    fullName: "Pos air bersih Balai Desa",
    sub: "AB-01 · Balai desa",
    jenis: "Air bersih",
    kapasitasLabel: "2.000 L",
    kapasitasValue: "2.000",
    kapasitasUnitLabel: "Kapasitas (liter)",
    koordinat: "−6.9896, 107.6245",
    status: "Aktif",
    catatan:
      "Akses melalui jalan desa sisi utara. Distribusi 10.00–16.00 WIB.",
  },
  {
    id: "TM-01",
    name: "Tenda medis",
    fullName: "Tenda medis Lapangan Desa",
    sub: "TM-01 · Lapangan",
    jenis: "Medis",
    kapasitasLabel: "12 bed",
    kapasitasValue: "12",
    kapasitasUnitLabel: "Kapasitas (bed)",
    koordinat: "−6.9874, 107.6261",
    status: "Aktif",
    catatan:
      "Siaga 24 jam bersama tim medis Puskesmas Dayeuhkolot.",
  },
];

export function ZonaDistribusiContent() {
  const [lokasiList, setLokasiList] = useState<LokasiItem[]>(INITIAL_LOKASI);
  const [selectedId, setSelectedId] = useState("AB-01");
  const [savedToast, setSavedToast] = useState(false);

  const selectedItem =
    lokasiList.find((item) => item.id === selectedId) ?? lokasiList[1];

  const [formName, setFormName] = useState(selectedItem.fullName);
  const [formJenis, setFormJenis] = useState(selectedItem.jenis);
  const [formKoordinat, setFormKoordinat] = useState(selectedItem.koordinat);
  const [formKapasitas, setFormKapasitas] = useState(
    selectedItem.kapasitasValue,
  );
  const [formStatus, setFormStatus] = useState(selectedItem.status);
  const [formCatatan, setFormCatatan] = useState(selectedItem.catatan);

  function selectLokasi(item: LokasiItem) {
    setSelectedId(item.id);
    setFormName(item.fullName);
    setFormJenis(item.jenis);
    setFormKoordinat(item.koordinat);
    setFormKapasitas(item.kapasitasValue);
    setFormStatus(item.status);
    setFormCatatan(item.catatan);
    setSavedToast(false);
  }

  function handleSave() {
    setLokasiList((prev) =>
      prev.map((item) =>
        item.id === selectedItem.id
          ? {
              ...item,
              fullName: formName,
              jenis: formJenis,
              koordinat: formKoordinat,
              kapasitasValue: formKapasitas,
              status: formStatus,
              catatan: formCatatan,
            }
          : item,
      ),
    );
    setSavedToast(true);
  }

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-4 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h1 className="text-[28px] font-semibold leading-[36px] text-[#1f2937]">
            Zona spesifik &amp; titik distribusi
          </h1>
          <p className="text-[13px] leading-[20px] text-[#f97316]">
            KJ-018 · Dayeuhkolot, Kabupaten Bandung · Pengaturan zona dan
            dukungan lapangan.
          </p>
        </div>

        <span className="inline-flex h-[28px] w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#f9fafb] px-2.5 text-[12px] font-medium text-[#6b7280]">
          <span className="size-[5px] rounded-full bg-[#6b7280]" />
          PKD Kabupaten Bandung
        </span>
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start">
        {/* Left column */}
        <div className="flex w-full flex-col gap-4 xl:w-[720px] xl:shrink-0">
          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Zona evakuasi Dayeuhkolot
            </h2>

            <div className="overflow-x-auto rounded-[8px]">
              <div className="relative h-[252px] w-[688px] overflow-hidden rounded-[8px] bg-[#eef2eb]">
                <div className="absolute left-0 top-0 h-[360px] w-[800px]">
                  <div className="absolute inset-[15%_24.2%_35%_20.6%]">
                    <img
                      alt=""
                      className="block max-w-none"
                      src="/assets/nasional/jaringan-jalan.svg"
                    />
                  </div>
                </div>

                <div className="absolute left-0 top-0 h-[360px] w-[800px]">
                  <div className="absolute inset-[-2.61%_-1.46%_-3.75%_-0.81%]">
                    <img
                      alt=""
                      className="block max-w-none"
                      src="/assets/nasional/sungai-citarum.svg"
                    />
                  </div>
                </div>

                <p className="absolute left-[30px] top-[32px] text-[12px] font-semibold text-[#7b877a]">
                  KABUPATEN BANDUNG
                </p>
                <p className="absolute left-[190px] top-[181px] text-[11px] text-[#668a9a]">
                  Citarum
                </p>

                {/* Pin Evakuasi */}
                <div className="absolute left-[90px] top-[136px] flex items-start">
                  <div className="relative flex h-[58px] w-[48px] flex-col items-center">
                    <div className="relative h-[54px] w-[44px]">
                      <div className="absolute inset-[-11.11%_-18.18%_-18.52%_-18.18%]">
                        <img
                          alt=""
                          className="block max-w-none"
                          src="/assets/nasional/pin-evakuasi.svg"
                        />
                      </div>
                    </div>
                    <div className="absolute left-[10px] top-[10px] flex size-[28px] items-center justify-center rounded-[14px] bg-white">
                      <House className="size-[17px] text-[#16a34a]" />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-[12px] left-[16px] flex items-center gap-2 rounded-[6px] bg-white p-2">
                  <span className="size-1.5 rounded-full bg-[#16a34a]" />
                  <p className="text-[11px] leading-none text-[#6b7280]">
                    Peta operasional • Citarum
                  </p>
                </div>

                <div className="absolute left-[140px] top-[60px] h-[145px] w-[225px]">
                  <img
                    alt="Zona evakuasi"
                    className="block max-w-none"
                    width={225}
                    height={145}
                    src="/assets/nasional/zona-evakuasi.png"
                  />
                </div>

                <div className="absolute left-[390px] top-[25px] h-[90px] w-[150px]">
                  <img
                    alt="Zona aman"
                    className="block max-w-none"
                    width={150}
                    height={90}
                    src="/assets/nasional/zona-aman.png"
                  />
                </div>

                <div className="absolute left-[185px] top-[70px] rounded-[4px] bg-[#fff7ed] p-[5px]">
                  <p className="text-[11px] font-semibold leading-none text-[#9a3412]">
                    ZE-01 · Evakuasi RW 05
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => selectLokasi(lokasiList[1])}
                  className="absolute left-[360px] top-[98px] flex items-center gap-1.5 rounded-[8px] border border-[#2563eb] bg-[#eff6ff] p-2 transition hover:bg-blue-100"
                >
                  <Droplet className="size-[18px] text-[#2563eb]" />
                  <span className="text-[11px] font-semibold leading-none text-[#2563eb]">
                    AB-01
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => selectLokasi(lokasiList[2])}
                  className="absolute left-[495px] top-[47px] flex items-center gap-1.5 rounded-[8px] border border-[#dc2626] bg-[#fef2f2] p-2 transition hover:bg-red-100"
                >
                  <Cross className="size-[18px] text-[#dc2626]" />
                  <span className="text-[11px] font-semibold leading-none text-[#dc2626]">
                    TM-01
                  </span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#ffedd5] px-2.5 text-[12px] font-medium text-[#9a3412]">
                <span className="size-[5px] rounded-full bg-[#9a3412]" />
                Zona evakuasi
              </span>
              <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f0fdf4] px-2.5 text-[12px] font-medium text-[#16a34a]">
                <span className="size-[5px] rounded-full bg-[#16a34a]" />
                Zona aman
              </span>

              <span className="inline-flex items-center gap-1 text-[11px] text-black">
                <House className="size-4 text-[#16a34a]" />
                Evakuasi
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-black">
                <Droplet className="size-4 text-[#2563eb]" />
                Air bersih
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] text-black">
                <Cross className="size-4 text-[#dc2626]" />
                Tenda medis
              </span>
            </div>
          </section>

          <section className="overflow-hidden rounded-[12px] border border-[#e5e7eb] bg-white">
            <div className="flex flex-col gap-1 p-4">
              <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
                Zona &amp; titik terdaftar
              </h2>
              <p className="text-[12px] leading-none text-[#6b7280]">
                3 lokasi · {selectedItem.id} dipilih untuk diubah
              </p>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[640px]">
                <div className="flex h-[36px] items-center gap-3 bg-[#f9fafb] px-4 text-[12px] text-[#6b7280]">
                  <p className="min-w-0 flex-1">Nama / ID</p>
                  <p className="w-[160px] shrink-0">Jenis</p>
                  <p className="w-[85px] shrink-0">Kapasitas</p>
                  <p className="w-[185px] shrink-0">Status</p>
                  <p className="w-[55px] shrink-0">Aksi</p>
                </div>

                {lokasiList.map((item) => {
                  const isSelected = item.id === selectedItem.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => selectLokasi(item)}
                      className={`flex h-[64px] cursor-pointer items-center gap-3 border-t border-[#e5e7eb] px-4 transition ${
                        isSelected ? "bg-[#eff6ff]" : "bg-white hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex min-w-0 flex-1 flex-col gap-1 leading-none">
                        <p className="text-[13px] text-[#1f2937]">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#6b7280]">{item.sub}</p>
                      </div>

                      <p className="w-[160px] shrink-0 text-[13px] text-[#6b7280]">
                        {item.jenis}
                      </p>

                      <div className="w-[85px] shrink-0">
                        <span className="inline-flex h-[28px] items-center rounded-full bg-white px-2.5 text-[13px] font-medium text-[#1f2937]">
                          {item.kapasitasLabel}
                        </span>
                      </div>

                      <div className="w-[185px] shrink-0">
                        <span className="inline-flex h-[28px] items-center gap-1.5 rounded-full bg-[#f9fafb] px-2.5 text-[13px] font-medium text-[#1f2937]">
                          <span className="size-1.5 rounded-full bg-[#16a34a]" />
                          {item.status}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          selectLokasi(item);
                        }}
                        className="w-[55px] shrink-0 text-left text-[13px] text-[#6b7280] hover:text-[#1f2937]"
                      >
                        Ubah
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <section className="flex flex-col gap-2 rounded-[12px] border border-[#e5e7eb] bg-white p-4 shadow-[0px_2px_3px_rgba(31,41,55,0.05)]">
            <h2 className="text-[16px] font-semibold leading-none text-[#1f2937]">
              Ubah titik distribusi
            </h2>
            <p className="text-[13px] leading-[20px] text-[#6b7280]">
              {selectedItem.id} · {selectedItem.name} · Data terpilih
            </p>

            <div className="flex flex-col gap-2 pt-1">
              <label
                htmlFor="lokasi-nama"
                className="text-[14px] leading-none text-[#1f2937]"
              >
                Nama titik
              </label>
              <input
                id="lokasi-nama"
                type="text"
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                className="h-[48px] w-full rounded-[8px] border border-[#e5e7eb] bg-white px-3 text-[14px] text-[#1f2937] outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="lokasi-jenis"
                className="text-[14px] leading-none text-[#1f2937]"
              >
                Jenis titik
              </label>
              <input
                id="lokasi-jenis"
                type="text"
                value={formJenis}
                onChange={(e) => setFormJenis(e.target.value)}
                className="h-[48px] w-full rounded-[8px] border border-[#e5e7eb] bg-white px-3 text-[14px] text-[#1f2937] outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20"
              />
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="lokasi-koordinat"
                className="text-[14px] leading-none text-[#1f2937]"
              >
                Koordinat
              </label>
              <input
                id="lokasi-koordinat"
                type="text"
                value={formKoordinat}
                onChange={(e) => setFormKoordinat(e.target.value)}
                className="h-[48px] w-full rounded-[8px] border border-[#e5e7eb] bg-white px-3 text-[14px] text-[#1f2937] outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="lokasi-kapasitas"
                  className="text-[14px] leading-none text-[#1f2937]"
                >
                  {selectedItem.kapasitasUnitLabel}
                </label>
                <input
                  id="lokasi-kapasitas"
                  type="text"
                  value={formKapasitas}
                  onChange={(e) => setFormKapasitas(e.target.value)}
                  className="h-[48px] w-full rounded-[8px] border border-[#e5e7eb] bg-white px-3 text-[14px] text-[#1f2937] outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="lokasi-status"
                  className="text-[14px] leading-none text-[#1f2937]"
                >
                  Status
                </label>
                <input
                  id="lokasi-status"
                  type="text"
                  value={formStatus}
                  onChange={(e) => setFormStatus(e.target.value)}
                  className="h-[48px] w-full rounded-[8px] border border-[#e5e7eb] bg-white px-3 text-[14px] text-[#1f2937] outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label
                htmlFor="lokasi-catatan"
                className="text-[14px] leading-none text-[#1f2937]"
              >
                Catatan lokasi
              </label>
              <textarea
                id="lokasi-catatan"
                rows={3}
                value={formCatatan}
                onChange={(e) => setFormCatatan(e.target.value)}
                className="min-h-[88px] w-full rounded-[8px] border border-[#e5e7eb] bg-white p-3 text-[14px] leading-[1.5] text-[#1f2937] outline-none focus:border-[#f97316] focus:ring-2 focus:ring-[#f97316]/20"
              />
              <p className="text-[13px] leading-none text-[#6b7280]">
                {savedToast
                  ? "Perubahan berhasil disimpan."
                  : "Perubahan hanya berlaku setelah disimpan."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => selectLokasi(selectedItem)}
                className="inline-flex h-[40px] items-center justify-center rounded-[8px] border border-[#e5e7eb] bg-white px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-gray-50"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex h-[40px] items-center justify-center gap-2 rounded-[8px] bg-[#f97316] px-4 text-[14px] font-semibold text-[#1f2937] transition hover:bg-[#ea580c]"
              >
                <Send className="size-[18px]" />
                Simpan perubahan
              </button>
            </div>
          </section>

          <p className="text-[13px] leading-[20px] text-[#6b7280]">
            Perubahan zona atau titik tidak mengubah status Siaga kejadian.
          </p>
        </div>
      </div>
    </div>
  );
}
