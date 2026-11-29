import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/products";

/** Asymmetric white corporate footer matching reference proportions and typography scale. */
export function CorporateFooter() {
  const { email } = BRAND.contact;

  return (
    <footer id="contact" className="border-t border-[#E5E7EB]/60 bg-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16 sm:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-14 lg:col-span-5">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.03em] text-[#111111]">
                Products
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.05em] text-[#6B7280]">
                100 mL Oral Syrups
              </p>

              <ul className="mt-5 space-y-1.5 text-[13px] font-medium text-[#111111]">
                {PRODUCTS.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#093628]"
                    >
                      <span aria-hidden="true">·</span>
                      <span>{product.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-6">
                {email ? (
                  <a
                    href={`mailto:${email}`}
                    className="text-xs font-medium text-[#093628] underline underline-offset-4"
                  >
                    {email}
                  </a>
                ) : (
                  <p className="text-xs text-[#6B7280]">
                    Corporate contact details pending confirmation.
                  </p>
                )}
              </div>
            </div>

            <div>
              <Link
                href="/"
                className="inline-block"
                aria-label="CENTRAGENESIS Homepage"
              >
                <Image
                  src={BRAND.logoPath}
                  alt={BRAND.name}
                  width={BRAND.logoWidth}
                  height={BRAND.logoHeight}
                  className="h-20 w-auto object-contain sm:h-24"
                />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-12 lg:col-span-7">
            <div>
              <p className="font-display text-4xl font-bold leading-[1.03] tracking-[-0.03em] text-[#093628] sm:text-5xl lg:text-[62px]">
                {BRAND.taglineLines[0]}
                <br />
                {BRAND.taglineLines[1]}
              </p>
              <p className="font-display mt-4 text-xl font-normal tracking-[-0.015em] text-[#111111] sm:text-[28px]">
                One cola-flavoured syrup kids enjoy.
              </p>
              <p className="mt-4 text-sm text-[#6B7280]">
                Centra Genesis Kids · Ferro Genesis Kids · Grow Genesis Kids
              </p>
            </div>

            <div className="space-y-2 border-t border-[#E5E7EB]/60 pt-5 text-[11px] leading-relaxed text-[#6B7280]">
              <p className="max-w-lg">{BRAND.disclaimer}</p>
              <p>&copy; 2026 {BRAND.copyrightName}.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
