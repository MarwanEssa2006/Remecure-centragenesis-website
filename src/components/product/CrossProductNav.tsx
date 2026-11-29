import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/products";

/** Cross-product navigator linking each PDP directly to the other two formulations. */
export function CrossProductNav({
  relatedProducts,
}: {
  relatedProducts: readonly Product[];
}) {
  return (
    <section className="bg-band-warm py-20 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
                Complete the Lineup
              </p>
              <h2 className="display-lg mt-3">
                Explore Our Other Formulations
              </h2>
            </div>
            <Link
              href="/#collection"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.06em] text-ink transition-colors hover:text-brand-primary-hover"
            >
              <span>Back to Collection</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {relatedProducts.map((item, index) => (
            <Reveal key={item.slug} delayMs={index * 70}>
              <Link
                href={`/products/${item.slug}`}
                className="group flex flex-col items-center gap-6 rounded-[10px] bg-page p-6 text-center sm:flex-row sm:text-left"
              >
                <div className="relative aspect-square w-full max-w-[220px] shrink-0 sm:w-44">
                  <div className="absolute inset-[6%] transition-transform duration-500 ease-[var(--ease-wix)] group-hover:scale-[1.05]">
                    <ProductVisual
                      product={item}
                      sizes="(max-width: 640px) 85vw, 176px"
                      compact
                      decorative
                    />
                  </div>
                </div>
                <div className="flex flex-1 flex-col">
                  <span
                    className="mx-auto h-[2px] w-7 rounded-full sm:mx-0"
                    style={{ backgroundColor: item.accentHex }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display mt-3 text-[20px] uppercase leading-tight tracking-[-0.04em] text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.customer.promise}
                  </p>
                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-ink sm:justify-start">
                    <span>Explore Formulation</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
