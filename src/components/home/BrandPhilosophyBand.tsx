import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND } from "@/data/brand";

/** Full-bleed horizontal philosophy split matching Screenshot 4 left-of-center vertical card. */
export function BrandPhilosophyBand() {
  return (
    <section
      id="philosophy"
      className="relative flex min-h-[480px] w-full items-center overflow-hidden bg-gradient-to-r from-[#EDE7DF] via-[#F4F0EA] to-[#DDEAF5] py-14 lg:min-h-[540px]"
    >
      {/* Subtle sunlit studio right-side arch/pedestal framing */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute right-0 top-0 h-full w-[56%] bg-gradient-to-l from-[#CDE3F8]/70 via-[#E7F0F7]/50 to-transparent" />
        <div className="absolute bottom-0 right-0 h-28 w-[60%] bg-gradient-to-t from-[#E8E2DA] to-white/75" />
      </div>

      {/* Right-side crest & verified packshots rising along bottom right */}
      <div
        className="pointer-events-none absolute bottom-3 right-[4%] hidden items-end gap-4 md:flex lg:right-[7%] lg:gap-6"
        aria-hidden="true"
      >
        <div className="mb-12 rounded-xl bg-white/80 p-3 backdrop-blur-sm">
          <Image
            src={BRAND.logoPath}
            alt=""
            width={BRAND.logoWidth}
            height={BRAND.logoHeight}
            className="h-20 w-auto object-contain lg:h-24"
          />
        </div>
        <div className="relative aspect-[6/5] w-[190px] lg:w-[230px]">
          <Image
            src="/images/products/ferro-genesis-kids.jpg"
            alt=""
            fill
            sizes="230px"
            className="object-contain mix-blend-multiply"
          />
        </div>
        <div className="relative aspect-[6/5] w-[190px] lg:w-[230px]">
          <Image
            src="/images/products/grow-genesis-kids.jpg"
            alt=""
            fill
            sizes="230px"
            className="object-contain mix-blend-multiply"
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 sm:px-10">
        <Reveal>
          <div className="max-w-[340px] rounded-[4px] bg-white/90 p-7 backdrop-blur-md sm:p-9">
            <h2 className="font-display text-[28px] font-medium uppercase leading-[1.1] tracking-[0.01em] text-[#111111] sm:text-[34px]">
              MADE FOR
              <br />
              BRIGHTER
              <br />
              TOMORROWS
            </h2>

            <p className="mt-3 text-[12px] font-normal uppercase tracking-[0.04em] text-[#333333]">
              HEALTHY KIDS, BRIGHTER TOMORROWS.
            </p>

            <p className="mt-5 text-[12.5px] leading-[1.6] text-[#222222]">
              We believe daily nutritional support should fit naturally into a
              child&apos;s routine. Every {BRAND.name} Kids formula is created as
              a 100 mL natural cola-flavoured oral syrup kids enjoy taking.
            </p>

            <p className="mt-3 text-[11.5px] leading-[1.6] text-[#666666]">
              Presented in protective amber glass bottles across three targeted
              formulations for antioxidant protection, blood health &amp; energy,
              and healthy growth.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
