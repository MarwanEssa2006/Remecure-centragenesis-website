import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCTS } from "@/data/products";

/** 14-lobe scalloped badge path, centred in a 200×200 box. */
function scallopPath(lobes = 14, rOuter = 98, rInner = 86) {
  const step = (Math.PI * 2) / lobes;
  let d = "";
  for (let i = 0; i < lobes; i++) {
    const a0 = i * step - Math.PI / 2;
    const a1 = a0 + step;
    const am = a0 + step / 2;
    const p0 = [100 + rInner * Math.cos(a0), 100 + rInner * Math.sin(a0)];
    const pm = [100 + rOuter * 1.08 * Math.cos(am), 100 + rOuter * 1.08 * Math.sin(am)];
    const p1 = [100 + rInner * Math.cos(a1), 100 + rInner * Math.sin(a1)];
    d += `${i === 0 ? `M${p0[0].toFixed(2)},${p0[1].toFixed(2)}` : ""} Q${pm[0].toFixed(2)},${pm[1].toFixed(2)} ${p1[0].toFixed(2)},${p1[1].toFixed(2)}`;
  }
  return `${d} Z`;
}

const SEAL_PATH = scallopPath();

/**
 * Spinning scalloped seal straddling the hero edge, followed by the warm beige
 * "format" band whose heading floats in and subline fades in (1.2 s each).
 */
export function CollectionIntroBand() {
  return (
    <section className="relative flow-root bg-band-warm px-4 pb-[clamp(64px,9vw,100px)] text-center">
      <div className="relative z-20 mx-auto -mt-[clamp(125px,16.3vw,167px)] h-[clamp(250px,32.6vw,334px)] w-[clamp(250px,32.6vw,334px)]">
        <div className="seal-flip relative h-full w-full">
          <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden="true">
            <path d={SEAL_PATH} fill="#093628" />
          </svg>
          <p className="absolute inset-0 flex flex-col items-center justify-center font-display uppercase leading-[0.98] tracking-[-0.03em]">
            <span className="text-[clamp(17px,2.2vw,22px)] text-brand-gold-soft">
              Healthy kids.
            </span>
            <span className="mt-1 text-[clamp(28px,3.7vw,38px)] text-white">
              Brighter
            </span>
            <span className="text-[clamp(28px,3.7vw,38px)] text-white">
              tomorrows.
            </span>
          </p>
        </div>
      </div>

      <div className="mx-auto mt-[clamp(32px,8vw,84px)] max-w-[760px]">
        <Reveal variant="float-in" durationMs={1200}>
          <h2 className="display-xl">One format. Three formulas.</h2>
        </Reveal>
        <Reveal variant="fade" durationMs={1200}>
          <p className="subhead mt-2">100 mL cola-flavoured oral syrups</p>
        </Reveal>

        <Reveal
          variant="fade"
          durationMs={1200}
          delayMs={150}
          className="mt-[clamp(28px,5vw,56px)] flex flex-wrap items-center justify-center gap-x-[clamp(24px,5vw,56px)] gap-y-4"
        >
          {PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="group flex flex-col items-center gap-1.5"
            >
              <span
                className="h-[6px] w-[34px] rounded-full transition-[width] duration-300 group-hover:w-[48px]"
                style={{ backgroundColor: product.accentHex }}
                aria-hidden="true"
              />
              <span className="font-display text-[clamp(16px,2vw,21px)] uppercase leading-none tracking-[-0.04em]">
                {product.name.replace(" Kids", "")}
              </span>
              <span className="text-[12px] uppercase tracking-[0.02em] text-ink-muted">
                Kids
              </span>
            </Link>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
