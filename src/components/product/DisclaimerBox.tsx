import { Info } from "lucide-react";
import { BRAND } from "@/data/brand";

/** Regulatory disclaimer strip displaying verified packaging compliance notice verbatim. */
export function DisclaimerBox() {
  return (
    <section className="border-t border-[#E5E7EB] bg-white py-10">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <div className="flex items-start gap-3.5 rounded-lg bg-[#F9F8F6] p-5 sm:p-6">
          <Info
            className="mt-0.5 h-5 w-5 shrink-0 text-[#093628]"
            aria-hidden="true"
          />
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.06em] text-[#111111]">
              Supplement Notice
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[#4B5563]">
              {BRAND.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
