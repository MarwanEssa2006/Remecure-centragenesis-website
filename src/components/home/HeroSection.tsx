import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { StudioBackdrop } from "@/components/ui/StudioBackdrop";
import { PRODUCTS } from "@/data/products";

const [, ferro, grow] = PRODUCTS;

/**
 * Full-bleed studio hero: a painted sky/stone scene with packshots on pedestals,
 * a slow vertical parallax (view timeline) and a centred frosted card that fades in.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="sd-section relative h-[clamp(640px,105vw,1071px)] w-full overflow-clip"
    >
      {/* Parallax layer — oversized so the ±11% travel never exposes an edge */}
      <div className="sd-parallax-y absolute inset-x-0 -top-[13%] -bottom-[13%]">
        <StudioBackdrop variant="sky" />

        <div className="absolute bottom-[25%] left-[3%] aspect-[701/756] w-[34%] max-w-[380px] sm:left-[6%]">
          <Image
            src={ferro.cutoutPath!}
            alt=""
            fill
            sizes="(max-width: 768px) 34vw, 380px"
            className="object-contain drop-shadow-[0_24px_30px_rgba(80,50,20,0.28)]"
            loading="eager"
          />
        </div>
        <div className="absolute bottom-[34%] right-[3%] aspect-[701/756] w-[32%] max-w-[360px] sm:right-[6%]">
          <Image
            src={grow.cutoutPath!}
            alt=""
            fill
            sizes="(max-width: 768px) 32vw, 360px"
            className="object-contain drop-shadow-[0_24px_30px_rgba(80,50,20,0.28)]"
            loading="eager"
          />
        </div>

        {/* Floating cola-bubble accents */}
        <span className="float-drift absolute left-[38%] top-[24%] h-5 w-5 rounded-full bg-[#F5007A] shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.25)] sm:h-7 sm:w-7" />
        <span
          className="float-drift absolute left-[44%] top-[16%] h-4 w-4 rounded-full bg-brand-gold shadow-[inset_-3px_-3px_6px_rgba(0,0,0,0.2)] sm:h-6 sm:w-6"
          style={{ animationDelay: "-2s" }}
        />
        <span
          className="float-drift absolute right-[30%] top-[40%] h-3 w-3 rounded-full bg-[#00D2E8] shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.2)] sm:h-5 sm:w-5"
          style={{ animationDelay: "-4s" }}
        />
      </div>

      <div className="relative z-10 flex justify-center px-4 pt-[clamp(56px,15vw,157px)]">
        <Reveal
          variant="fade"
          immediate
          durationMs={1200}
          className="glass-panel w-full max-w-[660px] px-5 py-10 text-center sm:px-10 sm:py-[64px]"
        >
          <h1 id="hero-title" className="display-hero mx-auto max-w-[622px]">
            The CENTRAGENESIS Kids collection.
          </h1>

          <p className="mt-6 text-[clamp(13px,1.95vw,20px)] uppercase leading-[1.3]">
            Healthy kids, brighter tomorrows.
          </p>

          <p className="lede mx-auto mt-[clamp(28px,4.4vw,45px)] max-w-[589px]">
            Three targeted 100 mL oral syrups for children.
          </p>
          <p className="lede-secondary mx-auto mt-1 max-w-[589px]">
            Antioxidant, iron and growth support — in one natural cola flavour.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
