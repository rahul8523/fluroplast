export function ContactSection() {
  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-[#0757a0] px-5 py-8 text-white sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]"
    >
      <div className="pointer-events-none absolute inset-0 opacity-25 [background-image:linear-gradient(90deg,transparent_0%,rgba(0,34,91,.55)_50%,transparent_100%),repeating-linear-gradient(90deg,transparent_0,transparent_92px,rgba(44,173,220,.25)_93px,transparent_94px)]" />
      <div className="relative mx-auto flex min-h-[330px] max-w-[1235px] flex-col items-center justify-center text-center">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-white/90">
          <span>09</span>
          <span className="h-px w-10 bg-white/80" />
          <span>Get in touch</span>
        </div>
        <h2 className="mt-8 text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.5rem,5vw,4.4rem)]">
          Send us the drawing
        </h2>
        <p className="mt-6 max-w-[780px] text-[14px] leading-[1.3] text-white/90 sm:text-[15px]">
          Share a drawing, a spec sheet or just the chemistry and temperature.
          Our engineers respond with a material recommendation within two
          working days.
        </p>
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="mailto:info@fluoroplastsolutions.in"
            className="inline-flex h-11 items-center justify-center bg-white px-8 text-[11px] font-medium uppercase tracking-[.04em] text-[#1a2025] transition hover:bg-[#d9f4f7]"
          >
            Email our team
          </a>
          <a
            href="tel:+919953289335"
            className="inline-flex h-11 items-center justify-center border border-white/75 px-8 text-[11px] font-medium tracking-[.04em] transition hover:bg-white/10"
          >
            +91 99532 89335
          </a>
        </div>
      </div>
    </section>
  );
}
