import Image from "next/image";

const products = [
  {
    title: "PTFE SOLUTIONS",
    image: "/images/product-range/PTFE-SOLUTIONS.png",
    description:
      "Sheets, rods, tubes, bellows, gaskets and custom machined parts in virgin and filled PTFE grades.",
    bullets: [
      "Virgin / glass / carbon filled",
      "±10 tolerance",
      "-200°C to 260°C",
      "Excellent chemical resistance",
      "Custom sizes & machined components",
    ],
    position: "left center",
  },
  {
    title: "HIGH-PERFORMANCE POLYMERS",
    image: "/images/product-range/HIGH-PERFORMANCE-POLYMERS.png",
    description:
      "PEEK, PFA, PVDF, PEI, PPS, PSU and other engineering polymers for demanding environments.",
    bullets: [
      "Wide range of engineering plastics",
      "High mechanical strength",
      "High thermal and chemical stability",
      "Custom sheets, rods, tubes & parts",
      "Precision machining support",
    ],
    position: "center center",
  },
  {
    title: "ESD AND ANTI-STATIC",
    image: "/images/product-range/ESD-AND-ANTI-STATIC.png",
    description:
      "Static-dissipative and conductive materials for electronics, semiconductor and cleanroom applications.",
    bullets: [
      "ESD / conductive / dissipative grades",
      "Surface resistance 10⁶ – 10⁹ Ω",
      "Sheets, rods, tubes & custom parts",
      "Available in PTFE, PEEK, PEI and more",
      "Ideal for precision and clean environments",
    ],
    position: "right center",
  },
  {
    title: "ENGINEERING PLASTICS",
    image: "/images/product-range/ENGINEERING-PLASTICS.png",
    description:
      "Machined and extruded components in UHMW-PE, Nylon, Acetal (POM), PVC, PP and more.",
    bullets: [
      "UHMW-PE, Nylon, POM, PVC, PP etc.",
      "High wear and impact resistance",
      "Food grade and industrial grades",
      "Sheets, rods, tubes & custom parts",
      "Cut-to-size and machining services",
    ],
    position: "center bottom",
  },
];

export function ProductRange() {
  return (
    <section
      id="products"
      className="bg-white px-5 pb-16 pt-5 text-[#111820] sm:px-10 sm:pb-20 sm:pt-8 lg:px-0"
    >
      <div className="mx-auto max-w-[1212px]">
        <div className="grid items-end gap-8 pb-8 lg:px-5 lg:grid-cols-[450px_360px_1fr] lg:gap-24">
          <div>
            <p className="flex items-center gap-2 font-medium text-[12px] font-medium uppercase tracking-[.18em] text-[#0879bd]">
              01 <span className="h-[2px] w-8 bg-[#0879bd]" /> Product range
            </p>
            <h2 className="mt-6 max-w-[440px] text-[33px] font-black leading-[.86] tracking-[-.07em] sm:text-[clamp(3.1rem,4.5vw,3.7rem)]">
              {" "}
              MATERIAL
              <br />
              DISCIPLINES
            </h2>
          </div>
          <p className="max-w-[360px] text-[16px] leading-[1.35] text-[#333b43]">
            Every part is engineered around the chemistry it will meet — not
            adapted from a catalogue.
          </p>
          <a
            href="#product-index"
            className="justify-self-start border-b-2 border-[#0879bd] pb-1 text-[12px] font-medium uppercase tracking-[.08em] text-[#17212a] lg:justify-self-end"
          >
            Full product index
          </a>
        </div>

        <div className="grid gap-y-5 border-l border-t border-[#d8dde0] sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
          {products.map((product) => (
            <article
              key={product.title}
              className="border-b border-r border-[#d8dde0] bg-white"
            >
              <div className="relative h-[220px] overflow-hidden bg-[#1d252b] sm:h-[245px] lg:h-[265px]">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                  style={{ objectPosition: product.position }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-[16px] font-black leading-[1.05] tracking-[-.035em]">
                  {product.title}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.35] text-[#59616a]">
                  {product.description}
                </p>
                <div className="my-3 h-px bg-[#d8dde0]" />
                <ul className="space-y-1.5 text-[12px] font-light leading-[1.25] text-[#59616a]">
                  {product.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-2">
                      <span className="text-[#0879bd]">•</span>
                      <span className="font-light">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
