import Image from "next/image";
import Link from "next/link";
import { BRAND } from "@/data/brand";
import { PRODUCTS } from "@/data/products";

/**
 * Asymmetric footer measured against the reference (holavitamins.com):
 *
 * Desktop (md+), full-bleed grid —
 *   ┌ info  (products list) ─────────┬ lockup (78px tagline + sublines) ┐
 *   └ logo  (bottom-left)  ──────────┴ legal  (level with logo bottom)  ┘
 *   Left column starts ~4.8vw in; right column is a ~700px block docked to
 *   the right (starts ≈61% across at 1900px).
 *
 * Mobile: single column, 20px gutters, order info → lockup → logo → legal.
 */
export function CorporateFooter() {
  const { email } = BRAND.contact;

  return (
    <footer id="contact" className="bg-page text-ink">
      <div
        className="grid grid-cols-1 gap-y-10 px-5 pb-[clamp(36px,8vw,120px)] pt-[clamp(38px,5.5vw,80px)] [grid-template-areas:'info'_'lockup'_'logo'_'legal'] md:grid-cols-[minmax(0,1fr)_minmax(0,min(700px,62%))] md:gap-x-8 md:gap-y-0 md:pl-[clamp(20px,calc(6vw-23px),96px)] md:pr-[clamp(20px,3vw,48px)] md:[grid-template-areas:'info_lockup'_'logo_legal']"
      >
        {/* Product list */}
        <div className="[grid-area:info] md:pt-[22px]">
          <p className="font-display text-[clamp(31px,3.8vw,39px)] uppercase leading-[1.1] tracking-[-0.05em]">
            Products
          </p>
          <p className="mt-2 text-[clamp(13px,1.56vw,16px)] uppercase leading-[1.5] tracking-[-0.01em]">
            100 mL oral syrups
          </p>

          <ul className="mt-[clamp(18px,4vw,40px)]">
            {PRODUCTS.map((product) => (
              <li key={product.slug}>
                <Link
                  href={`/products/${product.slug}`}
                  className="text-[clamp(21px,2.25vw,23px)] leading-[1.3] underline-offset-4 transition-colors hover:text-brand-primary-hover hover:underline"
                >
                  <span aria-hidden="true">·&nbsp;&nbsp;</span>
                  {product.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-5 text-[clamp(13px,1.37vw,14px)] leading-[1.3]">
            {email ? (
              <a href={`mailto:${email}`} className="underline underline-offset-4">
                {email}
              </a>
            ) : (
              <p>Corporate contact details pending confirmation.</p>
            )}
          </div>
        </div>

        {/* Lockup */}
        <div className="[grid-area:lockup]">
          <p className="font-display text-[clamp(34px,7.6vw,78px)] leading-[1.2] tracking-[-0.05em]">
            {BRAND.taglineLines[0]}
            <br />
            {BRAND.taglineLines[1]}
          </p>
          <p className="mt-[clamp(14px,2vw,22px)] text-[clamp(23px,3.9vw,40px)] leading-[1.3] tracking-[-0.01em]">
            Three formulas.
          </p>
          <p className="text-[clamp(21px,3.1vw,32px)] leading-[1.3] tracking-[-0.01em]">
            One cola flavour kids enjoy.
          </p>
        </div>

        {/* Logo — bottom-left on desktop, after the lockup on mobile */}
        <div className="[grid-area:logo] md:mt-[clamp(48px,6vw,96px)] md:self-end">
          <Link
            href="/"
            className="inline-block transition-opacity hover:opacity-85"
            aria-label={`${BRAND.name} — Homepage`}
          >
            <Image
              src={BRAND.logoTrimPath}
              alt={BRAND.name}
              width={BRAND.logoWidth}
              height={BRAND.logoHeight}
              className="h-[clamp(88px,11vw,150px)] w-auto"
            />
          </Link>
        </div>

        {/* Legal — sits level with the logo's bottom edge on desktop */}
        <div className="[grid-area:legal] text-[clamp(13px,1.37vw,14px)] leading-[1.3] md:self-end">
          <p className="max-w-[543px]">{BRAND.disclaimer}</p>
          <p className="mt-1">
            &copy; 2026 {BRAND.copyrightName} · Food supplements for children
          </p>
        </div>
      </div>
    </footer>
  );
}
