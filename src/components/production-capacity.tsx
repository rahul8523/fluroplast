const capacityRows = [
  ["PTFE", "PTFE – Virgin & FDA", "Primary", "✓", "Sheet · Rod · Tube · Film", "High volume"],
  ["FILLED PTFE", "Filled Grades", "Primary", "✓", "Sheet · Rod · Tube", "High volume"],
  ["TFM", "TFM Modified PTFE", "Primary", "✓", "Sheet · Rod", "Medium–high"],
  ["ESD", "ESD PTFE & PEEK", "Primary", "✓", "Sheet · Rod", "Specialised"],
  ["PEEK", "PEEK & Grades", "Primary", "✓", "Rod · Sheet · Tube", "Medium"],
  ["PVDF", "PVDF", "✓", "✓", "Sheet · Rod · Pipe", "Medium"],
  ["PFA", "PFA", "✓", "✓", "Tube · Sheet · Rod", "Medium"],
  ["FEP", "FEP", "✓", "✓", "Sheet · Film · Tube", "Medium"],
  ["ePTFE", "Expanded PTFE", "✓", "✓", "Sheet · Tape · Membrane", "Specialised"],
  ["ETFE", "ETFE / ECTFE", "✓", "✓", "Sheet · Film", "Made to order"],
] as const;

export function ProductionCapacity() {
  return (
    <section className="bg-white px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="production-capacity-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Production capacity</span>
            </div>
            <h2 id="production-capacity-title" className="mt-6 max-w-[620px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              Capacity by material &amp;
              <br />
              plant.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Indicative annual production capacity across both facilities. Capacity is scalable for high-volume and contract manufacturing requirements.
          </p>
        </div>

        <div className="mt-10 overflow-x-auto border border-[#d8e0e7] sm:mt-11">
          <table className="min-w-[820px] w-full border-collapse text-left">
            <caption className="sr-only">Production capacity by material and plant</caption>
            <thead className="bg-[#073c73] text-white">
              <tr className="font-mono text-[9px] uppercase tracking-[.1em] sm:text-[10px]">
                <th scope="col" className="px-5 py-4 font-medium sm:px-6">Material family</th>
                <th scope="col" className="px-5 py-4 font-medium sm:px-6">India</th>
                <th scope="col" className="px-5 py-4 font-medium sm:px-6">Vietnam</th>
                <th scope="col" className="px-5 py-4 font-medium sm:px-6">Forms</th>
                <th scope="col" className="px-5 py-4 font-medium sm:px-6">Indicative capacity</th>
              </tr>
            </thead>
            <tbody className="text-[12px] text-[#73808d] sm:text-[13px]">
              {capacityRows.map(([code, label, india, vietnam, forms, capacity], index) => (
                <tr key={code} className={index % 2 === 1 ? "bg-[#f1f5fb]" : "bg-white"}>
                  <th scope="row" className="whitespace-nowrap px-5 py-4 font-medium text-[#27323d] sm:px-6">
                    <span className="font-semibold">{code}</span> <span>{label}</span>
                  </th>
                  <td className={`whitespace-nowrap px-5 py-4 sm:px-6 ${india === "✓" ? "text-[#748596]" : ""}`}>{india}</td>
                  <td className="whitespace-nowrap px-5 py-4 text-[#748596] sm:px-6">{vietnam}</td>
                  <td className="whitespace-nowrap px-5 py-4 sm:px-6">{forms}</td>
                  <td className="whitespace-nowrap px-5 py-4 sm:px-6">{capacity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-[11px] leading-[1.45] text-[#64717c] sm:text-[12px]">
          “Primary” indicates the lead production plant. All materials are available from both plants. Contact our team for exact tonnage and lead-time commitments on specific grades.
        </p>
      </div>
    </section>
  );
}
