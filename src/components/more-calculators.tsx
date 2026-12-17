const moreCalculators = [
  {
    number: "04",
    badge: "New",
    title: "Thermal expansion",
    category: "All fluoropolymer grades in service",
    description: "Dimensional change across operating temperature range. Critical for gasket and seal design.",
    features: ["All 10 expansion coefficients", "Length change from ΔT", "Assembly clearance guide"],
  },
  {
    number: "05",
    badge: "Calculator",
    title: "Gasket compression",
    category: "PTFE, TFM & ePTFE seals",
    description: "Seating stress, bolt torque and minimum compression for sheet gaskets on standard flange classes.",
    features: ["Bolt torque → seating stress", "Minimum seating stress check", "TFM and ePTFE data"],
  },
  {
    number: "06",
    badge: "Calculator",
    title: "Machining tolerance guide",
    category: "PTFE, PEEK & PVDF",
    description: "Recommended stock oversize, surface speed and feed rate for each material.",
    features: ["CNC turning & milling", "Stock oversize for creep", "Achievable tolerances"],
  },
  {
    number: "07",
    badge: "Calculator",
    title: "Creep & cold flow",
    category: "Long-term deformation under load",
    description: "Compare PTFE, TFM, glass-filled PTFE and PEEK under the same sustained load.",
    features: ["Grade-specific creep rates", "Service life projection", "Filled grade advantage"],
  },
  {
    number: "08",
    badge: "Calculator",
    title: "Dielectric thickness",
    category: "Electrical insulation sizing",
    description: "Minimum sheet thickness to insulate a given voltage for PTFE, FEP and ETFE.",
    features: ["V to kV input", "Safety factor 2× / 3× / 5×", "Min thickness output"],
  },
  {
    number: "09",
    badge: "Calculator",
    title: "Order quantity estimator",
    category: "Parts → raw material",
    description: "How many sheets or rods to order for your part quantity, with waste allowance.",
    features: ["Nesting efficiency", "Scrap factor included", "Suggested order size"],
  },
] as const;

export function MoreCalculators() {
  return (
    <section className="relative z-10 -mt-px border-t-0 bg-white px-5 pb-16 pt-0 text-[#111820] sm:px-10 sm:pb-20 lg:px-0" aria-labelledby="more-calculators-title">
      <div className="mx-auto max-w-[1235px]">
        <h2 id="more-calculators-title" className="text-[24px] font-black uppercase leading-none tracking-normal sm:text-[28px]">More calculators</h2>

        <div className="mt-8 grid gap-px bg-[#d8e0e7] sm:grid-cols-2 lg:grid-cols-3">
          {moreCalculators.map((calculator) => (
            <article key={calculator.number} className="flex min-h-[325px] flex-col bg-white p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[12px] font-medium text-[#187ac4]">{calculator.number}</span>
                <span className="bg-[#e5f5f8] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[.12em] text-[#4a6f85]">{calculator.badge}</span>
              </div>
              <h3 className="mt-6 text-[18px] font-black uppercase leading-[1.05] tracking-normal sm:text-[19px]">{calculator.title}</h3>
              <p className="mt-2 text-[13px] font-medium text-[#0868ba] sm:text-[14px]">{calculator.category}</p>
              <p className="mt-5 text-[15px] leading-[1.45] text-[#718090]">{calculator.description}</p>
              <ul className="mt-5 space-y-2 text-[13px] text-[#4b5966]">
                {calculator.features.map((feature) => (
                  <li key={feature} className="flex gap-2"><span className="text-[#187ac4]">—</span><span>{feature}</span></li>
                ))}
              </ul>
              <a href="#calculators" className="mt-auto pt-6 text-[13px] font-semibold uppercase tracking-[.08em] text-[#0868ba] transition hover:text-[#07569c]">Launch <span className="ml-1">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
