import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { StudioBackdrop } from "@/components/ui/StudioBackdrop";
import { cn } from "@/lib/utils";

/**
 * Hero-only versions of the packshots with the studio floor reflection
 * removed (derived from the *-cutout.png files; packaging artwork unchanged),
 * so the packs float cleanly against the sky.
 */
const HERO_IMAGES = {
  ferro: { src: "/images/products/ferro-genesis-kids-hero.png", aspect: "710 / 715" },
  grow: { src: "/images/products/grow-genesis-kids-hero.png", aspect: "701 / 717" },
} as const;

/**
 * A packshot floating in the hero scene. The outer element follows the
 * reader's scroll (sd-follow-*), the inner one bobs gently (float-drift).
 * Width is capped by viewport height so the whole pack is visible on load.
 */
function FloatingProduct({
  src,
  aspect,
  className,
  followClass,
  driftDelay,
}: {
  src: string;
  /** width / height of the hero image file */
  aspect: string;
  className: string;
  followClass: "sd-follow-left" | "sd-follow-right";
  driftDelay: string;
}) {
  return (
    <div className={cn("absolute", followClass, className)}>
      <div
        className="float-drift drop-shadow-[0_28px_34px_rgba(20,60,110,0.28)]"
        style={{ animationDelay: driftDelay }}
      >
        <div className="relative w-full" style={{ aspectRatio: aspect }}>
          <Image
            src={src}
            alt=""
            fill
            sizes="(max-width: 640px) 40vw, 30vw"
            className="object-contain"
            loading="eager"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Full-bleed studio hero: painted sky scene with a slow vertical parallax,
 * two packshots that float and travel down with the scroll, and a centred
 * frosted card that fades in. The next section slides over the hero.
 */
export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-title"
      className="sd-section relative h-[clamp(640px,105vw,1071px)] w-full overflow-clip"
    >
      {/* Background parallax layer — oversized so the ±11% travel never exposes an edge */}
      <div className="sd-parallax-y absolute inset-x-0 -top-[13%] -bottom-[13%]">
        <StudioBackdrop variant="sky" />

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

      {/* Floating packshots — behind the card, above the sky */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <FloatingProduct
          src={HERO_IMAGES.ferro.src}
          aspect={HERO_IMAGES.ferro.aspect}
          followClass="sd-follow-left"
          driftDelay="-1s"
          className="left-[2%] top-[350px] w-[38vw] sm:left-[4%] sm:top-[44svh] sm:w-[min(30vw,44svh)]"
        />
        <FloatingProduct
          src={HERO_IMAGES.grow.src}
          aspect={HERO_IMAGES.grow.aspect}
          followClass="sd-follow-right"
          driftDelay="-3.5s"
          className="right-[2%] top-[356px] w-[36vw] sm:right-[4%] sm:top-[30svh] sm:w-[min(28vw,42svh)]"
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
