export function ManufacturingCta() {
  return (
    <section id="quote" className="relative overflow-hidden bg-[#0757a0] px-5 py-14 text-white sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(90deg,transparent_0%,rgba(0,34,91,.55)_50%,transparent_100%),repeating-linear-gradient(90deg,transparent_0,transparent_92px,rgba(44,173,220,.25)_93px,transparent_94px)]" />
      <div className="relative mx-auto flex min-h-[360px] max-w-[1235px] flex-col items-center justify-center text-center">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[.18em] text-white/90">Material to component</p>
        <h2 className="mt-8 text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">Send us the drawing</h2>
        <p className="mt-6 max-w-[760px] text-[15px] leading-[1.45] text-white/90 sm:text-[17px]">
          Semi-finished stock or fully machined parts. Our teams in India and Vietnam are ready to confirm material, lead time and pricing for your project.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="mailto:info@fluoroplastsolutions.in" className="inline-flex h-11 items-center justify-center bg-white px-8 text-[11px] font-medium uppercase tracking-[.04em] text-[#1a2025] transition hover:bg-[#d9f4f7]">
            Email our team
          </a>
          <a href="tel:+919953289335" className="inline-flex h-11 items-center justify-center border border-white/75 px-8 text-[11px] font-medium tracking-[.04em] transition hover:bg-white/10">
            +91 99532 89335
          </a>
        </div>
        <p className="mt-7 text-[14px] text-[#48b4cf] sm:text-[16px]">24h quote response · MTR per shipment · India &amp; Vietnam stock</p>
      </div>
    </section>
  );
}
