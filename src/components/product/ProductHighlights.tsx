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
import { cn } from "@/lib/utils";

const ICONS = {
  cell: Atom,
  shield: ShieldCheck,
  sparkles: Sparkles,
  droplets: Droplets,
  heart: HeartPulse,
  zap: Zap,
  brain: Brain,
  ruler: Ruler,
} as const satisfies Record<BenefitIconKey, unknown>;

/** 3–4 scannable highlight cards using the homepage pearl-orb language. */
export function ProductHighlights({ product }: { product: Product }) {
  const { highlights } = product.customer;

  return (
    <section
      aria-labelledby="highlights-title"
      className="bg-white px-5 py-[clamp(64px,9vw,110px)] sm:px-8"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal variant="float-in" className="text-center">
          <p className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
            Highlights
          </p>
          <h2 id="highlights-title" className="display-lg mt-3">
            Why {product.name}
          </h2>
        </Reveal>

        <ul
          className={cn(
            "mx-auto mt-[clamp(36px,5vw,56px)] grid grid-cols-1 gap-4 sm:grid-cols-2",
            highlights.length === 3
              ? "max-w-[900px] lg:grid-cols-3"
              : "lg:grid-cols-4"
          )}
        >
          {highlights.map((item, index) => {
            const Icon = ICONS[item.iconKey];
            return (
              <li key={item.title}>
                <Reveal
                  variant="fade-up"
                  delayMs={index * 90}
                  durationMs={900}
                  className="flex h-full flex-col items-center rounded-[10px] bg-card-subtle px-6 pb-8 pt-9 text-center"
                >
                  <span
                    className="relative flex h-[84px] w-[84px] items-center justify-center rounded-full"
                    style={{
                      background:
                        "radial-gradient(circle at 30% 24%, #ffffff 0%, #fbf7f1 30%, #f1e8dc 62%, #e2d4c1 100%)",
                      boxShadow:
                        "inset -6px -8px 16px rgba(170,140,100,0.25), inset 6px 8px 14px rgba(255,255,255,0.95), 0 14px 24px -14px rgba(9,54,40,0.35)",
                    }}
                    aria-hidden="true"
                  >
                    <Icon
                      className="h-9 w-9"
                      style={{ color: product.accentTextHex }}
                      strokeWidth={1.6}
                    />
                  </span>
                  <h3 className="mt-6 font-sans text-[20px] font-bold tracking-[-0.01em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[16px] leading-[1.35] text-ink-soft">
                    {item.text}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
