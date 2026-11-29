import { Info } from "lucide-react";
import { BRAND } from "@/data/brand";

/** Regulatory disclaimer strip displaying verified packaging compliance notice verbatim. */
export function DisclaimerBox() {
  return (
    <section className="bg-page py-10">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <div className="flex items-start gap-3.5 rounded-[10px] bg-card-subtle p-5 sm:p-6">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-ink"
            aria-hidden="true"
          />
          <div>
            <p className="font-display text-[15px] uppercase tracking-[-0.02em] text-ink">
              Supplement Notice
            </p>
            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
              {BRAND.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
