const capabilities = [
  {
    title: "Material Lab",
    description: "Melt-flow, density, dielectric and thermal analysis on every incoming resin lot.",
    tone: "bg-[#075c9d]",
    icon: "lab",
  },
  {
    title: "Metrology",
    description: "CMM and optical measurement with full dimensional reports against your drawing.",
    tone: "bg-[#43a3b7]",
    icon: "measure",
  },
  {
    title: "Integrity Testing",
    description: "High-voltage spark testing, holiday detection and hydrostatic proof on linings.",
    tone: "bg-[#2b819e]",
    icon: "scan",
  },
  {
    title: "Documentation",
    description: "Traceable material certificates, PMI records and inspection dossiers per batch.",
    tone: "bg-[#1b5e82]",
    icon: "document",
  },
] as const;

function CapabilityIcon({ type }: { type: (typeof capabilities)[number]["icon"] }) {
  if (type === "lab") {
    return <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4h8M15 4v8l-7 12a3 3 0 0 0 2.6 4h10.8A3 3 0 0 0 24 24l-7-12V4M10 22h12" /></svg>;
  }
  if (type === "measure") {
    return <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m7 8 17 17M5 11l6-6M10 16l3-3M15 21l3-3M20 26l6-6" /><path d="m6 7 2-2 19 19-2 2z" /></svg>;
  }
  if (type === "scan") {
    return <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11 4H7a3 3 0 0 0-3 3v4M21 4h4a3 3 0 0 1 3 3v4M28 21v4a3 3 0 0 1-3 3h-4M11 28H7a3 3 0 0 1-3-3v-4M10 16h12M16 10v12" /></svg>;
  }
  return <svg viewBox="0 0 32 32" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 3h11l6 6v20H8zM19 3v7h6M12 17h8M12 22h8" /><path d="m21 22 2 2 4-5" /></svg>;
}

export function TechnicalSection() {
  return (
    <section id="technical-centre" className="bg-[#063d6d] px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]">
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#53bed0]">
          <span>06</span>
          <span className="h-px w-10 bg-[#53bed0]" />
          <span className="text-white/75">Technicle</span>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[1.35fr_.9fr] lg:items-start lg:gap-20">
          <h2 className="max-w-[560px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.75rem,4.2vw,3.8rem)]">
            Proof before
            <br />
            dispatch
          </h2>
          <p className="max-w-[430px] pt-1 text-[14px] leading-[1.28] tracking-[-.035em] text-white/80 sm:text-[15px] lg:justify-self-end lg:pt-12">
            Our in-house technical centre exists so that a claim about a part is always a measurement, never an assurance.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {capabilities.map((capability) => (
            <article key={capability.title} className={`${capability.tone} min-h-[174px] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7`}>
              <div className="flex h-9 items-center text-white/90"><CapabilityIcon type={capability.icon} /></div>
              <h3 className="mt-5 text-[19px] font-medium uppercase leading-none tracking-[-.04em]">{capability.title}</h3>
              <p className="mt-4 text-[12px] leading-[1.4] text-white/85 sm:text-[13px]">{capability.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
