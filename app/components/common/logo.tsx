import Image from "next/image";

export interface LogoProps {
  isFull?: boolean;
  size?: number;
  className?: string;
}

export function Logo({ isFull = true, size = 36, className = "" }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <Image
        src="/logo-tabana.webp"
        width={size}
        height={size}
        alt="Tabana"
        className="rounded-[10px]"
        priority
      />
      {isFull ? (
        <div className="leading-none">
          <div className="text-xl font-bold tracking-tight text-gray-900">
            tabana
          </div>
          <div className="mt-1 text-[8px] font-semibold tracking-[0.18em] text-gray-500">
            KOORDINASI BNPB
          </div>
        </div>
      ) : null}
    </div>
  );
}
