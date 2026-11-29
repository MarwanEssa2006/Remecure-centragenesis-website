import {
  Atom,
  Brain,
  Droplets,
  HeartPulse,
  Ruler,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { BenefitIconKey, Product } from "@/data/products";

function BenefitIcon({
  iconKey,
  color,
}: {
  iconKey: BenefitIconKey;
  color: string;
}) {
  const props = {
    className: "h-6 w-6 stroke-[1.7]",
    style: { color },
    "aria-hidden": true as const,
  };
  switch (iconKey) {
    case "cell":
      return <Atom {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "sparkles":
      return <Sparkles {...props} />;
    case "droplets":
      return <Droplets {...props} />;
    case "heart":
      return <HeartPulse {...props} />;
    case "zap":
      return <Zap {...props} />;
    case "brain":
      return <Brain {...props} />;
    case "ruler":
      return <Ruler {...props} />;
  }
}

/** Warm beige benefits band harmonized with the homepage orb & card cadence. */
export function BenefitCards({ product }: { product: Product }) {
  return (
    <section className="bg-band-warm py-20 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <Reveal>
          <div className="text-center">
            <p className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
              Documented Benefits
            </p>
            <h2 className="display-lg mt-3">
              {product.name} Support Profile
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {product.benefits.map((benefit, index) => (
            <Reveal
              key={benefit.title}
              variant="fade-up"
              delayMs={index * 60}
              className="flex h-full flex-col items-center"
            >
              <div
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-white/90 shadow-[0_10px_22px_-8px_rgba(9,54,40,0.14)]"
                style={{
                  background:
                    "radial-gradient(circle at 32% 28%, #ffffff 0%, #f5f3f0 65%, #e5e0db 100%)",
                }}
              >
                <BenefitIcon
                  iconKey={benefit.iconKey}
                  color={product.accentTextHex}
                />
              </div>
              <article className="mt-5 flex w-full flex-1 flex-col rounded-[10px] bg-white/95 px-5 py-6 text-center">
                <h3 className="font-sans text-[17px] font-bold text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.6] text-ink-soft">
                  {benefit.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
