import { Reveal } from "@/components/ui/Reveal";

/**
 * Warm beige editorial statement. The decorative background layer drifts
 * horizontally (-7% → 7%) across the section's view timeline, as on the reference.
 */
export function FormulationStatementBand() {
  return (
    <section
      id="formulation-statement"
      className="sd-section relative flex min-h-[clamp(560px,85vw,868px)] items-center overflow-clip bg-band-warm px-4 py-20"
    >
      <div
        className="sd-parallax-x pointer-events-none absolute -inset-x-[9%] inset-y-0"
        aria-hidden="true"
      >
        <div className="absolute -left-[6%] top-[8%] h-[70%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.7)_0%,rgba(255,255,255,0)_68%)]" />
        <div className="absolute right-[2%] bottom-[-18%] h-[80%] aspect-square rounded-full border-[44px] border-white/35" />
        <div className="absolute left-[38%] top-[-30%] h-[50%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(212,164,55,0.14)_0%,rgba(212,164,55,0)_70%)]" />
      </div>

      <div className="relative mx-auto max-w-[897px] text-center">
        <Reveal variant="float-in">
          <h2 className="display-xl mx-auto max-w-[748px]">
            Three targeted formulations
          </h2>
        </Reveal>
        <Reveal variant="fade">
          <p className="subhead mt-3">Coenzyme Q10 · Lipofer® iron · L-Lysine</p>
        </Reveal>

        <Reveal variant="fade" delayMs={120}>
          <p className="lede mt-[clamp(20px,3vw,32px)]">
            Centra Genesis Kids with 100 mg water-soluble Coenzyme Q10 and 10 mg
            natural Vitamin E. Ferro Genesis Kids with 10.77 mg Lipofer®
            microencapsulated iron, Vitamin C, B12 and Folate. Grow Genesis Kids
            with 500 mg L-Lysine, Zinc, Vitamin D3 and Omega-3.
          </p>
          <p className="lede-secondary mt-4">
            Ferro Genesis Kids is documented as manufactured in Spain for
            RemeCure. Full composition details are on each product page.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
