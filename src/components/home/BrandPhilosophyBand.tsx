import Image from "next/image";
import { StudioBackdrop } from "@/components/ui/StudioBackdrop";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/products";

const [, ferro, grow] = PRODUCTS;

/**
 * Philosophy split: a sunlit interior scene drifting horizontally behind a
 * left-hand frosted card that tumbles away in 3D during the second half of
 * its view timeline (cover 50% → 100%), mirroring the reference.
 */
export function BrandPhilosophyBand() {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-title"
      className="sd-section relative min-h-[clamp(720px,85vw,868px)] overflow-clip"
    >
      <div className="sd-parallax-x absolute -inset-x-[9%] inset-y-0">
        <StudioBackdrop variant="interior" />

        <div className="absolute bottom-[12%] right-[33%] aspect-[701/756] w-[28%] max-w-[310px]">
          <Image
            src={ferro.cutoutPath!}
            alt=""
            fill
            sizes="(max-width: 768px) 40vw, 330px"
            className="object-contain drop-shadow-[0_22px_26px_rgba(80,50,20,0.25)]"
          />
        </div>
        <div className="absolute bottom-[10%] right-[7%] aspect-[701/756] w-[26%] max-w-[290px]">
          <Image
            src={grow.cutoutPath!}
            alt=""
            fill
            sizes="(max-width: 768px) 36vw, 290px"
            className="object-contain drop-shadow-[0_22px_26px_rgba(80,50,20,0.25)]"
          />
        </div>
      </div>

      <div className="relative z-10 px-4 pt-[clamp(40px,8vw,84px)] sm:px-5">
        <div className="sd-tumble-out glass-panel w-full max-w-[470px] bg-white/55 px-6 py-8 sm:px-[26px] sm:py-[34px]">
          <h2 id="philosophy-title" className="display-xl">
            Made for brighter tomorrows
          </h2>
          <p className="mt-4 text-[clamp(18px,2.55vw,26px)] uppercase leading-[1.5]">
            Healthy kids, brighter tomorrows.
          </p>

          <p className="mt-5 text-[clamp(16px,1.76vw,18px)] font-medium leading-[1.3]">
            We believe daily nutritional support should fit naturally into a
            child&apos;s routine. That is why every {BRAND.name} Kids formula is
            a 100 mL oral syrup with a natural cola flavour.
          </p>
          <p className="mt-4 text-[clamp(14px,1.56vw,16px)] leading-[1.3]">
            Presented in protective amber glass bottles, across three targeted
            formulations: antioxidant protection, blood health &amp; energy, and
            healthy growth.
          </p>
        </div>
      </div>
    </section>
  );
}
