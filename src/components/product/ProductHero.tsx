import Link from "next/link";
import { ChevronRight, CupSoda, Droplets, FlaskConical } from "lucide-react";
import { ProductVisual } from "@/components/ui/ProductVisual";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/products";

interface ProductHeroProps {
  product: Product;
}

/**
 * Customer-first hero: large packshot, name, one-line promise, two-sentence
 * summary, who it is for, and three quick facts — readable in seconds.
 */
export function ProductHero({ product }: ProductHeroProps) {
  const { customer } = product;
  const quickFacts = [
    { icon: FlaskConical, label: "Oral syrup" },
    { icon: CupSoda, label: "Cola flavour" },
    { icon: Droplets, label: "100 mL" },
  ];

  return (
    <section className="bg-page pb-[clamp(56px,8vw,96px)] pt-8 sm:pt-10">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-[13px] text-ink-muted"
        >
          <Link href="/" className="transition-colors hover:text-ink">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <Link href="/#collection" className="transition-colors hover:text-ink">
            Collection
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="text-ink" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Packshot — the dominant element */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square w-full overflow-clip rounded-[10px] bg-band-warm">
              <div
                className="absolute left-1/2 top-1/2 aspect-square w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_70%)]"
                aria-hidden="true"
              />
              <Reveal variant="fade" immediate className="absolute inset-[8%]">
                <ProductVisual
                  product={product}
                  sizes="(max-width: 1024px) 90vw, 560px"
                  priority
                  className="drop-shadow-[0_24px_28px_rgba(80,50,20,0.22)]"
                />
              </Reveal>
            </div>
          </div>

          {/* Essentials */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5">
              <span
                className="h-[3px] w-8 rounded-full"
                style={{ backgroundColor: product.accentHex }}
                aria-hidden="true"
              />
              <span className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
                {product.category}
              </span>
            </div>

            <h1 className="display-xl mt-4">{product.name}</h1>

            <p className="mt-4 text-[clamp(18px,2.3vw,24px)] uppercase leading-[1.35]">
              {customer.promise}
            </p>

            <p className="lede-secondary mt-5 max-w-[520px] text-ink-soft">
              {customer.summary}
            </p>

            <dl className="mt-8 flex items-baseline gap-3 border-t border-[#E3E0DA] pt-5">
              <dt className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
                Made for
              </dt>
              <dd className="text-[18px] text-ink">{customer.madeFor}</dd>
            </dl>

            <ul className="mt-5 flex flex-wrap gap-2.5" aria-label="Quick facts">
              {quickFacts.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[15px] text-ink"
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: product.accentTextHex }}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  {label}
                </li>
              ))}
            </ul>

            <a
              href="#ingredients"
              className="mt-8 inline-flex items-center gap-2 text-[15px] text-ink underline decoration-1 underline-offset-[6px] transition-colors hover:text-brand-primary-hover"
            >
              See what&apos;s inside
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
