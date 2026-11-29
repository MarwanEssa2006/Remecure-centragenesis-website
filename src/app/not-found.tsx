import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { PRODUCTS } from "@/data/products";

export default function NotFound() {
  return (
    <section className="bg-band-warm py-24 sm:py-32">
      <div className="mx-auto max-w-[680px] px-6 text-center">
        <p className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
          Page Not Found
        </p>
        <h1 className="display-xl mt-3">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-soft sm:text-base">
          Return to the homepage or explore one of the three formulations in the
          CENTRAGENESIS Kids collection.
        </p>

        <div className="mt-8 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-black px-7 text-xs font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-brand-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
          {PRODUCTS.map((product) => (
            <Link
              key={product.slug}
              href={`/products/${product.slug}`}
              className="rounded-[10px] bg-white p-5 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span
                className="block h-[2px] w-7 rounded-full"
                style={{ backgroundColor: product.accentHex }}
                aria-hidden="true"
              />
              <p className="font-display mt-3 text-sm font-medium text-ink">
                {product.name}
              </p>
              <p className="mt-1 text-xs text-ink-muted">
                {product.primaryFocus}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
