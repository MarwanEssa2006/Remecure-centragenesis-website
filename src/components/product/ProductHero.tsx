import Link from "next/link";
import { CheckCircle2, ChevronRight, Info } from "lucide-react";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/products";

interface ProductHeroProps {
  product: Product;
}

/** Product page hero: packshot on a warm studio tile beside a Questrial headline block. */
export function ProductHero({ product }: ProductHeroProps) {
  return (
    <section className="bg-page py-10 sm:py-14 lg:py-20">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex items-center gap-2 text-xs text-ink-muted sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <Link
            href="/#collection"
            className="transition-colors hover:text-ink"
          >
            Collection
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="font-medium text-ink" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-clip rounded-[10px] bg-band-warm">
              <div
                className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_70%)]"
                aria-hidden="true"
              />
              <Reveal variant="fade" immediate className="absolute inset-[10%]">
                <ProductVisual
                  product={product}
                  sizes="(max-width: 1024px) 80vw, 460px"
                  priority
                  className="drop-shadow-[0_24px_28px_rgba(80,50,20,0.22)]"
                />
              </Reveal>
            </div>

            {product.artworkNote && (
              <div className="mt-5 flex items-start gap-2.5 rounded-[10px] bg-card-subtle p-4 text-xs leading-relaxed text-ink-soft">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                  aria-hidden="true"
                />
                <p>{product.artworkNote}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span
                className="h-[2px] w-7 rounded-full"
                style={{ backgroundColor: product.accentHex }}
                aria-hidden="true"
              />
              <span
                className="text-[13px] uppercase tracking-[0.02em]"
                style={{ color: product.accentTextHex }}
              >
                {product.category} · {product.packSize}
              </span>
            </div>

            <h1 className="display-xl mt-4">
              {product.name}
            </h1>

            <p className="mt-3 text-[clamp(18px,2.3vw,24px)] uppercase leading-[1.4] text-ink">
              {product.subtitle}
            </p>

            <p className="lede-secondary mt-5 text-ink-soft">
              {product.overview}
            </p>

            <div className="mt-7 rounded-[10px] bg-white p-5">
              <p className="text-[12px] uppercase tracking-[0.02em] text-ink-muted">
                Key Formulation Highlights
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {product.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      style={{ color: product.accentTextHex }}
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white px-3 py-1 text-[12px] text-ink-soft"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
