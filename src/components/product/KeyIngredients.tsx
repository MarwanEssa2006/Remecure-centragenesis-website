import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/**
 * The few ingredients a parent actually looks for, with amounts only where
 * the product sheet states them. The full list lives in ProductDetails.
 */
export function KeyIngredients({ product }: { product: Product }) {
  const { keyIngredients } = product.customer;

  return (
    <section
      id="ingredients"
      aria-labelledby="ingredients-title"
      className="bg-band-warm px-5 py-[clamp(64px,9vw,110px)] sm:px-8"
    >
      <div className="mx-auto max-w-[1180px]">
        <Reveal variant="float-in" className="text-center">
          <p className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
            What&apos;s inside
          </p>
          <h2 id="ingredients-title" className="display-lg mt-3">
            Key ingredients
          </h2>
        </Reveal>

        <ul
          className={cn(
            "mx-auto mt-[clamp(36px,5vw,56px)] grid grid-cols-1 gap-4 sm:grid-cols-2",
            keyIngredients.length === 2 && "max-w-[760px]",
            keyIngredients.length === 3 && "max-w-[1000px] lg:grid-cols-3",
            keyIngredients.length >= 4 && "lg:grid-cols-4"
          )}
        >
          {keyIngredients.map((ingredient, index) => (
            <li key={ingredient.name}>
              <Reveal
                variant="fade-up"
                delayMs={index * 90}
                durationMs={900}
                className="flex h-full flex-col rounded-[10px] bg-white p-7"
              >
                <span
                  className="h-[3px] w-8 rounded-full"
                  style={{ backgroundColor: product.accentHex }}
                  aria-hidden="true"
                />
                {ingredient.amount && (
                  <p className="mt-5 font-display text-[clamp(30px,3.4vw,40px)] leading-none tracking-[-0.04em] text-ink">
                    {ingredient.amount}
                  </p>
                )}
                <h3
                  className={cn(
                    "font-sans text-[20px] font-bold tracking-[-0.01em] text-ink",
                    ingredient.amount ? "mt-3" : "mt-5"
                  )}
                >
                  {ingredient.name}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.35] text-ink-soft">
                  {ingredient.text}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-[14px] text-ink-muted">
          Amounts shown are per dose, as stated on the product sheet. The full
          ingredient list is below.
        </p>
      </div>
    </section>
  );
}
