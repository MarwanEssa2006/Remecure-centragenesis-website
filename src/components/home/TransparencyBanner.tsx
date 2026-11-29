import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { PRODUCTS } from "@/data/products";

/** Full-bleed sunlit wall banner with centered frosted exploration card matching Screenshot 5 top. */
export function TransparencyBanner() {
  return (
    <section
      id="transparency"
      className="relative flex min-h-[400px] w-full items-center justify-center overflow-hidden bg-[#F4F5F6] px-5 py-16 lg:min-h-[450px]"
    >
      {/* Subtle diagonal sunlit architectural shadow mimicking Screenshot 5 wall contrast */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute -left-24 bottom-0 h-[120%] w-[58%] bg-gradient-to-tr from-[#9AA8BA]/35 via-[#C4CEDB]/20 to-transparent"
          style={{ clipPath: "polygon(0 28%, 72% 10%, 92% 100%, 0% 100%)" }}
        />
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-white/70 to-transparent" />
      </div>

      <Reveal className="relative z-10 w-full max-w-[380px]">
        <div className="rounded-[4px] border border-white/70 bg-white/85 px-8 py-10 text-center shadow-[0_8px_32px_rgba(0,0,0,0.04)] backdrop-blur-xl">
          <h2 className="font-display text-[26px] font-medium uppercase leading-[1.12] tracking-[0.01em] text-black sm:text-[31px]">
            EXPLORE.
            <br />
            EVERY FORMULA
            <br />
            IN DETAIL.
          </h2>

          <p className="mt-3 text-[11px] font-normal uppercase tracking-[0.04em] text-[#333333] sm:text-[12px]">
            VERIFIED ACTIVE INGREDIENTS &amp; SPECS.
          </p>

          <p className="mt-4 text-[12px] leading-[1.6] text-[#222222]">
            Review active ingredient quantities, complete composition lists, and
            documented product specifications for each syrup.
          </p>

          <div className="mt-6 flex items-center justify-center gap-5">
            {PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#111111] transition-colors hover:text-[#093628]"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: product.accentHex }}
                  aria-hidden="true"
                />
                <span>{product.name.replace(" Genesis Kids", "")}</span>
              </Link>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
