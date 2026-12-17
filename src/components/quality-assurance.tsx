import { ShieldCheckIcon } from "@heroicons/react/24/outline";

const qualityChecks = [
  ["Density measurement", "ASTM D792 · water displacement method", "Every batch"],
  ["Tensile strength & elongation", "ASTM D4894 / D638 · break load & %", "Every batch"],
  ["Hardness (Shore D)", "ASTM D2240 · durometer", "Every batch"],
  ["Dimensional inspection", "DIN / ASTM tolerance verification", "100%"],
  ["Dielectric strength", "ASTM D149 · electrical grades", "On spec"],
  ["Surface resistivity (ESD)", "10⁶–10⁹ Ω/sq verification", "ESD grades"],
  ["Chemical resistance", "Immersion testing per requirement", "On request"],
  ["Material test report (MTR)", "Full batch-level documentation", "Standard"],
] as const;

const commitments = [
  "100% batch traceability, from raw material lot to production run.",
  "MTR on every shipment, with applicable certifications.",
  "Identical testing protocols under one quality management system.",
  "Third-party testing available for customer qualification.",
];

export function QualityAssurance() {
  return (
    <section className="bg-white px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="quality-assurance-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Quality assurance</span>
            </div>
            <h2 id="quality-assurance-title" className="mt-6 max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              Proof before dispatch.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Every batch is tested against international standards. Our in-house laboratory provides full control over dimensional, mechanical and electrical verification.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-11 lg:grid-cols-[1.25fr_.9fr] lg:gap-10">
          <div className="border-t border-[#d8e0e7]">
            {qualityChecks.map(([name, standard, status]) => (
              <div key={name} className="flex items-center justify-between gap-5 border-b border-[#d8e0e7] py-4 sm:py-5">
                <div className="min-w-0">
                  <h3 className="text-[14px] font-black capitalize leading-tight text-[#1d2935] sm:text-[15px]">{name}</h3>
                  <p className="mt-2 font-mono text-[9px] leading-tight text-[#718090] sm:text-[10px]">{standard}</p>
                </div>
                <span className="shrink-0 bg-[#e4f5fa] px-2 py-1.5 font-mono text-[9px] font-medium capitalize text-[#1674b9]">{status}</span>
              </div>
            ))}
          </div>

          <div className="border-l-[3px] border-[#187ac4] pl-5 sm:pl-7 lg:mt-0 lg:pl-7">
            <ShieldCheckIcon className="h-11 w-11 text-[#0d6bc5]" strokeWidth={2.1} aria-hidden="true" />
            <h3 className="mt-7 max-w-[470px] text-[27px] font-black uppercase leading-[.92] tracking-[-.06em] lg:text-[2.2rem]">One quality commitment.</h3>
            <ul className="mt-7 space-y-4 text-[14px] leading-[1.35] text-[#3f4b57] sm:text-[15px]">
              {commitments.map((commitment) => (
                <li key={commitment} className="flex gap-3">
                  <span className="shrink-0 text-[17px] leading-none text-[#187ac4]">✓</span>
                  <span>{commitment}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
