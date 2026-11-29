import { Droplets, FlaskConical, Layers, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { BRAND, VALUE_PILLARS, type ValuePillar } from "@/data/brand";

function PillarIcon({ iconKey }: { iconKey: ValuePillar["iconKey"] }) {
  const props = {
    className: "h-10 w-10 stroke-[1.6] text-[#093628]",
    "aria-hidden": true as const,
  };
  switch (iconKey) {
    case "flask":
      return <FlaskConical {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "droplets":
      return <Droplets {...props} />;
    case "layers":
      return <Layers {...props} />;
  }
}

/** 4-column standalone pearl orbs above soft off-white cards matching Screenshot 6 and Video 00:04. */
export function ValuePillarGrid() {
  return (
    <section id="why-choose" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1040px] px-6 sm:px-8">
        <Reveal>
          <h2 className="text-center font-display text-[22px] font-normal uppercase tracking-[0.03em] text-[#111111] sm:text-[26px]">
            WHY CHOOSE {BRAND.name}?
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {VALUE_PILLARS.map((pillar, index) => (
            <Reveal
              key={pillar.id}
              variant="scale"
              delayMs={index * 60}
              className="flex h-full flex-col items-center"
            >
              <div
                className="relative flex h-[120px] w-[120px] shrink-0 items-center justify-center rounded-full border border-white/90 shadow-[0_14px_28px_-10px_rgba(9,54,40,0.16)]"
                style={{
                  background:
                    "radial-gradient(circle at 32% 28%, #ffffff 0%, #f5f3f0 60%, #e5e0db 100%)",
                }}
              >
                <span
                  className="absolute right-5 top-5 h-2.5 w-2.5 rounded-full bg-[#D4A437]"
                  aria-hidden="true"
                />
                <PillarIcon iconKey={pillar.iconKey} />
              </div>

              <div className="mt-7 flex w-full flex-1 flex-col rounded-lg bg-[#F9F8F6] px-5 py-6 text-center">
                <h3 className="font-display text-[15px] font-semibold text-[#093628]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[12.5px] leading-[1.6] text-[#4B5563]">
                  {pillar.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
