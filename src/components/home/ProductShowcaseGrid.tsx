import Link from "next/link";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCTS } from "@/data/products";

/** Per-column entrance timings measured on the reference gallery (ease-in). */
const COLUMN_DURATIONS = [1100, 1200, 1300] as const;

/**
 * Collection intro (large two-line heading, subline, bilingual-style lede pair)
 * followed by the square-tile packshot gallery on the #F6F6F6 canvas.
 */
export function ProductShowcaseGrid() {
  return (
    <section
      id="collection"
      className="bg-page px-4 pb-[clamp(80px,12vw,140px)] pt-[clamp(56px,8vw,96px)]"
    >
      <div className="mx-auto max-w-[897px] text-center">
        <Reveal variant="float-in">
          <h2 className="display-xl mx-auto max-w-[748px]">
            Discover the kids collection
          </h2>
        </Reveal>
        <Reveal variant="fade">
          <p className="subhead mt-3">Three syrups. One cola flavour.</p>
        </Reveal>

        <Reveal variant="fade" delayMs={120}>
          <p className="lede mx-auto mt-[clamp(20px,3vw,32px)]">
            Centra Genesis Kids for antioxidant &amp; cellular support, Ferro
            Genesis Kids for blood health, energy &amp; immunity, and Grow
            Genesis Kids for healthy growth &amp; development.
          </p>
          <p className="lede-secondary mx-auto mt-3">
            Each food supplement comes as a 100 mL oral syrup in a protective
            amber glass bottle. Select a formula to see its full composition.
          </p>
        </Reveal>
      </div>

      <ul className="mx-auto mt-[clamp(40px,7vw,72px)] grid max-w-[689px] grid-cols-2 gap-[4px] sm:grid-cols-3 sm:gap-[10px]">
        {PRODUCTS.map((product, index) => (
          <li key={product.slug}>
            <Reveal
              variant="fade"
              durationMs={COLUMN_DURATIONS[index % 3]}
              easing="ease-in"
            >
              <Link
                href={`/products/${product.slug}`}
                className="group block"
                aria-label={`${product.name} — ${product.subtitle}`}
              >
                <div className="relative aspect-square w-full overflow-clip">
                  <div className="absolute inset-[9%] transition-transform duration-500 ease-[var(--ease-wix)] group-hover:scale-[1.05]">
                    <ProductVisual
                      product={product}
                      sizes="(max-width: 640px) 50vw, 223px"
                      compact
                      decorative
                    />
                  </div>
                </div>
                <p className="mt-2 text-center text-[13px] uppercase tracking-[-0.01em] text-ink-soft transition-colors group-hover:text-ink">
                  {product.name}
                </p>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
