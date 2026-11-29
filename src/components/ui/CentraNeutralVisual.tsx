import Image from "next/image";
import { BRAND } from "@/data/brand";
import { cn } from "@/lib/utils";

interface CentraNeutralVisualProps {
  compact?: boolean;
  className?: string;
}

/**
 * Neutral stand-in for Centra Genesis Kids. The supplied carton artwork prints
 * claims that conflict with the product sheet, so it is not displayed until
 * approved artwork is provided (see PENDING_CONFIRMATIONS.md, item 1).
 */
export function CentraNeutralVisual({
  compact = false,
  className,
}: CentraNeutralVisualProps) {
  return (
    <div
      className={cn(
        "flex h-full w-full flex-col items-center justify-center text-center",
        className
      )}
    >
      {/* Amber-glass bottle silhouette */}
      <div
        className={cn(
          "relative flex flex-col items-center",
          compact ? "w-[44%]" : "w-[40%]"
        )}
        aria-hidden="true"
      >
        <div className="h-[0.9em] w-[46%] rounded-t-[4px] bg-[#1b1b1b] [font-size:clamp(10px,3vw,28px)]" />
        <div className="h-[0.35em] w-[40%] bg-[#3a2410] [font-size:clamp(10px,3vw,28px)]" />
        <div className="relative aspect-[3/4] w-full rounded-[18%_18%_10%_10%/12%_12%_6%_6%] bg-gradient-to-br from-[#8a4a12] via-[#5b2e08] to-[#3a1c04] shadow-[0_18px_30px_-16px_rgba(0,0,0,0.45)]">
          <div className="absolute inset-x-[8%] top-[26%] bottom-[16%] flex flex-col items-center justify-center rounded-[4px] bg-white/95 px-1">
            <Image
              src={BRAND.logoTrimPath}
              alt=""
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              className="h-auto w-[46%]"
            />
            <span className="mt-[6%] h-[2px] w-[34%] rounded-full bg-[#00D2E8]" />
          </div>
          <div className="absolute left-[14%] top-[6%] h-[70%] w-[9%] rounded-full bg-white/15" />
        </div>
      </div>

      {!compact && (
        <p className="mt-3 text-[11px] uppercase tracking-[0.02em] text-ink-muted">
          Packaging visual pending approval
        </p>
      )}
    </div>
  );
}
