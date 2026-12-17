const guides = [
  ["01", "PTFE gasket design guide", "Thickness, bolt load, creep management and grade selection for flanged joints."],
  ["02", "Machining PTFE — best practices", "Speeds, feeds, tooling and cooling for PTFE rod and sheet."],
  ["03", "FDA-grade materials for pharma & food", "Compliance, documentation and cleaning validation guidance."],
  ["04", "PTFE bearing & bushing design", "PV limits, clearances, surface finish, dry vs lubricated data."],
  ["05", "High-temperature applications", "Strategies near the 260°C PTFE and 250°C PEEK limits."],
  ["06", "Exporting fluoropolymers", "HS codes, REACH, RoHS, CoO and import duty guidance."],
  ["07", "Machining PEEK — engineering guide", "Speeds, feeds, tolerances and fixturing for precision PEEK."],
  ["08", "PVDF piping & vessel design", "Structural piping, pump bodies, CIP/SIP compatibility."],
  ["09", "Fluoropolymer selection guide", "When to use PTFE vs TFM vs PFA vs FEP vs PVDF vs PEEK."],
] as const;

export function ApplicationGuides() {
  return (
    <section id="application-guides" className="bg-white px-5 py-16 text-[#111820] sm:px-10 sm:py-20 lg:px-0" aria-labelledby="application-guides-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Application guides</span>
            </div>
            <h2 id="application-guides-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">
              Engineering guides &amp;
              <br />
              reference.
            </h2>
          </div>
          <p className="max-w-[650px] text-[15px] leading-[1.45] tracking-normal text-[#64717c] sm:text-[17px]">
            Downloadable PDF guides on designing, specifying, machining and using fluoropolymers and PEEK in industrial applications.
          </p>
        </div>

        <div className="mt-10 border-t border-[#d8e0e7] sm:mt-11">
          {guides.map(([number, title, description]) => (
            <article key={number} className="grid gap-3 border-b border-[#d8e0e7] py-5 sm:grid-cols-[44px_1.05fr_1.7fr_auto] sm:items-center sm:gap-4 sm:py-6">
              <span className="font-mono text-[11px] font-medium text-[#187ac4]">{number}</span>
              <h3 className="text-[15px] font-black uppercase leading-[1.1] tracking-normal sm:text-[16px]">{title}</h3>
              <p className="text-[14px] leading-[1.35] text-[#718090] sm:text-[15px]">{description}</p>
              <a href="#application-guides" className="pt-1 text-[12px] font-semibold uppercase tracking-[.08em] text-[#0868ba] transition hover:text-[#07569c] sm:pt-0">PDF <span className="ml-1">↓</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
