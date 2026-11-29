import Image from "next/image";
import { BRAND } from "@/data/brand";
import { cn } from "@/lib/utils";

interface CentraNeutralVisualProps {
  compact?: boolean;
  className?: string;
}

/** Neutral temporary studio stand-in for Centra Genesis Kids until packaging artwork is approved. */
export function CentraNeutralVisual({
  compact = false,
  className,
}: CentraNeutralVisualProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-between rounded-xl border border-[#E5E7EB]/80 bg-gradient-to-b from-[#FAF8F5] via-white to-[#F3EEE8]/70 text-center",
        compact ? "p-3" : "p-6 sm:p-8",
        className
      )}
    >
      <div className="flex w-full items-center justify-between">
        <span className="h-2 w-2 rounded-full bg-[#00D2E8]" aria-hidden="true" />
        <span className="font-display text-[10px] font-semibold uppercase tracking-[0.08em] text-[#007B8A]">
          100 mL Syrup
        </span>
      </div>

      <div className="my-auto flex flex-col items-center py-2">
        <Image
          src={BRAND.logoPath}
          alt={BRAND.name}
          width={BRAND.logoWidth}
          height={BRAND.logoHeight}
          className={cn(
            "w-auto object-contain",
            compact ? "h-8" : "h-12 sm:h-14"
          )}
        />
        <span
          className={cn(
            "rounded-full bg-[#00D2E8]",
            compact ? "my-2 h-0.5 w-7" : "my-3 h-1 w-10"
          )}
          aria-hidden="true"
        />
        <p
          className={cn(
            "font-display font-bold tracking-tight text-[#093628]",
            compact ? "text-xs" : "text-base sm:text-lg"
          )}
        >
          Centra Genesis Kids
        </p>
        {!compact && (
          <p className="mt-1 text-xs text-[#4B5563]">
            100 mg Coenzyme Q10 · 10 mg Vitamin E
          </p>
        )}
      </div>

      <p
        className={cn(
          "rounded-full border border-[#E5E7EB] bg-white/90 px-3 py-1 font-medium text-[#6B7280]",
          compact ? "text-[9px]" : "text-[11px]"
        )}
      >
        Packaging Visual Pending Approval
      </p>
    </div>
  );
}
