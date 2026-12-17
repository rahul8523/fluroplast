import { GlobeAsiaAustraliaIcon, WrenchIcon } from "@heroicons/react/24/outline";

const capabilities = [
  {
    eyebrow: "Fluoropolymer materials",
    title: "Advanced materials platform",
    icon: "layers",
    items: [
      "PTFE – virgin & modified grades",
      "Filled PTFE – glass, carbon, bronze, graphite",
      "FEP & PFA",
      "PVDF & ETFE / ECTFE",
      "PEEK & ESD grades",
      "Other high-performance fluoropolymers on request",
    ],
  },
  {
    eyebrow: "Semi-finished products",
    title: "Semi-finished forms",
    icon: "factory",
    items: [
      "Sheets & skived sheets",
      "Rods & blocks",
      "Tubes & liners",
      "Films & thin sections",
      "Machining blanks",
      "Custom sizes and forms",
    ],
  },
  {
    eyebrow: "Finished products",
    title: "Finished components",
    icon: "wrench",
    items: [
      "Valve seats, seals & rings",
      "Gaskets & envelope gaskets",
      "Bushings & bearings",
      "Chemical-resistant linings",
      "Electrical & insulation parts",
      "Pharma & food-contact components",
      "Custom CNC-machined parts",
    ],
  },
] as const;

function CapabilityIcon({ type }: { type: (typeof capabilities)[number]["icon"] }) {
  if (type === "layers") {
    return (
      <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m8 17 16-9 16 9-16 9-16-9Z" />
        <path d="m8 24 16 9 16-9M8 31l16 9 16-9" />
      </svg>
    );
  }

  if (type === "factory") {
    return (
      <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M7 40V20l11 6V18l11 6V12h12v28H7Z" />
        <path d="M14 33h.01M22 33h.01M30 33h.01M38 33h.01" />
      </svg>
    );
  }

  return (
    <WrenchIcon className="h-10 w-10" strokeWidth={2.5} aria-hidden="true" />
  );
}

export function ManufacturingCapabilities() {
  return (
    <section className="bg-white px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="manufacturing-capabilities-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 border-b border-[#dfe4e8] pb-10 lg:grid-cols-[1fr_1fr] lg:gap-24 lg:pb-11">
          <div>
            <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.16em] text-[#0f6cad]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>What we manufacture</span>
            </div>
            <h2 id="manufacturing-capabilities-title" className="mt-6 max-w-[620px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              From material to finished
              <br />
              component.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Both plants operate a complete fluoropolymer platform – raw material processing, semi-finished stock shapes and precision finished components.
          </p>
        </div>

        <div className="grid gap-5 pt-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 lg:pt-10">
          {capabilities.map((capability) => (
            <article key={capability.title} className="flex min-h-[500px] flex-col border border-[#d8e0e7] bg-white p-6 sm:p-7 lg:p-8">
              <div className="text-[#0d6bc5]"><CapabilityIcon type={capability.icon} /></div>
              <p className="mt-7 font-mono text-[10px] font-medium uppercase tracking-[.13em] text-[#0f6cad] sm:text-[11px]">{capability.eyebrow}</p>
              <h3 className="mt-5 max-w-[300px] text-[23px] font-black uppercase leading-[.98] tracking-[-.055em] sm:text-[25px]">{capability.title}</h3>
              <ul className="mt-8 space-y-4 text-[15px] leading-[1.25] text-[#3f4b57] sm:text-[16px]">
                {capability.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-0.5 shrink-0 text-[17px] leading-none text-[#187ac4]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a href="#quote" className="mt-auto pt-9 text-[14px] font-medium text-[#0873bc] transition hover:text-[#07569c]">
                Discuss your requirement <span className="ml-2 text-lg">→</span>
              </a>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 border-y border-[#d8e0e7] py-7 sm:flex-row sm:items-center sm:gap-6 sm:py-8 lg:mt-11">
          <GlobeAsiaAustraliaIcon className="h-12 w-12 shrink-0 text-[#0d6bc5]" strokeWidth={2.2} aria-hidden="true" />
          <div>
            <h3 className="text-[19px] font-black uppercase leading-none tracking-[-.045em] sm:text-[21px]">Diversified multi-country supply</h3>
            <p className="mt-3 max-w-[1080px] text-[14px] leading-[1.35] text-[#64717c] sm:text-[16px]">
              Manufacturing in India and Vietnam, plus a China distribution hub &mdash; export-ready documentation, consistent quality and long-term supply programmes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
