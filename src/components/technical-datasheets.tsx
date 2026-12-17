const datasheets = [
  ["Virgin PTFE", "Standard & FDA grade – Sheet · Rod · Tube · Film"],
  ["TFM Modified PTFE", "Enhanced purity – lower permeation"],
  ["Glass-filled PTFE", "15% & 25% glass – Sheet · Rod"],
  ["Carbon-filled PTFE", "15% & 25% carbon – Sheet · Rod"],
  ["ePTFE", "Expanded PTFE – Sheet · Tape · Membrane"],
  ["ETFE / ECTFE", "Tough, impact-resistant fluoropolymers"],
  ["PEEK", "Rod · Sheet · Tube – ISO 10993, 250°C"],
  ["ESD PEEK", "Antistatic PEEK – Rod · Sheet"],
] as const;

export function TechnicalDatasheets() {
  return (
    <section id="datasheets" className="bg-[linear-gradient(110deg,#061b48_0%,#073c7b_52%,#0759a8_100%)] px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-0" aria-labelledby="datasheets-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#55b9e4] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#55b9e4]" />
              <span>Technical datasheets</span>
            </div>
            <h2 id="datasheets-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">
              Download. Reference.
              <br />
              Specify.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-normal text-white/70 sm:text-[17px]">
            Full property datasheets for every material — PDF, batch-traceable, ready to attach to specifications or RFQs.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-11 lg:grid-cols-4">
          {datasheets.map(([title, description]) => (
            <article key={title} className="flex min-h-[198px] flex-col border border-white/15 bg-white/[.06] p-6 transition-colors hover:border-[#55b9e4]/70 hover:bg-white/[.1] sm:p-7">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[.15em] text-[#55b9e4]">PDF datasheet</p>
              <h3 className="mt-6 text-[18px] font-black uppercase leading-[1.05] tracking-normal sm:text-[19px]">{title}</h3>
              <p className="mt-3 text-[13px] leading-[1.4] text-white/60 sm:text-[14px]">{description}</p>
              <a href="#datasheets" className="mt-auto pt-6 text-[12px] font-medium uppercase tracking-[.08em] text-white transition hover:text-[#55b9e4]">Download <span className="ml-1">↓</span></a>
            </article>
          ))}
        </div>

        <div className="mt-9 flex flex-col gap-6 border border-white/15 bg-white/[.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-7 sm:py-6">
          <div>
            <h3 className="text-[17px] font-black uppercase leading-none tracking-normal sm:text-[18px]">All 14 datasheets — single ZIP</h3>
            <p className="mt-3 text-[13px] text-white/55 sm:text-[14px]">Plus dimensional tolerance tables for your materials library.</p>
          </div>
          <a href="#datasheets" className="inline-flex h-11 items-center justify-center bg-white px-6 text-[11px] font-medium uppercase tracking-[.08em] text-[#07569c] transition hover:bg-[#d9f4f7] sm:min-w-[190px]">Download all <span className="ml-2 text-lg leading-none">→</span></a>
        </div>
      </div>
    </section>
  );
}
