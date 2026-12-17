export function TechnicalFinalCta() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(110deg,#07529a_0%,#064486_52%,#075eb0_100%)] px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-0" aria-labelledby="technical-final-cta-title">
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(90deg,transparent_0%,rgba(0,34,91,.45)_50%,transparent_100%),repeating-linear-gradient(90deg,transparent_0,transparent_92px,rgba(44,173,220,.22)_93px,transparent_94px)]" />
      <div className="relative mx-auto flex min-h-[310px] max-w-[1235px] flex-col items-center justify-center text-center">
        <p className="font-mono text-[10px] font-medium uppercase tracking-[.18em] text-white/90 sm:text-[11px]">Start your project</p>
        <h2 id="technical-final-cta-title" className="mt-8 max-w-[1000px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">Can&apos;t find what you need?</h2>
        <p className="mt-6 max-w-[650px] text-[15px] leading-[1.45] text-white/90 sm:text-[17px]">Talk to our engineers directly. We&apos;ll help you select the right material across our full fluoropolymer and PEEK range.</p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a href="mailto:info@fluoroplastsolutions.in?subject=Technical material enquiry" className="inline-flex h-11 items-center justify-center bg-white px-7 text-[11px] font-normal uppercase tracking-[.05em] text-[#1a2025] transition hover:bg-[#d9f4f7] sm:min-w-[165px]">Request a quote</a>
          <a href="tel:+919953289335" className="inline-flex h-11 items-center justify-center border border-white/75 px-7 text-[11px] font-normal uppercase tracking-[.05em] text-white transition hover:bg-white/10 sm:min-w-[180px]">Call our engineers</a>
        </div>
      </div>
    </section>
  );
}
