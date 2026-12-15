import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import type { Priority } from "@/app/lib/pkd";

export const selectClass =
  "h-10 w-full appearance-none rounded-[8px] border border-[#d1d5db] bg-white px-3 pr-9 text-[13px] text-[#1f2937] outline-none transition placeholder:text-[#9ca3af] focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20";

export function PkdCard({
  children,
  className = "",
  padding = true,
}: {
  children: ReactNode;
  className?: string;
  padding?: boolean;
}) {
  return (
    <section
      className={`rounded-[12px] border border-[#e5e7eb] bg-white ${
        padding ? "p-4" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}

export function PageHeader({
  title,
  subtitle,
  action,
  badge,
}: {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  badge?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="text-[24px] font-semibold leading-[32px] text-[#1f2937]">
          {title}
        </h1>
        {subtitle ? (
          <p className="text-[13px] leading-[20px] text-[#6b7280]">{subtitle}</p>
        ) : null}
      </div>
      {action || badge ? (
        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          {badge}
          {action}
        </div>
      ) : null}
    </div>
  );
}

export function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  className?: string;
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-[8px] bg-brand-500 px-4 text-[13px] font-semibold text-white transition hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/40 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

export function OutlineButton({
  children,
  onClick,
  disabled,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-10 items-center justify-center gap-2 rounded-[8px] border border-[#d1d5db] bg-white px-4 text-[13px] font-semibold text-[#1f2937] transition hover:bg-[#f9fafb] disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {children}
    </button>
  );
}

export function FilterSelect({
  label,
  value,
  options,
  onChange,
  className = "",
}: {
  label?: string;
  value: string;
  options: readonly string[];
  onChange?: (value: string) => void;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      {label ? (
        <span className="mb-1 block text-[12px] font-medium text-[#374151]">
          {label}
        </span>
      ) : null}
      <span className="relative block">
        <select
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
          aria-label={label}
          className={selectClass}
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#6b7280]" />
      </span>
    </label>
  );
}

const PRIORITY_STYLES: Record<Priority, string> = {
  Kritis: "bg-red-50 text-red-700 border-red-200",
  Tinggi: "bg-orange-50 text-orange-700 border-orange-200",
  Sedang: "bg-amber-50 text-amber-700 border-amber-200",
  Rendah: "bg-green-50 text-green-700 border-green-200",
};

const PRIORITY_DOTS: Record<Priority, string> = {
  Kritis: "bg-red-600",
  Tinggi: "bg-brand-500",
  Sedang: "bg-amber-500",
  Rendah: "bg-green-600",
};

export function PriorityPill({ priority }: { priority: Priority }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${PRIORITY_STYLES[priority]}`}
    >
      <span className={`size-1.5 rounded-full ${PRIORITY_DOTS[priority]}`} />
      {priority}
    </span>
  );
}

export function StatusPill({
  status,
  tone = "neutral",
}: {
  status: string;
  tone?: "neutral" | "green" | "amber" | "red" | "blue" | "orange";
}) {
  const tones = {
    neutral: "bg-[#f3f4f6] text-[#374151]",
    green: "bg-green-50 text-green-700",
    amber: "bg-amber-50 text-amber-700",
    red: "bg-red-600 text-white",
    blue: "bg-blue-50 text-blue-700",
    orange: "bg-orange-50 text-orange-700",
  } as const;

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${tones[tone]}`}
    >
      <span
        className={`size-1.5 rounded-full ${
          tone === "red"
            ? "bg-white"
            : tone === "green"
              ? "bg-green-600"
              : tone === "amber"
                ? "bg-amber-500"
                : tone === "orange"
                  ? "bg-brand-500"
                  : tone === "blue"
                    ? "bg-blue-600"
                    : "bg-gray-500"
        }`}
      />
      {status}
    </span>
  );
}

export function ProgressBar({
  value,
  tone = "green",
}: {
  value: number;
  tone?: "green" | "amber" | "red";
}) {
  const colors = {
    green: "bg-green-600",
    amber: "bg-amber-500",
    red: "bg-red-600",
  } as const;

  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-[#e5e7eb]">
      <span
        className={`block h-full rounded-full ${colors[tone]}`}
        style={{ width: `${Math.min(100, value)}%` }}
      />
    </span>
  );
}

export function FieldLabel({ children }: { children: ReactNode }) {
  return (
    <span className="mb-1 block text-[12px] font-medium text-[#374151]">
      {children}
    </span>
  );
}
