import Image from "next/image";
import Link from "next/link";
import { CentraNeutralVisual } from "@/components/ui/CentraNeutralVisual";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCTS } from "@/data/products";

/** Frameless 3-column studio packshot gallery on pure white matching Screenshot 3 and Video 00:00-00:01. */
export function ProductShowcaseGrid() {
  return (
    <section id="collection" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 lg:gap-16">
          {PRODUCTS.map((product, index) => (
            <Reveal key={product.slug} delayMs={index * 80}>
              <Link
                href={`/products/${product.slug}`}
                className="group flex flex-col items-center text-center"
              >
                <div className="relative aspect-[6/5] w-full bg-white">
                  {product.slug === "centra-genesis-kids" ? (
                    <CentraNeutralVisual className="transition-transform duration-300 group-hover:-translate-y-1.5" />
                  ) : (
                    <Image
                      src={product.imagePath}
                      alt={product.imageAlt}
                      fill
                      sizes="(max-width: 768px) 90vw, 340px"
                      className="object-contain transition-transform duration-300 group-hover:-translate-y-1.5"
                    />
                  )}
                </div>

                <div className="mt-5 flex flex-col items-center">
                  <span
                    className="h-[2px] w-7 rounded-full"
                    style={{ backgroundColor: product.accentHex }}
                    aria-hidden="true"
                  />
                  <h3 className="font-display mt-3 text-[15px] font-medium text-[#111111] transition-colors group-hover:text-[#093628]">
                    {product.name}
                  </h3>
                  <p className="mt-1 max-w-[260px] text-[12px] leading-relaxed text-[#6B7280]">
                    {product.subtitle}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
