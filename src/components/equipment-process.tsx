const equipmentGroups = [
  {
    number: "01",
    label: "Primary shaping",
    title: "Moulding & forming",
    rows: [
      ["Hydraulic moulding presses", "20–30 MPa"],
      ["RAM extrusion lines", "Rod to Ø300mm"],
      ["Isostatic press", "Large sheet"],
      ["Paste extrusion (PFA/FEP)", "Tube"],
      ["Billet moulding (filled grades)", "Compression"],
    ],
  },
  {
    number: "02",
    label: "Fusion & conditioning",
    title: "Sintering & thermal",
    rows: [
      ["Programmable sintering ovens", "To 400°C"],
      ["PTFE sinter profile", "370–380°C"],
      ["Controlled cooling chambers", "Stress-relief"],
      ["PEEK processing capability", "To 400°C"],
      ["Annealing for machined parts", "Stability"],
    ],
  },
  {
    number: "03",
    label: "Cut-to-size",
    title: "Machining & finishing",
    rows: [
      ["CNC turning centres", "Rod machining"],
      ["CNC milling", "Custom parts"],
      ["Skiving lines", "Thin film"],
      ["Precision saw & cutting", "Sheet blanks"],
      ["Water-jet cutting", "Profiles"],
    ],
  },
  {
    number: "04",
    label: "Inspection",
    title: "Dimensional metrology",
    rows: [
      ["Digital micrometers & calipers", "±0.01mm"],
      ["Height & bore gauges", "Precision"],
      ["Surface flatness checks", "Sheet"],
      ["Thickness mapping", "Multi-point"],
    ],
  },
  {
    number: "05",
    label: "Property verification",
    title: "Mechanical testing",
    rows: [
      ["Tensile testing machine", "ASTM D4894"],
      ["Hardness tester (Shore D)", "Durometer"],
      ["Density measurement", "ASTM D792"],
      ["Compressive strength rig", "Filled grades"],
    ],
  },
  {
    number: "06",
    label: "Functional testing",
    title: "Electrical & specialist",
    rows: [
      ["Dielectric strength tester", "kV/mm"],
      ["Surface resistivity meter", "ESD grades"],
      ["Chemical immersion testing", "Resistance"],
      ["Melt flow / thermal checks", "Grade ID"],
    ],
  },
] as const;

export function EquipmentProcess() {
  return (
    <section className="bg-[#f1f5fb] px-5 py-14 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]" aria-labelledby="equipment-process-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Plant &amp; machinery</span>
            </div>
            <h2 id="equipment-process-title" className="mt-6 max-w-[620px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              Equipment &amp; process
              <br />
              capability.
            </h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Production and inspection equipment to manufacture every material family to specification, in-house, at both plants.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3 lg:gap-6">
          {equipmentGroups.map((group) => (
            <article key={group.number} className="flex min-h-[320px] flex-col border border-[#d8e0e7] bg-white p-6 sm:p-7">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[.12em] text-[#0f6cad] sm:text-[11px]">{group.number} / {group.label}</p>
              <h3 className="mt-6 text-[18px] font-black uppercase leading-none tracking-[-.045em] sm:text-[19px]">{group.title}</h3>
              <dl className="mt-7 text-[12px] leading-[1.25] text-[#74818d] sm:text-[13px]">
                {group.rows.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[1fr_auto] gap-4 border-b border-[#dfe4e8] py-3 last:border-b-0">
                    <dt>{label}</dt>
                    <dd className="text-right font-medium text-[#303b46]">{value}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
