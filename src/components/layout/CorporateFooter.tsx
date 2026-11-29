import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/products";

/**
 * Asymmetric footer: product list and large colour logo on the left, an
 * oversized sentence-case lockup with legal line on the right.
 */
export function CorporateFooter() {
  const { email } = BRAND.contact;

  return (
    <footer id="contact" className="bg-page">
      <div className="grid grid-cols-1 gap-12 px-6 pb-[clamp(56px,7vw,72px)] pt-[clamp(56px,8vw,80px)] md:grid-cols-[minmax(0,322px)_minmax(0,1fr)] md:gap-0 md:pl-[25px] md:pr-8">
        <div className="flex flex-col justify-between gap-12">
          <div>
            <p className="font-display text-[clamp(30px,3.8vw,39px)] uppercase leading-[1.1] tracking-[-0.05em]">
              Products
            </p>
            <p className="mt-1.5 text-[16px] uppercase leading-[1.5]">
              100 mL oral syrups
            </p>

            <ul className="mt-6 space-y-1">
              {PRODUCTS.map((product) => (
                <li key={product.slug}>
                  <Link
                    href={`/products/${product.slug}`}
                    className="text-[clamp(18px,2.25vw,23px)] font-medium leading-[1.3] transition-colors hover:text-brand-primary-hover hover:underline hover:underline-offset-4"
                  >
                    <span aria-hidden="true">·&nbsp; </span>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 text-[14px] text-ink-muted">
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="underline underline-offset-4"
                >
                  {email}
                </a>
              ) : (
                <p>Corporate contact details pending confirmation.</p>
              )}
            </div>
          </div>

          <Link href="/" className="inline-block w-fit" aria-label={`${BRAND.name} — Homepage`}>
            <Image
              src={BRAND.logoTrimPath}
              alt={BRAND.name}
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              className="h-auto w-[clamp(180px,22vw,230px)]"
            />
          </Link>
        </div>

        <div className="flex flex-col md:pl-[clamp(0px,2.5vw,25px)]">
          <p className="font-display text-[clamp(40px,7.6vw,78px)] leading-[1.2] tracking-[-0.05em]">
            {BRAND.taglineLines[0]}
            <br />
            {BRAND.taglineLines[1]}
          </p>
          <p className="mt-6 text-[clamp(26px,3.9vw,40px)] font-medium leading-[1.3]">
            Three formulas.
          </p>
          <p className="text-[clamp(21px,3.1vw,32px)] leading-[1.3]">
            One cola flavour kids enjoy.
          </p>

          <div className="mt-[clamp(40px,7vw,80px)] space-y-1 text-[14px] leading-[1.3] text-ink-soft">
            <p className="max-w-[543px]">{BRAND.disclaimer}</p>
            <p>
              &copy; 2026 {BRAND.copyrightName} · Food supplements for children
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
