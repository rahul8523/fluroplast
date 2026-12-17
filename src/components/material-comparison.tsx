const materials = [
  ["Virgin PTFE", "260", "−200", "2.17", "20–35", "Excellent", "60", "ESD grade avail.", "FDA 21 CFR ✓", "Sheet · Rod · Tube · Film"],
  ["TFM Modified PTFE", "260", "−200", "2.18", "28–36", "Excellent", "60", "—", "FDA grade avail.", "Sheet · Rod"],
  ["PFA", "260", "−200", "2.15", "28–33", "Excellent", "56", "—", "FDA 21 CFR ✓", "Tube · Sheet · Rod"],
  ["FEP", "200", "−200", "2.15", "20–28", "Excellent", "60", "—", "FDA avail.", "Sheet · Film · Tube"],
  ["PVDF", "150", "−40", "1.78", "40–55", "Very Good", "10", "—", "USP Class VI ✓", "Sheet · Rod · Pipe"],
  ["ePTFE", "260", "−200", "1.0–1.5", "3–12", "Excellent", "45", "—", "FDA avail.", "Sheet · Tape · Membrane"],
  ["ETFE / ECTFE", "180", "−100", "1.73", "42–50", "Very Good", "50", "—", "—", "Sheet · Film · Tube"],
  ["PEEK", "250", "−100", "1.32", "95–105", "Good", "20", "ESD grade avail.", "ISO 10993 ✓", "Rod · Sheet · Tube"],
  ["PTFE Filled Grades", "260", "−200", "2.20–2.25", "10–24", "Excellent", "25–50", "—", "Non-food contact", "Sheet · Rod · Tube"],
  ["ESD PTFE / PEEK", "260", "−200", "1.32–2.20", "Varies", "Excellent–Good", "ESD controlled", "10⁶–10⁹ Ω/sq ✓", "Grade dependent", "Sheet · Rod"],
] as const;

const headers = ["Material", "Max °C", "Min °C", "Density", "Tensile MPa", "Chemical", "Dielectric kV/mm", "ESD", "FDA / Food", "Forms"] as const;

export function MaterialComparison() {
  return (
    <section className="bg-[#f1f5fb] px-5 py-16 text-[#111820] sm:px-10 sm:py-20 lg:px-0" aria-labelledby="material-comparison-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Material comparison</span>
            </div>
            <h2 id="material-comparison-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">10 materials. One table.</h2>
          </div>
          <p className="max-w-[650px] text-[15px] leading-[1.45] tracking-normal text-[#64717c] sm:text-[17px]">
            Use this to justify material selection, build engineering reports, or choose between fluoropolymer families.
          </p>
        </div>

        <div className="minimal-scrollbar mt-10 overflow-x-auto border border-[#d8e0e7] sm:mt-11">
          <table className="min-w-[1120px] w-full border-collapse text-left">
            <caption className="sr-only">Fluoropolymer material comparison table</caption>
            <thead className="bg-[#111] text-white">
              <tr className="font-mono text-[9px] uppercase tracking-[.11em] sm:text-[10px]">
                {headers.map((header) => <th key={header} scope="col" className="whitespace-nowrap px-4 py-4 font-medium">{header}</th>)}
              </tr>
            </thead>
            <tbody className="text-[12px] text-[#718090] sm:text-[13px]">
              {materials.map((row, index) => (
                <tr key={row[0]} className={index % 2 === 1 ? "bg-[#e2f5f8]" : "bg-white"}>
                  <th scope="row" className="whitespace-nowrap px-4 py-3.5 font-medium text-[#28343f]">{row[0]}</th>
                  {row.slice(1).map((value, valueIndex) => (
                    <td key={`${row[0]}-${valueIndex}`} className={`whitespace-nowrap px-4 py-3.5 ${value === "Excellent" ? "font-medium text-[#0868ba]" : ""}`}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
