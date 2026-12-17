'use client';

import { useMemo, useState } from "react";

type Rating = "A" | "B" | "C";

type ChemicalRecord = readonly [material: string, rating: Rating, maxTemp: number, notes: string];

const chemicalDatabase: Record<string, ChemicalRecord[]> = {
  "Hydrofluoric Acid (HF)": [
    ["PTFE", "A", 260, "Fully resistant all concentrations — one of very few materials unaffected by HF"],
    ["TFM", "A", 260, "Excellent — lower permeation than PTFE"],
    ["PFA", "A", 260, "Excellent resistance"],
    ["FEP", "A", 200, "Excellent resistance"],
    ["PVDF", "B", 60, "Resistant to 40% — limited above 60°C or concentrated HF"],
    ["ePTFE", "A", 260, "Excellent — same as PTFE"],
    ["ETFE/ECTFE", "B", 100, "Limited — check concentration and temperature"],
    ["PEEK", "C", 0, "Service temperature exceeds max 0°C for this chemical"],
  ],
  "Hydrochloric Acid (HCl)": [
    ["PTFE", "A", 260, "Excellent resistance across concentration range"],
    ["TFM", "A", 260, "Excellent resistance with low permeation"],
    ["PFA", "A", 260, "Excellent resistance"],
    ["FEP", "A", 200, "Excellent at moderate service temperatures"],
    ["PVDF", "A", 120, "Good resistance for most process concentrations"],
    ["ePTFE", "A", 260, "Excellent resistance"],
    ["ETFE/ECTFE", "B", 100, "Consult for high concentration and temperature"],
    ["PEEK", "B", 80, "Moderate resistance — verify concentration"],
  ],
  "Sulfuric Acid (H₂SO₄)": [
    ["PTFE", "A", 260, "Excellent resistance in most concentrations"],
    ["TFM", "A", 260, "Excellent — suitable for demanding service"],
    ["PFA", "A", 260, "Excellent resistance"],
    ["FEP", "B", 150, "Good resistance below recommended temperature"],
    ["PVDF", "B", 80, "Check concentration and elevated temperature"],
    ["ePTFE", "A", 260, "Excellent resistance"],
    ["ETFE/ECTFE", "B", 80, "Limited at high concentration"],
    ["PEEK", "C", 25, "Not recommended for concentrated acid"],
  ],
  "Sodium Hydroxide (NaOH)": [
    ["PTFE", "A", 260, "Excellent resistance"],
    ["TFM", "A", 260, "Excellent resistance"],
    ["PFA", "A", 260, "Excellent resistance"],
    ["FEP", "A", 200, "Excellent resistance"],
    ["PVDF", "A", 100, "Good resistance up to service limit"],
    ["ePTFE", "A", 260, "Excellent resistance"],
    ["ETFE/ECTFE", "A", 100, "Good resistance"],
    ["PEEK", "B", 100, "Moderate resistance — confirm grade"],
  ],
  "Acetone": [
    ["PTFE", "A", 260, "Unaffected by acetone"],
    ["TFM", "A", 260, "Excellent resistance"],
    ["PFA", "A", 260, "Excellent resistance"],
    ["FEP", "A", 200, "Excellent resistance"],
    ["PVDF", "C", 25, "Not recommended — swelling may occur"],
    ["ePTFE", "A", 260, "Excellent resistance"],
    ["ETFE/ECTFE", "B", 60, "Consult for continuous service"],
    ["PEEK", "A", 150, "Good resistance"],
  ],
};

const ratingStyles: Record<Rating, string> = {
  A: "bg-[#1f9d5c] text-white",
  B: "bg-[#e49a00] text-[#17212a]",
  C: "bg-[#e52d36] text-white",
};

export function ChemicalResistance() {
  const [chemical, setChemical] = useState(Object.keys(chemicalDatabase)[0]);
  const [temperature, setTemperature] = useState(25);
  const records = useMemo(() => chemicalDatabase[chemical], [chemical]);

  return (
    <section id="chemical-resistance" className="bg-white px-5 py-16 text-[#111820] sm:px-10 sm:py-20 lg:px-0" aria-labelledby="chemical-resistance-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Chemical resistance database</span>
            </div>
            <h2 id="chemical-resistance-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">
              500+ chemicals. Instant
              <br />
              lookup.
            </h2>
          </div>
          <p className="max-w-[650px] text-[15px] leading-[1.45] tracking-normal text-[#64717c] sm:text-[17px]">
            Check compatibility for PTFE, TFM, PFA, FEP, PVDF, ePTFE, ETFE and PEEK at once — rating, temperature limit and notes per material.
          </p>
        </div>

        <div className="mt-10 overflow-hidden border border-[#d8e0e7] sm:mt-11">
          <div className="grid gap-5 bg-white p-5 sm:grid-cols-[1.7fr_.9fr] sm:p-6">
            <label className="block">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#718090]">Chemical</span>
              <select value={chemical} onChange={(event) => setChemical(event.target.value)} className="mt-2 h-11 w-full border border-[#d8e0e7] bg-white px-3 text-[15px] text-[#303b46] outline-none focus:border-[#0879c1] focus:ring-2 focus:ring-[#0879c1]/15">
                {Object.keys(chemicalDatabase).map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#718090]">Service temp (°C)</span>
              <input type="number" value={temperature} onChange={(event) => setTemperature(Number(event.target.value))} className="mt-2 h-11 w-full border border-[#d8e0e7] bg-white px-3 text-[15px] text-[#303b46] outline-none focus:border-[#0879c1] focus:ring-2 focus:ring-[#0879c1]/15" />
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-[760px] w-full border-collapse text-left">
              <caption className="sr-only">Chemical compatibility results</caption>
              <thead className="bg-[#111] text-white">
                <tr className="font-mono text-[9px] uppercase tracking-[.12em] sm:text-[10px]">
                  <th className="px-5 py-4 font-medium sm:px-6">Material</th>
                  <th className="px-5 py-4 font-medium sm:px-6">Rating</th>
                  <th className="px-5 py-4 font-medium sm:px-6">Max temp</th>
                  <th className="px-5 py-4 font-medium sm:px-6">Notes</th>
                </tr>
              </thead>
              <tbody className="text-[13px] text-[#718090] sm:text-[14px]">
                {records.map((record, index) => {
                  const [material, rating, maxTemp, notes] = record;
                  const isOverLimit = temperature > maxTemp;
                  return (
                    <tr key={material} className={index % 2 === 1 ? "bg-[#e2f5f8]" : "bg-white"}>
                      <th className="whitespace-nowrap px-5 py-3.5 font-medium text-[#28343f] sm:px-6" scope="row">{material}</th>
                      <td className="px-5 py-3.5 sm:px-6"><span className={`inline-flex min-w-8 items-center justify-center px-2 py-1 font-mono text-[11px] font-medium ${isOverLimit ? "bg-[#e52d36] text-white" : ratingStyles[rating]}`}>{isOverLimit ? "C" : rating}</span></td>
                      <td className="whitespace-nowrap px-5 py-3.5 sm:px-6">{maxTemp}°C</td>
                      <td className="px-5 py-3.5 sm:px-6">{isOverLimit ? `Service temp ${temperature}°C exceeds max ${maxTemp}°C for this chemical` : notes}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="border-t border-[#d8e0e7] px-5 py-3 font-mono text-[10px] uppercase tracking-[.12em] text-[#718090] sm:px-6">A = excellent &nbsp; B = moderate &nbsp; C = not recommended &nbsp; — = consult</p>
        </div>
      </div>
    </section>
  );
}
