import { Info } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import type { Product } from "@/data/products";

/** Accessible white specification band detailing active amounts and full ingredients. */
export function SpecificationsTable({ product }: { product: Product }) {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1140px] px-6 sm:px-10">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[13px] uppercase tracking-[0.02em] text-ink-muted">
              Composition &amp; Specifications
            </p>
            <h2 className="display-lg mt-3">
              Ingredients &amp; Technical Profile
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft sm:text-[15px]">
              {product.description}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-[10px] border border-[#E3E0DA] bg-white">
              <div className="border-b border-[#E3E0DA] bg-card-subtle px-5 py-4">
                <h3 className="font-display text-[15px] uppercase tracking-[-0.02em] text-ink">
                  Documented Active Ingredients
                </h3>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E3E0DA] text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                      <th scope="col" className="px-5 py-3.5">
                        Active Ingredient
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Documented Amount
                      </th>
                      <th scope="col" className="px-5 py-3.5">
                        Verified Role / Note
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E3E0DA]">
                    {product.actives.map((active) => (
                      <tr key={active.name} className="align-top">
                        <th
                          scope="row"
                          className="px-5 py-4 font-medium text-ink"
                        >
                          {active.name}
                        </th>
                        <td className="px-5 py-4 whitespace-nowrap">
                          {active.amount ? (
                            <span
                              className="inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold"
                              style={{
                                backgroundColor: product.accentTintHex,
                                color: product.accentTextHex,
                              }}
                            >
                              {active.amount}
                            </span>
                          ) : (
                            <span className="inline-flex rounded-full bg-page px-2.5 py-0.5 text-xs italic text-ink-muted">
                              Not specified in source sheet
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-4 leading-relaxed text-ink-soft">
                          {active.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[#E3E0DA] bg-card-subtle px-5 py-3.5 text-xs leading-relaxed text-ink-muted">
                Note: Serving volume (mL per dose), servings per 100 mL bottle,
                % NRV, target age range, directions for use, and storage
                conditions are not specified in the supplied source sheet.
              </div>
            </div>

            {product.terminologyNote && (
              <div className="mt-4 flex items-start gap-2.5 rounded-[10px] bg-card-subtle p-4 text-xs leading-relaxed text-ink-soft">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-ink"
                  aria-hidden="true"
                />
                <p>{product.terminologyNote}</p>
              </div>
            )}
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-[10px] bg-card-subtle p-6">
              <h3 className="font-display text-[15px] uppercase tracking-[-0.02em] text-ink">
                Format &amp; Complete Ingredients
              </h3>

              <dl className="mt-5 divide-y divide-[#E3E0DA] text-sm">
                <div className="py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                    Pack Size &amp; Form
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    {product.packSize}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                    Flavour
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    {product.flavour}
                  </dd>
                </div>
                <div className="py-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                    Packaging
                  </dt>
                  <dd className="mt-1 font-medium text-ink">
                    {product.packagingFormat}
                  </dd>
                </div>
                {product.manufacturingOrigin && (
                  <div className="py-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                      Documented Origin
                    </dt>
                    <dd className="mt-1 font-medium text-ink">
                      {product.manufacturingOrigin}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 border-t border-[#E3E0DA] pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                  Full Ingredients List
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink">
                  {product.fullIngredients.join(", ")}.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
