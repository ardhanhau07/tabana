"use client";

import { useState } from "react";
import {
  getGovernmentEscalations,
  type GovernmentScope,
} from "@/app/lib/government";
import { LencanaSiaga } from "@/app/components/nasional/lencana-siaga";

export function GovernmentEscalationsContent({
  scope,
}: {
  scope: GovernmentScope;
}) {
  const escalations = getGovernmentEscalations(scope);
  const [selectedId, setSelectedId] = useState(escalations[0]?.id ?? "");
  const selected =
    escalations.find((escalation) => escalation.id === selectedId) ??
    escalations[0];

  return (
    <div className="mx-auto flex w-full max-w-[1184px] flex-col gap-3 p-4 sm:p-5">
      <header>
        <h1 className="text-[22px] font-semibold leading-7 text-[#1f2937]">
          Status Eskalasi
        </h1>
        <p className="mt-0.5 text-[11px] leading-4 text-[#6b7280]">
          {scope === "pusat"
            ? "Pantau status resmi dan dokumen eskalasi lintas wilayah Indonesia."
            : "Pantau status resmi dan dokumen eskalasi Kabupaten Bandung."}
        </p>
      </header>

      <div className="grid gap-3 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.95fr)]">
        <section className="min-w-0 rounded-[10px] border border-[#e5e7eb] bg-white p-3">
          <h2 className="text-[12px] font-semibold leading-4 text-[#1f2937]">
            Daftar eskalasi
          </h2>
          <p className="mt-0.5 text-[10px] text-[#6b7280]">
            Pratinjau status resmi dan dokumen dari{" "}
            {scope === "pusat" ? "4 wilayah" : "Kabupaten Bandung"}
          </p>

          <div className="mt-2 flex flex-wrap gap-1">
            {(["Siaga 1", "Siaga 2", "Siaga 3", "Siaga 4"] as const).map(
              (level) => (
                <LencanaSiaga
                  key={level}
                  tingkat={level}
                  className="!h-6 !gap-1 !px-2 !text-[9px]"
                />
              ),
            )}
          </div>

          <div className="mt-3 overflow-x-auto">
            <div className="min-w-[530px]">
              <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(80px,.75fr)_minmax(110px,.9fr)] gap-2 border-y border-[#e5e7eb] bg-[#f9fafb] px-2 py-2 text-[9px] font-medium text-[#6b7280]">
                <span>Kejadian / dokumen</span>
                <span>Status resmi</span>
                <span>Status dokumen</span>
              </div>

              <ul>
                {escalations.map((escalation) => {
                  const isSelected = escalation.id === selected?.id;
                  return (
                    <li key={escalation.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(escalation.id)}
                        aria-pressed={isSelected}
                        className={`grid w-full grid-cols-[minmax(0,1.4fr)_minmax(80px,.75fr)_minmax(110px,.9fr)] items-center gap-2 border-b border-[#e5e7eb] px-2 py-2.5 text-left transition last:border-0 ${
                          isSelected
                            ? "bg-[#ffedd5]"
                            : "bg-white hover:bg-[#fffaf5]"
                        }`}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-[10px] font-semibold leading-4 text-[#1f2937]">
                            {escalation.incidentName}
                          </span>
                          <span className="block truncate text-[9px] leading-3 text-[#6b7280]">
                            {escalation.id} · {escalation.region}
                          </span>
                        </span>
                        <span>
                          <LencanaSiaga
                            tingkat={escalation.officialStatus}
                            className="!h-6 !gap-1 !px-2 !text-[9px]"
                          />
                        </span>
                        <span
                          className={`inline-flex w-fit items-center gap-1 rounded-full px-2 py-1 text-[9px] font-medium ${
                            escalation.documentStatus === "Ditetapkan"
                              ? "bg-[#dcfce7] text-[#166534]"
                              : "bg-[#fef3c7] text-[#92400e]"
                          }`}
                        >
                          <span
                            className={`size-1.5 rounded-full ${
                              escalation.documentStatus === "Ditetapkan"
                                ? "bg-[#16a34a]"
                                : "bg-[#eab308]"
                            }`}
                          />
                          {escalation.documentStatus}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <section className="rounded-[10px] border border-[#e5e7eb] bg-white p-3">
          <h2 className="text-[12px] font-semibold leading-4 text-[#1f2937]">
            Riwayat penetapan
          </h2>
          {selected ? (
            <>
              <p className="mt-0.5 border-b border-[#e5e7eb] pb-2 text-[9px] text-[#6b7280]">
                {selected.id} · {selected.incidentName}
              </p>
              <ol className="mt-1">
                {selected.history.map((item, index) => (
                  <li
                    key={`${item.date}-${item.time}`}
                    className="relative grid grid-cols-[9px_1fr] gap-2 border-b border-[#e5e7eb] py-2 last:border-b-0"
                  >
                    <span className="relative flex justify-center">
                      <span
                        className={`mt-1.5 size-2 rounded-full ${
                          index === 0 ? "bg-[#ea580c]" : "bg-[#9ca3af]"
                        }`}
                      />
                      {index < selected.history.length - 1 ? (
                        <span className="absolute bottom-[-9px] top-4 w-px bg-[#e5e7eb]" />
                      ) : null}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                        <p className="text-[9px] font-semibold text-[#1f2937]">
                          {item.date} · {item.time}
                        </p>
                        {index === 0 ? (
                          <span className="text-[8px] text-[#6b7280]">
                            Berlaku saat ini
                          </span>
                        ) : null}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1">
                        <LencanaSiaga
                          tingkat={item.previousStatus}
                          className="!h-6 !gap-1 !px-2 !text-[9px]"
                        />
                        <span className="text-[9px] text-[#6b7280]">→</span>
                        <LencanaSiaga
                          tingkat={item.status}
                          className="!h-6 !gap-1 !px-2 !text-[9px]"
                        />
                      </div>
                      <p className="mt-1 text-[9px] leading-4 text-[#1f2937]">
                        {item.reason}
                      </p>
                      <p className="mt-1 text-[8px] text-[#6b7280]">
                        {item.author} · Pejabat Pemerintah Pusat
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          ) : (
            <p className="mt-4 text-[10px] text-[#6b7280]">
              Belum ada riwayat penetapan untuk wilayah ini.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
