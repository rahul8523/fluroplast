export function EngineeringSupport() {
  return (
    <section className="bg-white px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="engineering-support-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Engineering support</span>
            </div>
            <h2 id="engineering-support-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              Specify with confidence.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Manufacturing is only half the story. Explore calculators, material datasheets, chemical compatibility data and grade comparison in our Technical Centre.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-8 border-y border-[#d8e0e7] py-7 sm:mt-11 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:py-8">
          <div className="flex items-start gap-12 sm:gap-16">
            <div>
              <p className="text-[30px] font-medium leading-none tracking-[-.06em] text-[#075fa8] sm:text-[34px]">14</p>
              <p className="mt-3 text-[12px] text-[#718090] sm:text-[13px]">Interactive tools</p>
            </div>
            <div>
              <p className="text-[30px] font-medium leading-none tracking-[-.06em] text-[#075fa8] sm:text-[34px]">500+</p>
              <p className="mt-3 text-[12px] text-[#718090] sm:text-[13px]">Chemicals</p>
            </div>
          </div>
          <a href="#technical" className="inline-flex min-h-11 items-center justify-center gap-3 bg-[#0868ba] px-6 py-3 text-center text-[12px] font-medium text-white transition hover:bg-[#07569c] sm:min-w-[272px] sm:px-8">
            Explore the Technical Centre <span className="text-lg leading-none">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
