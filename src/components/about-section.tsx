import Image from "next/image";

const cards = [
  {
    number: "01",
    title: "TWO DEDICATED PLANTS",
    image: "/images/about/dedicated-plants.png",
    description: "Parallel capacity in India and Vietnam keeps lead times short and supply resilient.",
  },
  {
    number: "02",
    title: "EVERYTHING IN-HOUSE",
    image: "/images/about/in-houses.png",
    description: "Compounding, moulding, sintering, machining and inspection under one roof — no outsourced steps.",
  },
  {
    number: "03",
    title: "GLOBAL SERVICE",
    image: "/images/about/global-service.png",
    description: "Engineers supporting installations across 24 countries, from spec review to on-site commissioning.",
  },
] as const;

export function AboutSection() {
  return (
    <section id="about" className="bg-white px-5 py-8 text-[#111820] sm:px-10 sm:py-10 lg:px-0 lg:py-[40px]">
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#4aafc2]">
          <span>02</span>
          <span className="h-px w-10 bg-[#4aafc2]" />
          <span className="text-[#70747a]">About us</span>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[1.35fr_.9fr] lg:items-start lg:gap-20">
          <h2 className="max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(3rem,5.25vw,4.55rem)]">
            We make polymers
            <br />
            behave predictably
          </h2>
          <p className="max-w-[460px] pt-1 text-[14px] leading-[1.28] tracking-[-.035em] text-[#343a40] sm:text-[15px] lg:pt-12">
            Fluoroplast Solutions Pvt. Ltd. has spent nearly three decades converting fluoropolymers into components that hold their properties where steel, rubber and plastics fail.
          </p>
        </div>

        <div className="mt-12 grid gap-10 sm:mt-14 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {cards.map((card) => (
            <article key={card.number} className="min-w-0">
              <div className="relative aspect-[1.32] overflow-hidden bg-[#e9edf0]">
                <Image
                  src={card.image}
                  alt={card.title.toLowerCase()}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 394px"
                  className="object-cover"
                />
              </div>
              <div className="pt-6">
                <p className="font-mono text-[13px] font-medium tracking-[.16em] text-[#48aec1]">{card.number}</p>
                <h3 className="mt-2 text-[16px] font-black uppercase leading-none tracking-[-.04em]">{card.title}</h3>
                <p className="mt-5 max-w-[380px] text-[13px] leading-[1.45] tracking-[-.025em] text-[#4c5258]">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
