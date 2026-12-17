const responsibilityAreas = [
  {
    title: "Health & safety",
    description: "A safe workplace is non-negotiable. Both plants operate structured HSE protocols covering machine safety, thermal-process handling, and PPE.",
    items: [
      "Defined safe-operating procedures for all machinery",
      "Controlled handling of high-temperature sintering",
      "PPE and fume-extraction in processing areas",
      "Regular workforce safety training",
    ],
  },
  {
    title: "Environmental responsibility",
    description: "We work to minimise waste and environmental impact across both plants, recovering machining off-cuts and managing process emissions responsibly.",
    items: [
      "Machining scrap recovery and reprocessing",
      "Responsible process-emission management",
      "RoHS & REACH compliant material sourcing",
      "Waste reduction targets year-on-year",
    ],
  },
  {
    title: "People & governance",
    description: "Skilled people and consistent processes are the foundation of consistent quality. We invest in our workforce at both manufacturing locations.",
    items: [
      "Skilled production & quality workforce",
      "Ethical sourcing and supply practices",
      "ISO 9001 governance across both plants",
      "Local employment in India & Vietnam",
    ],
  },
] as const;

export function ResponsibilitySection() {
  return (
    <section className="bg-white px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="responsibility-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Responsibility</span>
            </div>
            <h2 id="responsibility-title" className="mt-6 max-w-[760px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              People. Process. Planet.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Responsible manufacturing protects our people, communities and environment at both locations.
          </p>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-8">
          {responsibilityAreas.map((area) => (
            <article key={area.title} className="border-t border-[#d8e0e7] pt-6 sm:pt-7">
              <h3 className="text-[19px] font-black uppercase leading-[1.05] tracking-[-.045em] sm:text-[20px]">{area.title}</h3>
              <p className="mt-6 text-[14px] leading-[1.5] text-[#64717c] sm:text-[15px]">{area.description}</p>
              <ul className="mt-6 space-y-4 text-[14px] leading-[1.35] text-[#3f4b57] sm:text-[15px]">
                {area.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="shrink-0 text-[17px] leading-none text-[#187ac4]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
