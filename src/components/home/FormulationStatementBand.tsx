import { Reveal } from "@/components/ui/Reveal";

/** Full-bleed warm beige statement band matching Video 00:02 proportions and spacing. */
export function FormulationStatementBand() {
  return (
    <section
      id="formulation-statement"
      className="bg-[#F3EEE8] px-6 py-24 text-center lg:py-32"
    >
      <Reveal className="mx-auto max-w-[760px]">
        <h2 className="font-display text-[26px] font-medium uppercase leading-[1.18] tracking-[0.02em] text-[#111111] sm:text-[38px]">
          THREE TARGETED FORMULATIONS
          <br />
          FOR DAILY KIDS CARE
        </h2>

        <p className="font-display mt-4 text-[14px] font-normal uppercase tracking-[0.04em] text-[#333333] sm:text-[18px]">
          COENZYME Q10 · LIPOFER® IRON · L-LYSINE
        </p>

        <p className="mx-auto mt-8 max-w-[640px] text-[14px] leading-[1.7] text-[#333333] sm:text-[15px]">
          The CENTRAGENESIS Kids collection brings together three focused 100 mL
          cola-flavoured oral syrups: Centra Genesis Kids with 100 mg
          water-soluble Coenzyme Q10 and 10 mg natural Vitamin E, Ferro Genesis
          Kids with 10.77 mg Lipofer® microencapsulated iron, Vitamin C, B12,
          and Folate, and Grow Genesis Kids with 500 mg L-Lysine, Zinc, Vitamin
          D, and Omega-3.
        </p>

        <p className="mx-auto mt-4 max-w-[600px] text-[12.5px] leading-[1.6] text-[#6B7280] sm:text-[13px]">
          Ferro Genesis Kids is documented as manufactured in Spain for
          RemeCure. Full composition details are available on each product page.
        </p>
      </Reveal>
    </section>
  );
}
