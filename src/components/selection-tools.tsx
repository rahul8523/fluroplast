const selectionTools = [
  {
    number: "01",
    badge: "AI powered",
    title: "AI material selector",
    category: "Describe your application",
    description: "Type e.g. ‘gasket for HF acid at 80°C’ and get the right material, grade, form and size range.",
    features: ["PTFE, PEEK, PVDF, PFA, FEP, ESD", "Explains reasoning", "Links to datasheet + quote"],
  },
  {
    number: "02",
    badge: "AI powered",
    title: "Technical assistant",
    category: "Ask anything about our range",
    description: "Conversational help on grades, machining, chemical compatibility and application suitability.",
    features: ["24/7 instant answers", "All 10 material families", "Escalates to an engineer"],
  },
  {
    number: "03",
    badge: "Interactive",
    title: "Selector by application",
    category: "5-step questionnaire",
    description: "Temperature, chemistry, load, certification and form — get your best-fit material.",
    features: ["All 10 material families", "Guided selection", "Downloadable PDF"],
  },
  {
    number: "04",
    badge: "Interactive",
    title: "Form selector",
    category: "Sheet vs Rod vs Tube vs Film",
    description: "Find the most material-efficient starting form for your finished part.",
    features: ["Part geometry input", "Waste comparison", "Cost indicator"],
  },
  {
    number: "05",
    badge: "Interactive",
    title: "Industry application finder",
    category: "180+ parts, 16 industries",
    description: "Filter by industry, material or application to find the typical part and grade.",
    features: ["16 industries", "All materials indexed", "Grade tags on every part"],
  },
  {
    number: "06",
    badge: "Interactive",
    title: "Temperature checker",
    category: "Rated range per material",
    description: "Enter min/max service temperatures and see which materials stay within their rated window.",
    features: ["All 10 materials", "Pass / fail per material", "Limitations flagged"],
  },
] as const;

export function SelectionTools() {
  return (
    <section id="selection-tools" className="bg-[#f1f5fb] px-5 py-16 text-[#111820] sm:px-10 sm:py-20 lg:px-0" aria-labelledby="selection-tools-title">
      <div className="mx-auto max-w-[1235px]">
        <div className="grid items-end gap-7 lg:grid-cols-[1fr_1fr] lg:gap-24">
          <div>
            <div className="flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[.14em] text-[#0f6cad] sm:text-[11px]">
              <span className="h-[3px] w-7 bg-[#0f6cad]" />
              <span>Selection tools</span>
            </div>
            <h2 id="selection-tools-title" className="mt-6 max-w-[760px] text-[33px] font-black uppercase leading-[.9] tracking-normal lg:text-[2.2rem]">Find the right material fast.</h2>
          </div>
          <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
            Tell us what your application needs — we&apos;ll recommend the right family, grade and form from our full range of fluoropolymers and engineering plastics.
          </p>
        </div>

        <div className="mt-10 grid gap-px bg-[#d8e0e7] sm:grid-cols-2 lg:mt-11 lg:grid-cols-3">
          {selectionTools.map((tool) => (
            <article key={tool.number} className="flex min-h-[325px] flex-col bg-white p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="font-mono text-[12px] font-medium text-[#187ac4]">{tool.number}</span>
                <span className="bg-[#e5f5f8] px-2.5 py-1 font-mono text-[9px] font-medium uppercase tracking-[.12em] text-[#4a6f85]">{tool.badge}</span>
              </div>
              <h3 className="mt-6 text-[18px] font-black uppercase leading-[1.05] tracking-normal sm:text-[19px]">{tool.title}</h3>
              <p className="mt-2 text-[13px] font-medium text-[#0868ba] sm:text-[14px]">{tool.category}</p>
              <p className="mt-5 text-[15px] leading-[1.45] text-[#718090]">{tool.description}</p>
              <ul className="mt-5 space-y-2 text-[13px] text-[#4b5966]">
                {tool.features.map((feature) => (
                  <li key={feature} className="flex gap-2"><span className="text-[#187ac4]">—</span><span>{feature}</span></li>
                ))}
              </ul>
              <a href="#selection-tools" className="mt-auto pt-6 text-[13px] font-semibold uppercase tracking-[.08em] text-[#0868ba] transition hover:text-[#07569c]">Launch <span className="ml-1">→</span></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
