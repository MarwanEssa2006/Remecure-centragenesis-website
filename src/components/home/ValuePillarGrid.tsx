import { Droplets, FlaskConical, Layers, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND, VALUE_PILLARS, type ValuePillar } from "@/data/brand";

const ICONS = {
  flask: FlaskConical,
  sparkles: Sparkles,
  droplets: Droplets,
  layers: Layers,
} as const satisfies Record<ValuePillar["iconKey"], unknown>;

/** Glossy pearlescent orb with a gold glyph, standing in for the reference's 3D icons. */
function PearlOrb({ iconKey }: { iconKey: ValuePillar["iconKey"] }) {
  const Icon = ICONS[iconKey];
  return (
    <div
      className="relative mx-auto flex aspect-square w-[min(160px,70%)] items-center justify-center rounded-full"
      style={{
        background:
          "radial-gradient(circle at 30% 24%, #ffffff 0%, #fbf7f1 26%, #f1e8dc 58%, #e2d4c1 86%, #d8c7b0 100%)",
        boxShadow:
          "inset -10px -14px 26px rgba(170,140,100,0.28), inset 10px 12px 22px rgba(255,255,255,0.95), 0 22px 36px -20px rgba(9,54,40,0.35)",
      }}
      aria-hidden="true"
    >
      <span className="absolute left-[20%] top-[14%] h-[18%] w-[28%] -rotate-[28deg] rounded-full bg-white/90 blur-[3px]" />
      <span className="absolute right-[16%] top-[18%] h-[9%] w-[9%] rounded-full bg-brand-gold shadow-[0_0_10px_rgba(212,164,55,0.7)]" />
      <Icon
        className="h-[42%] w-[42%] text-brand-primary drop-shadow-[0_3px_4px_rgba(212,164,55,0.45)]"
        strokeWidth={1.6}
      />
    </div>
  );
}

/** "Why choose" band: orbs scale/drop in on scroll above soft cards. */
export function ValuePillarGrid() {
  return (
    <section
      id="why-choose"
      aria-labelledby="why-choose-title"
      className="overflow-clip bg-white px-4 pb-[clamp(72px,9vw,110px)] pt-[clamp(56px,11vw,115px)]"
    >
      <div className="mx-auto max-w-[960px] text-center">
        <Reveal variant="float-in">
          <h2 id="why-choose-title" className="display-xl">
            Why choose {BRAND.name}?
          </h2>
        </Reveal>
        <Reveal variant="fade">
          <p className="mt-4 text-[clamp(16px,2.45vw,25px)] uppercase leading-[1.5]">
            Considered details in every bottle.
          </p>
        </Reveal>
      </div>

      <ul className="mx-auto mt-[clamp(36px,5vw,56px)] grid max-w-[960px] grid-cols-2 gap-x-[10px] gap-y-8 lg:grid-cols-4 lg:gap-x-[16px]">
        {VALUE_PILLARS.map((pillar) => (
          <li key={pillar.id} className="flex flex-col">
            <div className="sd-orb-in">
              <PearlOrb iconKey={pillar.iconKey} />
            </div>
            <div className="mt-[clamp(28px,6vw,64px)] flex flex-1 flex-col rounded-[10px] bg-card-subtle px-4 py-6 text-center sm:px-5">
              <h3 className="font-sans text-[clamp(16px,1.95vw,20px)] font-bold tracking-[-0.01em] text-ink">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[clamp(14px,1.56vw,16px)] leading-[1.3] text-ink-soft">
                {pillar.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
