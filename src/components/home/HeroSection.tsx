import Image from "next/image";
import { BRAND } from "@/data/brand";

/** Full-bleed sunlit architectural hero matching Screenshot 1 proportions and frosted overlay card. */
export function HeroSection() {
  return (
    <section className="relative flex min-h-[520px] w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFE8DF] via-[#E9F1F8] to-[#CBE3FA] px-5 py-20 sm:min-h-[560px] lg:min-h-[600px]">
      {/* Subtle architectural arch and warm sunlit stone pedestals matching Screenshot 1 */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 top-0 h-full w-1/2 bg-gradient-to-r from-[#E6DDD1]/80 via-[#EFE9E1]/50 to-transparent" />
        <div className="absolute left-[14%] top-8 hidden h-[86%] w-[240px] rounded-t-full border-[18px] border-[#EAE1D6]/70 bg-gradient-to-b from-[#9ED2FB]/35 to-[#DDF0FD]/20 lg:block" />
        <div className="absolute bottom-0 left-0 h-32 w-[38%] bg-gradient-to-t from-[#E5DBD0] to-[#F7F3EE]/85" />
        <div className="absolute bottom-0 right-0 h-36 w-[36%] bg-gradient-to-t from-[#E5DBD0] to-[#F7F3EE]/85" />
      </div>

      {/* Left pedestal verified packshot (Ferro Genesis Kids) */}
      <div
        className="pointer-events-none absolute bottom-4 left-[4%] hidden w-[210px] sm:block md:w-[240px] lg:left-[8%] lg:w-[280px]"
        aria-hidden="true"
      >
        <div className="relative aspect-[6/5] w-full">
          <Image
            src="/images/products/ferro-genesis-kids.jpg"
            alt=""
            fill
            sizes="280px"
            className="object-contain mix-blend-multiply"
            priority
          />
        </div>
      </div>

      {/* Right pedestal verified packshot (Grow Genesis Kids) */}
      <div
        className="pointer-events-none absolute bottom-4 right-[4%] hidden w-[210px] sm:block md:w-[240px] lg:right-[8%] lg:w-[280px]"
        aria-hidden="true"
      >
        <div className="relative aspect-[6/5] w-full">
          <Image
            src="/images/products/grow-genesis-kids.jpg"
            alt=""
            fill
            sizes="280px"
            className="object-contain mix-blend-multiply"
            priority
          />
        </div>
      </div>

      {/* Dead-center frosted glass card matching Screenshot 1 */}
      <div className="relative z-10 w-full max-w-[500px] rounded-[8px] border border-white/55 bg-white/60 px-7 py-11 text-center backdrop-blur-2xl sm:px-12 sm:py-14">
        <h1 className="font-display text-[30px] font-medium uppercase leading-[1.08] tracking-[0.01em] text-black sm:text-[42px]">
          {BRAND.name}
          <br />
          KIDS ORAL SYRUP
          <br />
          COLLECTION.
        </h1>

        <p className="mt-4 text-[13px] font-normal uppercase tracking-[0.04em] text-[#111111] sm:text-[14px]">
          HEALTHY KIDS, BRIGHTER TOMORROWS.
        </p>

        <div className="mt-8 space-y-0.5 text-[11.5px] leading-relaxed sm:text-[12px]">
          <p className="font-semibold text-[#111111]">
            Three targeted 100 mL cola-flavoured oral syrups.
          </p>
          <p className="font-normal text-[#222222]">
            Formulated for daily children&apos;s nutritional support.
          </p>
        </div>
      </div>
    </section>
  );
}
