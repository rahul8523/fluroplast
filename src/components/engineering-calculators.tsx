'use client';

import { useMemo, useState } from "react";

const materials = {
  "Virgin PTFE": 2.17,
  "Filled PTFE": 2.2,
  PFA: 2.15,
  FEP: 2.15,
  PVDF: 1.78,
  PEEK: 1.31,
} as const;

type Material = keyof typeof materials;

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <label className="block">
      <span className="font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#718090]">{label}</span>
      <input
        type="number"
        min="0"
        step="any"
        value={value}
        onChange={(event) => onChange(Math.max(0, Number(event.target.value)))}
        className="mt-2 h-11 w-full border border-[#d8e0e7] bg-white px-3 text-[15px] text-[#303b46] outline-none transition focus:border-[#0879c1] focus:ring-2 focus:ring-[#0879c1]/15"
      />
    </label>
  );
}

function MaterialField({ value, onChange }: { value: Material; onChange: (value: Material) => void }) {
  return (
    <label className="block sm:col-span-2">
      <span className="font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#718090]">Material</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as Material)}
        className="mt-2 h-11 w-full border border-[#d8e0e7] bg-white px-3 text-[15px] text-[#303b46] outline-none transition focus:border-[#0879c1] focus:ring-2 focus:ring-[#0879c1]/15"
      >
        {Object.keys(materials).map((material) => (
          <option key={material} value={material}>{material} — {materials[material as Material].toFixed(2)}</option>
        ))}
      </select>
    </label>
  );
}

function CalculatorCard({ children, title, result }: { children: React.ReactNode; title: string; result: string }) {
  return (
    <article className="flex flex-col overflow-hidden border border-[#d8e0e7] bg-white">
      <h3 className="border-b border-[#d8e0e7] px-6 py-5 text-[16px] font-black uppercase leading-none tracking-normal text-[#1d2935] sm:text-[17px]">{title}</h3>
      <div className="grid flex-1 gap-x-4 gap-y-4 px-6 py-6 sm:grid-cols-2">{children}</div>
      <p className="bg-[#073c73] px-6 py-4 font-mono text-[13px] font-medium leading-[1.35] text-white sm:text-[14px]">{result}</p>
    </article>
  );
}

export function EngineeringCalculators() {
  const [sheet, setSheet] = useState({ length: 1000, width: 1000, thickness: 10, quantity: 10, material: "Virgin PTFE" as Material });
  const [rod, setRod] = useState({ diameter: 50, length: 1000, quantity: 5, partDiameter: 40, material: "Virgin PTFE" as Material });
  const [tube, setTube] = useState({ outerDiameter: 30, innerDiameter: 20, length: 1000, quantity: 10, material: "Virgin PTFE" as Material });

  const sheetResult = useMemo(() => {
    const density = materials[sheet.material];
    const perSheet = (sheet.length * sheet.width * sheet.thickness * density) / 1_000_000;
    return `${perSheet.toFixed(1)} kg/sheet · ${(perSheet * sheet.quantity).toFixed(1)} kg total`;
  }, [sheet]);

  const rodResult = useMemo(() => {
    const density = materials[rod.material];
    const perRod = (Math.PI * (rod.diameter / 2) ** 2 * rod.length * density) / 1_000_000;
    const yieldPercent = rod.diameter > 0 ? Math.min(100, (rod.partDiameter / rod.diameter) ** 2 * 100) : 0;
    return `${perRod.toFixed(1)} kg/rod · ${(perRod * rod.quantity).toFixed(1)} kg · Yield ~${yieldPercent.toFixed(0)}%`;
  }, [rod]);

  const tubeResult = useMemo(() => {
    const density = materials[tube.material];
    const annularArea = Math.PI / 4 * (tube.outerDiameter ** 2 - tube.innerDiameter ** 2);
    const perTube = Math.max(0, annularArea * tube.length * density / 1_000_000);
    return `${perTube.toFixed(1)} kg/tube · ${(perTube * tube.quantity).toFixed(1)} kg total`;
  }, [tube]);

  return (
    <section id="calculators" className="bg-white px-5 py-16 text-[#111820] sm:px-10 sm:py-20 lg:px-0" aria-labelledby="calculators-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Engineering calculators</span>
            </div>
            <h2 id="calculators-title" className="mt-6 max-w-[760px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">Calculate. Specify. Order.</h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Practical tools to determine dimensions, weights and tolerances before placing an order — based on accurate material constants for every grade we supply.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-11 lg:grid-cols-3 lg:gap-6">
          <CalculatorCard title="Sheet weight" result={sheetResult}>
            <NumberField label="Length (mm)" value={sheet.length} onChange={(value) => setSheet((current) => ({ ...current, length: value }))} />
            <NumberField label="Width (mm)" value={sheet.width} onChange={(value) => setSheet((current) => ({ ...current, width: value }))} />
            <NumberField label="Thickness (mm)" value={sheet.thickness} onChange={(value) => setSheet((current) => ({ ...current, thickness: value }))} />
            <NumberField label="Qty (sheets)" value={sheet.quantity} onChange={(value) => setSheet((current) => ({ ...current, quantity: value }))} />
            <MaterialField value={sheet.material} onChange={(value) => setSheet((current) => ({ ...current, material: value }))} />
          </CalculatorCard>

          <CalculatorCard title="Rod weight" result={rodResult}>
            <NumberField label="Diameter (mm)" value={rod.diameter} onChange={(value) => setRod((current) => ({ ...current, diameter: value }))} />
            <NumberField label="Length (mm)" value={rod.length} onChange={(value) => setRod((current) => ({ ...current, length: value }))} />
            <NumberField label="Qty (rods)" value={rod.quantity} onChange={(value) => setRod((current) => ({ ...current, quantity: value }))} />
            <NumberField label="Part dia (mm)" value={rod.partDiameter} onChange={(value) => setRod((current) => ({ ...current, partDiameter: value }))} />
            <MaterialField value={rod.material} onChange={(value) => setRod((current) => ({ ...current, material: value }))} />
          </CalculatorCard>

          <CalculatorCard title="Tube weight" result={tubeResult}>
            <NumberField label="OD (mm)" value={tube.outerDiameter} onChange={(value) => setTube((current) => ({ ...current, outerDiameter: value }))} />
            <NumberField label="ID (mm)" value={tube.innerDiameter} onChange={(value) => setTube((current) => ({ ...current, innerDiameter: value }))} />
            <NumberField label="Length (mm)" value={tube.length} onChange={(value) => setTube((current) => ({ ...current, length: value }))} />
            <NumberField label="Qty (tubes)" value={tube.quantity} onChange={(value) => setTube((current) => ({ ...current, quantity: value }))} />
            <MaterialField value={tube.material} onChange={(value) => setTube((current) => ({ ...current, material: value }))} />
          </CalculatorCard>
        </div>
      </div>
    </section>
  );
}
