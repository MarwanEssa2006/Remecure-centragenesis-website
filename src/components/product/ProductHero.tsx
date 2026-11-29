import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ChevronRight, Info } from "lucide-react";
import { CentraNeutralVisual } from "@/components/ui/CentraNeutralVisual";
import type { Product } from "@/data/products";

interface ProductHeroProps {
  product: Product;
}

/** Frameless editorial split PDP hero matching the homepage white studio presentation. */
export function ProductHero({ product }: ProductHeroProps) {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-10 flex items-center gap-2 text-xs text-[#6B7280] sm:text-sm"
        >
          <Link href="/" className="transition-colors hover:text-[#093628]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <Link
            href="/#collection"
            className="transition-colors hover:text-[#093628]"
          >
            Collection
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="font-medium text-[#111111]" aria-current="page">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative aspect-[6/5] w-full bg-white">
              {product.slug === "centra-genesis-kids" ? (
                <CentraNeutralVisual />
              ) : (
                <Image
                  src={product.imagePath}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 520px"
                  className="object-contain"
                  priority
                />
              )}
            </div>

            {product.artworkNote && (
              <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#F9F8F6] p-4 text-xs leading-relaxed text-[#4B5563]">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#093628]"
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
                className="font-display text-xs font-medium uppercase tracking-[0.08em]"
                style={{ color: product.accentTextHex }}
              >
                {product.category} · {product.packSize}
              </span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-medium uppercase tracking-[0.01em] text-[#111111] sm:text-4xl lg:text-[42px]">
              {product.name}
            </h1>

            <p className="font-display mt-2.5 text-base font-medium text-[#093628] sm:text-lg">
              {product.subtitle}
            </p>

            <p className="mt-5 text-sm leading-[1.7] text-[#4B5563] sm:text-[15px]">
              {product.overview}
            </p>

            <div className="mt-7 rounded-lg bg-[#F9F8F6] p-5">
              <p className="font-display text-[11px] font-semibold uppercase tracking-[0.08em] text-[#6B7280]">
                Key Formulation Highlights
              </p>
              <ul className="mt-3.5 space-y-2.5">
                {product.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-[#111111]"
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
                  className="rounded-full bg-[#F3EEE8] px-3 py-1 text-[11px] font-medium text-[#4B5563]"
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
