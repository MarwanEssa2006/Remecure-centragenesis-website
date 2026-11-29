import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CentraNeutralVisual } from "@/components/ui/CentraNeutralVisual";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/products";

/** Cross-product navigator linking each PDP directly to the other two formulations. */
export function CrossProductNav({
  relatedProducts,
}: {
  relatedProducts: readonly Product[];
}) {
  return (
    <section className="bg-[#F3EEE8] py-20 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-xs font-medium uppercase tracking-[0.08em] text-[#4B5563]">
                Complete the Lineup
              </p>
              <h2 className="font-display mt-2 text-2xl font-medium uppercase tracking-[0.02em] text-[#111111] sm:text-3xl">
                Explore Our Other Formulations
              </h2>
            </div>
            <Link
              href="/#collection"
              className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.06em] text-[#093628] transition-colors hover:text-[#0E4D39]"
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
                className="group flex flex-col items-center gap-6 rounded-xl bg-white p-6 text-center transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:text-left"
              >
                <div className="relative aspect-[6/5] w-full shrink-0 bg-white sm:w-44">
                  {item.slug === "centra-genesis-kids" ? (
                    <CentraNeutralVisual compact />
                  ) : (
                    <Image
                      src={item.imagePath}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 640px) 85vw, 176px"
                      className="object-contain"
                    />
                  )}
                </div>
                <div className="flex flex-1 flex-col">
                  <span
                    className="mx-auto h-[2px] w-7 rounded-full sm:mx-0"
                    style={{ backgroundColor: item.accentHex }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display mt-3 text-base font-medium text-[#111111]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                    {item.subtitle}
                  </p>
                  <div className="mt-4 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#093628] sm:justify-start">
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
