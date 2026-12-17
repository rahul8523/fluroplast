'use client';

import { BoltIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

const tabs = ["Engineering plastics", "Laminates & composites", "Transparent sheets"] as const;

const esdProducts = [
  {
    name: "ESD PTFE",
    resistance: "10⁶–10⁹ Ω",
    specs: [
      ["Forms", "Sheet & Rod"],
      ["Thickness", "Sheet 6–120mm"],
      ["Rod dia.", "6–150mm · 1M"],
      ["Sizes", "600×600 · 1000×1000"],
      ["Colour", "Black"],
      ["Max temp", "240–260°C"],
    ],
    description: "Seals, gaskets, bearings, valve components, chemical linings, insulation parts.",
  },
  {
    name: "ESD PEEK",
    resistance: "10⁶–10⁹ Ω",
    specs: [
      ["Forms", "Sheet & Rod"],
      ["Thickness", "Sheet 5–20mm"],
      ["Rod dia.", "5–20mm · 1M"],
      ["Sizes", "610×1220 · 1250×1000"],
      ["Colour", "Black"],
      ["Max temp", "250–260°C"],
    ],
    description: "Nano carbon-fibre reinforced. Burn-in & test sockets, wafer handling, HDD, test fixtures.",
  },
  {
    name: "ESD PEI",
    resistance: "10⁶–10⁹ Ω",
    specs: [
      ["Forms", "Sheet & Rod"],
      ["Thickness", "Sheet 5–20mm"],
      ["Rod dia.", "10–80mm · 1M"],
      ["Sizes", "610×1220 · 1250×1000"],
      ["Colour", "Black"],
      ["Rating", "High-temp · FR"],
    ],
    description: "PEI/Ultem base. Cleanroom & semiconductor, electronics, electrical industry.",
  },
  {
    name: "ESD POM",
    resistance: "10⁶–10⁹ Ω",
    specs: [
      ["Forms", "Sheet & Rod"],
      ["Thickness", "Sheet 5–150mm"],
      ["Rod dia.", "6–80mm · 1M"],
      ["Sizes", "610×1220 · 1250×2440"],
      ["Colour", "Black · Beige · White"],
      ["Traits", "Low-friction · rigid"],
    ],
    description: "Acetal copolymer. Jigs, fixtures, wafer processing, bushings, rollers, guides.",
  },
  {
    name: "ESD PA6 Nylon",
    resistance: "10⁶–10⁹ Ω",
    specs: [
      ["Forms", "Sheet & Rod"],
      ["Thickness", "Sheet 6–50mm"],
      ["Rod dia.", "6–50mm · 1M"],
      ["Sizes", "600×1000 · 620×1250"],
      ["Colour", "Black"],
      ["Traits", "Tough · high stiffness"],
    ],
    description: "Extruded PA6. Semiconductor fixtures, wafer jigs, trays, pads, bushings, rollers.",
  },
  {
    name: "ESD ABS",
    resistance: "10⁶–10⁹ Ω",
    specs: [
      ["Forms", "Sheet & Rod"],
      ["Thickness", "Sheet 3–100mm"],
      ["Rod dia.", "6–300mm · 1M"],
      ["Sizes", "620×1250"],
      ["Colour", "Black · Beige"],
      ["Temp", "−40 to 90°C"],
    ],
    description: "Precision lathe machining. Semiconductor, LCD, electronics, fixture equipment.",
  },
] as const;

export function EsdCatalog() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>(tabs[0]);

  return (
    <section className="bg-[#f1f5fb] px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="esd-catalog-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>ESD / antistatic product line</span>
            </div>
            <h2 id="esd-catalog-title" className="mt-6 max-w-[620px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              The complete ESD
              <br />
              catalogue.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            13 grades across engineering plastics, laminates and transparent sheets, manufactured primarily at our Vietnam plant. Non-standard dimensions available to order.
          </p>
        </div>

        <div className="mt-8 flex items-start gap-4 border-l-[3px] border-[#187ac4] py-1 pl-4 text-[14px] leading-[1.4] text-[#34404b] sm:items-center sm:gap-5 sm:text-[15px]">
          <BoltIcon className="h-6 w-6 shrink-0 text-[#0d6bc5]" strokeWidth={2.2} aria-hidden="true" />
          <p>
            Uniform, permanent surface and volume resistivity of <strong>10⁶–10⁹ Ω</strong>, maintained after machining or surface grinding.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2" role="tablist" aria-label="ESD product categories">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className={`border px-4 py-3 text-[11px] font-medium shadow-sm transition-colors sm:px-5 ${isActive ? "border-[#086bbd] bg-[#086bbd] text-white" : "border-[#d8e0e7] bg-white text-[#34404b] hover:border-[#086bbd] hover:text-[#086bbd]"}`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {esdProducts.map((product) => (
            <article key={product.name} className="flex min-h-[318px] flex-col border border-[#d8e0e7] bg-white p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4 border-b border-[#d8e0e7] pb-4">
                <h3 className="text-[18px] font-black uppercase leading-none tracking-[-.045em] sm:text-[19px]">{product.name}</h3>
                <span className="whitespace-nowrap font-mono text-[9px] font-medium text-[#187ac4]">{product.resistance}</span>
              </div>
              <dl className="text-[11px] text-[#697683]">
                {product.specs.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[1fr_auto] gap-3 border-b border-[#dfe4e8] py-3">
                    <dt>{label}</dt>
                    <dd className="text-right font-medium text-[#303b46]">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-auto pt-4 text-[11px] leading-[1.35] text-[#74818d]">{product.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
