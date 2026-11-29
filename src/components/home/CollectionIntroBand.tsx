/** Overlapping 12-lobe scalloped circular seal & warm beige collection intro matching Screenshot 2. */
export function CollectionIntroBand() {
  return (
    <section className="relative bg-[#F3EEE8] px-6 pb-16 pt-2 text-center sm:pb-20">
      <div className="relative z-20 mx-auto -mt-[78px] flex h-[156px] w-[156px] items-center justify-center sm:-mt-[84px] sm:h-[168px] sm:w-[168px]">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full drop-shadow-[0_10px_24px_rgba(9,54,40,0.18)]"
          aria-hidden="true"
        >
          <g fill="#093628">
            <circle cx="100" cy="100" r="80" />
            <circle cx="176" cy="100" r="20" />
            <circle cx="165.8" cy="138" r="20" />
            <circle cx="138" cy="165.8" r="20" />
            <circle cx="100" cy="176" r="20" />
            <circle cx="62" cy="165.8" r="20" />
            <circle cx="34.2" cy="138" r="20" />
            <circle cx="24" cy="100" r="20" />
            <circle cx="34.2" cy="62" r="20" />
            <circle cx="62" cy="34.2" r="20" />
            <circle cx="100" cy="24" r="20" />
            <circle cx="138" cy="34.2" r="20" />
            <circle cx="165.8" cy="62" r="20" />
          </g>
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-4 font-display text-[13px] font-bold uppercase leading-[1.12] tracking-[0.02em] sm:text-[14px]">
          <span className="text-[#F4D573]">HEALTHY</span>
          <span className="text-[#F4D573]">KIDS.</span>
          <span className="mt-0.5 text-white">BRIGHTER</span>
          <span className="text-white">TOMORROWS.</span>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-[680px]">
        <h2 className="font-display text-[24px] font-medium uppercase tracking-[0.03em] text-[#111111] sm:text-[32px]">
          THE KIDS COLLECTION
        </h2>
        <p className="mt-2 text-[12px] font-normal uppercase tracking-[0.06em] text-[#4B5563] sm:text-[14px]">
          100 ML COLA-FLAVOURED ORAL SYRUPS
        </p>
      </div>
    </section>
  );
}
