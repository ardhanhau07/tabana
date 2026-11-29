"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { ClipboardEvent, FormEvent, KeyboardEvent } from "react";
import { Check, Eye, EyeOff, ShieldCheck } from "lucide-react";
import { Button } from "@/app/components/ui/button";

type Step = 1 | 2 | 3;

interface ForgotPasswordFlowProps {
  initialStep?: Step;
}

const inputClass =
  "h-11 w-full rounded-lg border border-gray-300 bg-white px-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export function ForgotPasswordFlow({
  initialStep = 1,
}: ForgotPasswordFlowProps) {
  const [step, setStep] = useState<Step>(initialStep);
  const [id, setId] = useState("rina.anggraini");
  const [code, setCode] = useState<string[]>(Array(6).fill(""));
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);

  const codeValue = code.join("");
  const isCodeComplete = codeValue.length === 6;

  async function nextFromId(event: FormEvent) {
    event.preventDefault();
    if (!id.trim()) {
      setError("Masukkan ID pengguna terlebih dahulu.");
      return;
    }
    setError(null);
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 700));
    setLoading(false);
    setStep(2);
  }

  async function verifyCode(event: FormEvent) {
    event.preventDefault();
    if (!isCodeComplete) {
      setError("Masukkan 6 digit kode verifikasi.");
      return;
    }
    setError(null);
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    setStep(3);
  }

  async function savePassword(event: FormEvent) {
    event.preventDefault();
    if (password.length < 8) {
      setError("Kata sandi baru minimal 8 karakter.");
      return;
    }
    if (password !== confirmation) {
      setError("Konfirmasi kata sandi tidak sama.");
      return;
    }
    setError(null);
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 900));
    setLoading(false);
    setDone(true);
  }

  function updateCode(index: number, rawValue: string) {
    const digits = rawValue.replace(/\D/g, "");
    setError(null);

    if (digits.length > 1) {
      const next = [...code];
      for (let offset = 0; offset < digits.length && index + offset < 6; offset++) {
        next[index + offset] = digits[offset];
      }
      setCode(next);
      const focusIndex = Math.min(index + digits.length, 5);
      inputs.current[focusIndex]?.focus();
      return;
    }

    const next = [...code];
    next[index] = digits.slice(-1);
    setCode(next);
    if (digits && index < 5) {
      inputs.current[index + 1]?.focus();
    }
  }

  function handleCodeKeyDown(
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputs.current[index - 1]?.focus();
    }
    if (event.key === "ArrowRight" && index < 5) {
      event.preventDefault();
      inputs.current[index + 1]?.focus();
    }
  }

  function handleCodePaste(event: ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const digits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!digits) return;
    const next = Array(6).fill("");
    digits.split("").forEach((digit, index) => {
      next[index] = digit;
    });
    setCode(next);
    setError(null);
    inputs.current[Math.min(digits.length, 5)]?.focus();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-[600px] rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
        {done ? (
          <SuccessState />
        ) : (
          <>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Lupa kata sandi
            </h1>

            <Stepper current={step} />

            <div className="mt-8">
              {step === 1 ? (
                <form onSubmit={nextFromId} className="space-y-6" noValidate>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Masukkan ID pengguna
                    </h2>
                    <p className="mt-1.5 text-[13px] text-gray-500">
                      Kami akan mengirim kode verifikasi ke perangkat terdaftar
                      Anda.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="forgot-id"
                      className="block text-sm font-medium text-gray-700"
                    >
                      ID pengguna
                    </label>
                    <input
                      id="forgot-id"
                      type="text"
                      value={id}
                      onChange={(event) => {
                        setId(event.target.value);
                        setError(null);
                      }}
                      placeholder="rina.anggraini"
                      className={inputClass}
                      autoComplete="username"
                    />
                  </div>

                  {error ? <FormError message={error} /> : null}

                  <Button type="submit" loading={loading} className="w-full">
                    Lanjutkan
                  </Button>
                </form>
              ) : null}

              {step === 2 ? (
                <form onSubmit={verifyCode} className="space-y-6" noValidate>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Masukkan kode verifikasi
                    </h2>
                    <p className="mt-1.5 text-[13px] text-gray-500">
                      Masukkan kode 6 digit untuk ID {id || "rina.anggraini"}.
                    </p>
                  </div>

                  <div className="flex gap-2.5 sm:gap-3">
                    {code.map((digit, index) => (
                      <input
                        key={index}
                        ref={(element) => {
                          inputs.current[index] = element;
                        }}
                        value={digit}
                        onChange={(event) =>
                          updateCode(index, event.target.value)
                        }
                        onKeyDown={(event) => handleCodeKeyDown(index, event)}
                        onPaste={handleCodePaste}
                        inputMode="numeric"
                        autoComplete={index === 0 ? "one-time-code" : "off"}
                        maxLength={1}
                        aria-label={`Digit kode ${index + 1}`}
                        className="h-12 w-12 shrink-0 rounded-lg border border-gray-200 bg-white text-center text-lg font-semibold text-gray-900 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                      />
                    ))}
                  </div>

                  {error ? <FormError message={error} /> : null}

                  <Button type="submit" loading={loading} className="w-full">
                    Verifikasi
                  </Button>
                </form>
              ) : null}

              {step === 3 ? (
                <form onSubmit={savePassword} className="space-y-6" noValidate>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      Buat kata sandi baru
                    </h2>
                    <p className="mt-1.5 text-[13px] text-gray-500">
                      Gunakan minimal 8 karakter agar akun Anda tetap aman.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="new-password"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Kata sandi baru
                    </label>
                    <div className="relative">
                      <input
                        id="new-password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(event) => {
                          setPassword(event.target.value);
                          setError(null);
                        }}
                        placeholder="••••••••"
                        autoComplete="new-password"
                        className={`${inputClass} pr-11`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={
                          showPassword
                            ? "Sembunyikan kata sandi"
                            : "Tampilkan kata sandi"
                        }
                        className="absolute inset-y-0 right-0 flex w-11 items-center justify-center rounded-r-lg text-gray-500 transition hover:text-gray-700"
                      >
                        {showPassword ? (
                          <EyeOff className="size-[18px]" aria-hidden />
                        ) : (
                          <Eye className="size-[18px]" aria-hidden />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="confirm-password"
                      className="block text-sm font-medium text-gray-700"
                    >
                      Konfirmasi kata sandi baru
                    </label>
                    <input
                      id="confirm-password"
                      type={showPassword ? "text" : "password"}
                      value={confirmation}
                      onChange={(event) => {
                        setConfirmation(event.target.value);
                        setError(null);
                      }}
                      placeholder="••••••••"
                      autoComplete="new-password"
                      className={inputClass}
                    />
                  </div>

                  {error ? <FormError message={error} /> : null}

                  <Button type="submit" loading={loading} className="w-full">
                    Simpan kata sandi
                  </Button>
                </form>
              ) : null}
            </div>

            <div className="mt-6 text-center">
              <Link
                href="/"
                className="text-[13px] font-medium text-brand-600 transition hover:text-brand-700"
              >
                Kembali ke login
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function Stepper({ current }: { current: Step }) {
  const steps: Array<{ step: Step; title: string }> = [
    { step: 1, title: "ID pengguna" },
    { step: 2, title: "Kode verifikasi" },
    { step: 3, title: "Kata sandi baru" },
  ];

  return (
    <div className="mt-6 rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 sm:gap-2.5">
        {steps.map((item, index) => {
          const state =
            item.step < current
              ? "done"
              : item.step === current
                ? "current"
                : "upcoming";
          const caption =
            state === "done"
              ? "Selesai"
              : state === "current"
                ? "Saat ini"
                : "Mendatang";

          return (
            <div key={item.step} className="contents">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                    state === "done"
                      ? "bg-green-600 text-white"
                      : state === "current"
                        ? "border-2 border-brand-500 bg-white text-brand-600"
                        : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {state === "done" ? (
                    <Check className="size-3.5" aria-hidden />
                  ) : (
                    item.step
                  )}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-gray-900">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-gray-500">{caption}</div>
                </div>
              </div>
              {index < steps.length - 1 ? (
                <div className="h-px flex-1 border-t border-dashed border-gray-300" />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FormError({ message }: { message: string }) {
  return (
    <p role="alert" className="text-xs font-medium text-red-600">
      {message}
    </p>
  );
}

function SuccessState() {
  return (
    <div className="py-6 text-center">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-green-50 text-green-600">
        <ShieldCheck className="size-7" aria-hidden />
      </div>
      <h1 className="mt-5 text-xl font-bold text-gray-900">
        Kata sandi berhasil diperbarui
      </h1>
      <p className="mx-auto mt-2 max-w-sm text-[13px] leading-6 text-gray-500">
        Silakan masuk kembali menggunakan kata sandi baru Anda.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-11 items-center justify-center rounded-lg bg-brand-500 px-5 text-sm font-semibold text-gray-900 transition hover:bg-brand-600"
      >
        Kembali ke login
      </Link>
    </div>
  );
}
