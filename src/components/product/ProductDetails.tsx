import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import type { Product } from "@/data/products";

function Disclosure({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group border-b border-[#E3E0DA] [&_summary::-webkit-details-marker]:hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-[18px] text-ink transition-colors hover:text-brand-primary-hover">
        {title}
        <ChevronDown
          className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}

/**
 * "At a glance" essentials plus collapsed secondary information: the full
 * ingredient list and every documented amount. Nothing verified is dropped —
 * it is simply moved out of the customer's main path.
 */
export function ProductDetails({ product }: { product: Product }) {
  const facts: { label: string; value: string }[] = [
    { label: "Format", value: "Oral syrup · food supplement" },
    { label: "Flavour", value: product.flavour },
    { label: "Bottle", value: "100 mL amber glass bottle" },
    { label: "Made for", value: product.customer.madeFor },
  ];
  if (product.manufacturingOrigin) {
    facts.push({ label: "Origin", value: "Made in Spain" });
  }

  return (
    <section
      aria-labelledby="details-title"
      className="bg-white px-5 py-[clamp(64px,9vw,110px)] sm:px-8"
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <p className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
            At a glance
          </p>
          <h2 id="details-title" className="display-lg mt-3">
            Product details
          </h2>

          <dl className="mt-8 divide-y divide-[#E3E0DA] border-y border-[#E3E0DA]">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-[14px] uppercase tracking-[0.02em] text-ink-muted">
                  {fact.label}
                </dt>
                <dd className="text-right text-[17px] text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-7 lg:pt-[52px]">
          <div className="border-t border-[#E3E0DA]">
            <Disclosure title="Full ingredient list">
              <p className="text-[16px] leading-[1.5] text-ink-soft">
                {product.fullIngredients.join(", ")}.
              </p>
            </Disclosure>

            <Disclosure title="Active ingredient amounts">
              <table className="w-full text-left text-[15px]">
                <caption className="sr-only">
                  Active ingredient amounts for {product.name}
                </caption>
                <thead>
                  <tr className="text-[12px] uppercase tracking-[0.02em] text-ink-muted">
                    <th scope="col" className="pb-2 font-normal">
                      Ingredient
                    </th>
                    <th scope="col" className="pb-2 text-right font-normal">
                      Amount per dose
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E3E0DA]">
                  {product.actives.map((active) => (
                    <tr key={active.name}>
                      <th scope="row" className="py-3 pr-4 font-normal text-ink">
                        {active.name}
                      </th>
                      <td className="py-3 text-right text-ink-soft">
                        {active.amount ?? (
                          <span className="italic text-ink-muted">
                            Not stated on product sheet
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Disclosure>
          </div>
        </div>
      </div>
    </section>
  );
}
