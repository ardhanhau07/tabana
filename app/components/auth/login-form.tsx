"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";
import { Eye, EyeOff, XCircle } from "lucide-react";
import { Button } from "@/app/components/ui/button";

export type LoginStatus = "idle" | "checking" | "error";

interface LoginFormProps {
  initialStatus?: LoginStatus;
  demo?: boolean;
}

const DEMO_ID = "rina.anggraini";
const DEMO_PASSWORD = "tabana123";

export function LoginForm({
  initialStatus = "idle",
  demo = false,
}: LoginFormProps) {
  const router = useRouter();
  const [status, setStatus] = useState<LoginStatus>(initialStatus);
  const [id, setId] = useState(
    initialStatus === "idle" ? "" : DEMO_ID,
  );
  const [password, setPassword] = useState(
    initialStatus === "idle" ? "" : DEMO_PASSWORD,
  );
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const isChecking = status === "checking";
  const hasError = status === "error";

  function clearError() {
    if (!demo && status === "error") {
      setStatus("idle");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (demo) return;

    if (!id.trim() || !password) {
      setStatus("error");
      return;
    }

    setStatus("checking");

    // Mock pengecekan akun. Ganti dengan pemanggilan API autentikasi.
    await new Promise((resolve) => setTimeout(resolve, 1200));

    const normalizedId = id.trim().toLowerCase();
    if (normalizedId === "ditolak") {
      setStatus("error");
      return;
    }

    const roleId = normalizedId.replace(/[\s_-]+/g, ".");
    if (
      roleId === "pemerintah.daerah" ||
      roleId === "pemda.bandung" ||
      roleId === "pemda"
    ) {
      router.push("/pemerintah/daerah");
      return;
    }

    if (
      roleId === "pemerintah.pusat" ||
      roleId === "maya.kusumawati"
    ) {
      router.push("/pemerintah/pusat");
      return;
    }

    if (
      normalizedId.includes("aditya") ||
      normalizedId.includes("nasional") ||
      normalizedId.includes("pusat")
    ) {
      router.push("/nasional/dashboard");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        Masuk ke Tabana
      </h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
        {hasError ? (
          <div
            role="alert"
            className="flex items-center gap-3 rounded-lg bg-red-50 px-4 py-3 text-sm font-semibold text-red-700"
          >
            <XCircle className="size-5 shrink-0 text-red-600" aria-hidden />
            ID pengguna atau kata sandi salah
          </div>
        ) : null}

        <div className="space-y-2">
          <label
            htmlFor="login-id"
            className="block text-sm font-medium text-gray-700"
          >
            ID pengguna
          </label>
          <input
            id="login-id"
            name="id"
            type="text"
            autoComplete="username"
            placeholder="rina.anggraini"
            value={id}
            onChange={(event) => {
              setId(event.target.value);
              clearError();
            }}
            disabled={isChecking}
            aria-invalid={hasError}
            className={`h-11 w-full rounded-lg border bg-white px-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:ring-2 disabled:bg-gray-100 disabled:text-gray-400 ${
              hasError
                ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
                : "border-gray-300 focus:border-brand-500 focus:ring-brand-500/20"
            }`}
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="login-password"
            className="block text-sm font-medium text-gray-700"
          >
            Kata sandi
          </label>
          <div className="relative">
            <input
              id="login-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                clearError();
              }}
              disabled={isChecking}
              aria-invalid={hasError}
              className={`h-11 w-full rounded-lg border bg-white px-3 pr-11 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:ring-2 disabled:bg-gray-100 disabled:text-gray-400 ${
                hasError
                  ? "border-red-400 focus:border-red-400 focus:ring-red-400/20"
                  : "border-gray-300 focus:border-brand-500 focus:ring-brand-500/20"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              disabled={isChecking}
              aria-label={
                showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"
              }
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-gray-500 transition hover:text-gray-700 disabled:opacity-50"
            >
              {showPassword ? (
                <EyeOff className="size-[18px]" aria-hidden />
              ) : (
                <Eye className="size-[18px]" aria-hidden />
              )}
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pt-1">
          <label className="flex cursor-pointer items-center gap-2 text-[13px] text-gray-700">
            <input
              type="checkbox"
              checked={remember}
              onChange={(event) => setRemember(event.target.checked)}
              disabled={isChecking}
              className="size-4 rounded border-gray-300 accent-brand-500"
            />
            Ingat saya
          </label>
          <Link
            href="/lupa-kata-sandi"
            className="text-[13px] font-medium text-brand-600 transition hover:text-brand-700"
          >
            Lupa kata sandi?
          </Link>
        </div>

        <Button type="submit" loading={isChecking} className="w-full">
          {isChecking ? "Memeriksa akun..." : "Masuk"}
        </Button>
      </form>

      <p className="mt-6 text-[13px] leading-6 text-gray-500">
        Akun dibuat oleh Pusat Komando. Hubungi administrator bila belum
        memiliki akun.
      </p>
    </div>
  );
}
