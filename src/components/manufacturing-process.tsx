const processSteps = [
  ["01", "Raw material receipt", "Incoming inspection — grade verification, moisture, contamination. Batch traceability assigned.", ""],
  ["02", "Moulding & extrusion", "RAM extrusion for rod, isostatic press for sheet, paste extrusion for tube, compression for filled grades.", "20–30 MPa"],
  ["03", "Sintering", "Controlled-temperature ovens fuse polymer particles — critical for density and mechanical properties.", "PTFE 370–380°C"],
  ["04", "Cooling & conditioning", "Controlled cooling rate prevents internal stress and warping. Dimensional stability verified.", ""],
  ["05", "CNC machining & cutting", "CNC turning/milling for rod, bandsaw and water-jet for sheet, skiving for thin film.", ""],
  ["06", "Dimensional inspection", "Every piece measured against spec — thickness, diameter, length, flatness to DIN/ASTM.", ""],
  ["07", "Material testing", "In-house mechanical, electrical, and chemical testing. ESD grades tested for surface resistivity.", ""],
  ["08", "Certification & packaging", "MTR generated per batch. FDA/USP documentation prepared. Product labelled and packed.", ""],
  ["09", "Dispatch & logistics", "Export documentation prepared. India serves global; Vietnam serves Asia-Pacific.", ""],
] as const;

export function ManufacturingProcess() {
  return (
    <section className="bg-[#073c73] px-5 py-14 text-white sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="manufacturing-process-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#55b9e4] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#55b9e4]" />
              <span>How we make it</span>
            </div>
            <h2 id="manufacturing-process-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] text-white lg:text-[2.8rem]">
              Controlled at every step.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-white/70 sm:text-[17px]">
            From incoming resin to certified stock — every stage is controlled and documented at both plants.
          </p>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-10">
          {processSteps.map(([number, title, description, note]) => (
            <article key={number} className="min-h-[165px] border-t border-white/20 pt-6">
              <p className="font-mono text-[12px] text-[#55b9e4]">{number}</p>
              <h3 className="mt-5 text-[17px] font-black uppercase leading-[1.05] tracking-[-.04em] text-white sm:text-[18px]">{title}</h3>
              <p className="mt-5 max-w-[390px] text-[14px] leading-[1.5] text-white/65 sm:text-[15px]">{description}</p>
              {note ? <p className="mt-3 font-mono text-[11px] text-[#55b9e4]">{note}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
