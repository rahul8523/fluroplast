import Image from "next/image";

const facilities = [
  {
    label: "Plant 01",
    name: "Kharkoda, India",
    detail: "Primary manufacturing & machining",
    image: "/images/manufacturing-facility/plant-01.png",
    stats: [
      ["Built-up area", "68,000 sq ft"],
      ["Isostatic presses", "06"],
      ["CNC centres", "22"],
      ["Certification", "ISO 9001:2015"],
    ],
    tone: "bg-[#0864ad]/90",
  },
  {
    label: "Plant 02",
    name: "Hanoi, Vietnam",
    detail: "Export moulding & cleanroom assembly",
    image: "/images/manufacturing-facility/plant-02.png",
    stats: [
      ["Built-up area", "41,000 sq ft"],
      ["Sintering ovens", "09"],
      ["Cleanroom", "Class 1000"],
      ["Certification", "ISO 14001"],
    ],
    tone: "bg-[#35acc2]/90",
  },
] as const;

export function FacilitySection() {
  return (
    <section id="manufacturing" className="bg-white px-5 pb-16 pt-12 text-[#111820] sm:px-10 sm:pb-20 sm:pt-16 lg:px-0 lg:pb-[50px] lg:pt-12">
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#4aafc2]">
          <span>04</span>
          <span className="h-px w-10 bg-[#4aafc2]" />
          <span className="text-[#70747a]">Manufacturing facility</span>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[1.35fr_.9fr] lg:items-start lg:gap-20">
          <h2 className="max-w-[650px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(3rem,5.25vw,4.55rem)]">
            Two plants,
            <br />
            one standard
          </h2>
          <p className="max-w-[430px] pt-1 text-[14px] leading-[1.28] tracking-[-.035em] text-[#343a40] sm:text-[15px] lg:pt-12">
            Duplicated process capability across India and Vietnam means the same specification, the same inspection protocol, whichever plant builds your part.
          </p>
        </div>

        <div className="mt-12 grid border border-[#d9dde0] sm:mt-14 lg:mt-12 lg:grid-cols-2">
          {facilities.map((facility) => (
            <article key={facility.name} className="min-w-0 border-b border-[#d9dde0] last:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0">
              <div className="relative aspect-[1.78] w-full overflow-hidden">
                <Image
                  src={facility.image}
                  alt={`${facility.name} manufacturing facility`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 620px"
                  className="object-cover"
                />
                <div className={`absolute inset-x-0 bottom-0 grid min-h-[76px] grid-cols-1 items-end gap-1 px-6 py-3 text-white sm:grid-cols-[1fr_auto] sm:items-center sm:gap-4 sm:px-8 sm:py-0 ${facility.tone}`}>
                  <div>
                    <p className="font-mono text-[11px] tracking-[.13em]">{facility.label}</p>
                    <h3 className="mt-1 text-[19px] font-medium uppercase tracking-[-.04em] sm:text-[21px]">{facility.name}</h3>
                  </div>
                  <p className="text-[11px] leading-tight sm:max-w-[180px] sm:text-right">{facility.detail}</p>
                </div>
              </div>

              <dl className="grid grid-cols-2 px-4 py-2 sm:px-7 sm:py-3">
                {facility.stats.map(([label, value]) => (
                  <div key={label} className="border-b border-[#e1e4e6] px-3 py-4 first:pl-3 sm:px-5 sm:py-4 [&:nth-child(odd)]:border-r">
                    <dt className="text-[10px] uppercase tracking-[.12em] text-[#5d656b] sm:text-[11px]">{label}</dt>
                    <dd className="mt-1 font-mono text-[17px] leading-none text-[#30363a] sm:text-[20px]">{value}</dd>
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
