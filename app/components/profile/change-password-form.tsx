"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/app/components/ui/button";

const inputClass =
  "h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

type Status = "idle" | "loading" | "success" | "error";

export function ChangePasswordForm() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!current) {
      setStatus("error");
      setMessage("Masukkan kata sandi lama Anda.");
      return;
    }
    if (next.length < 8) {
      setStatus("error");
      setMessage("Kata sandi baru minimal 8 karakter.");
      return;
    }
    if (next !== confirmation) {
      setStatus("error");
      setMessage("Konfirmasi kata sandi baru tidak sama.");
      return;
    }

    setStatus("loading");
    setMessage("");

    // Mock penyimpanan kata sandi. Ganti dengan pemanggilan API.
    await new Promise((resolve) => setTimeout(resolve, 900));

    setStatus("success");
    setMessage("Kata sandi berhasil diperbarui.");
    setCurrent("");
    setNext("");
    setConfirmation("");
  }

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-6">
      <h2 className="text-lg font-semibold text-gray-900">Ubah kata sandi</h2>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        <div className="space-y-1.5">
          <label
            htmlFor="current-password"
            className="block text-[13px] font-medium text-gray-700"
          >
            Kata sandi lama
          </label>
          <input
            id="current-password"
            type="password"
            value={current}
            onChange={(event) => {
              setCurrent(event.target.value);
              setStatus("idle");
            }}
            placeholder="••••••••"
            autoComplete="current-password"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="profile-new-password"
            className="block text-[13px] font-medium text-gray-700"
          >
            Kata sandi baru
          </label>
          <input
            id="profile-new-password"
            type="password"
            value={next}
            onChange={(event) => {
              setNext(event.target.value);
              setStatus("idle");
            }}
            placeholder="••••••••"
            autoComplete="new-password"
            className={inputClass}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="profile-confirm-password"
            className="block text-[13px] font-medium text-gray-700"
          >
            Konfirmasi kata sandi baru
          </label>
          <input
            id="profile-confirm-password"
            type="password"
            value={confirmation}
            onChange={(event) => {
              setConfirmation(event.target.value);
              setStatus("idle");
            }}
            placeholder="••••••••"
            autoComplete="new-password"
            className={inputClass}
          />
        </div>

        {message ? (
          <p
            role={status === "error" ? "alert" : "status"}
            className={`text-xs font-medium ${
              status === "error" ? "text-red-600" : "text-green-600"
            }`}
          >
            {message}
          </p>
        ) : null}

        <div className="flex justify-end pt-1">
          <Button
            type="submit"
            loading={status === "loading"}
            className="px-8"
          >
            Simpan
          </Button>
        </div>
      </form>
    </section>
  );
}
