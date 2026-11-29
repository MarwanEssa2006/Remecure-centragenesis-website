import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StudioBackdrop } from "@/components/ui/StudioBackdrop";
import { PRODUCTS } from "@/data/products";

/**
 * Full-bleed sunlit wall with vertical parallax and a centred frosted card that
 * tumbles into place in 3D (cover −150px → cover 50%), as on the reference's
 * "follow us" band. Product links take the place of social icons.
 */
export function TransparencyBanner() {
  return (
    <section
      id="transparency"
      aria-labelledby="transparency-title"
      className="sd-section relative flex min-h-[clamp(680px,85vw,870px)] items-center justify-center overflow-clip px-4 py-20"
    >
      <div className="sd-parallax-y absolute inset-x-0 -top-[13%] -bottom-[13%]">
        <StudioBackdrop variant="wall" />
      </div>

      <div className="sd-tumble-in glass-panel relative z-10 w-full max-w-[620px] bg-white/50 px-5 py-10 text-center sm:px-12 sm:py-[52px]">
        <h2 id="transparency-title" className="display-xl mx-auto max-w-[600px]">
          Explore every formula in detail.
        </h2>
        <p className="mt-5 text-[clamp(16px,2.45vw,25px)] uppercase leading-[1.5]">
          Ingredients, amounts &amp; specifications.
        </p>

        <p className="lede mx-auto mt-5 max-w-[492px]">
          Review documented active ingredient quantities and complete
          composition lists for each syrup.
        </p>
        <p className="lede-secondary mx-auto mt-2 max-w-[492px]">
          Where a source sheet does not state an amount, we say so.
        </p>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
          {PRODUCTS.map((product) => (
            <li key={product.slug}>
              <Link
                href={`/products/${product.slug}`}
                className="group inline-flex items-center gap-2 text-[16px] text-ink transition-colors hover:text-brand-primary-hover"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: product.accentHex }}
                  aria-hidden="true"
                />
                <span className="underline-offset-4 group-hover:underline">
                  {product.name.replace(" Genesis Kids", "")}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
                <span className="sr-only">{product.name}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
