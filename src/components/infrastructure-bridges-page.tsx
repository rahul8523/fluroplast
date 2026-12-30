import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const applications = [
  {
    number: "01",
    title: "Bridge bearings",
    text: "Low-friction PTFE sliding surfaces engineered for reliable movement under heavy loads.",
  },
  {
    number: "02",
    title: "Expansion joints",
    text: "Chemically resistant seals and liners that help protect critical movement systems.",
  },
  {
    number: "03",
    title: "Water & wastewater",
    text: "Long-life components for pumps, valves and chemical dosing environments.",
  },
  {
    number: "04",
    title: "Structural protection",
    text: "Custom-machined parts for demanding infrastructure maintenance and repair.",
  },
];

const materials = [
  { name: "PTFE", description: "Universal chemical resistance up to 260°C" },
  {
    name: "Glass-filled PTFE",
    description: "Modified PTFE with improved creep resistance",
  },
  {
    name: "Bronze-filled PTFE",
    description: "Excellent mechanical strength & chemical resistance",
  },
  {
    name: "Carbon-filled PTFE",
    description: "Outstanding barrier properties & impact resistance",
  },
  { name: "ETFE", description: "Universal chemical resistance up to 260°C" },
  { name: "PVDF", description: "Universal chemical resistance up to 260°C" },
];

const productSolutions = [
  {
    title: "Bridge Bearing Sliding Plate Solutions",
    description: "PTFE slide plates are critical components in bridge bearing assemblies where controlled movement due to thermal expansion must occur safely and reliably.",
    image: "/images/industry-bridges-bearing.png",
    products: ["glass-filled PTFE sheets", "bronze-filled PTFE sheets", "PTFE slide plates", "PTFE bearing pads"],
    materials: ["Glass-filled PTFE", "Bronze-filled PTFE", "Virgin PTFE"],
    applications: ["Bridge expansion bearings", "Pot bearings", "Spherical bearings", "Elastomeric bearing sliding layers", "Structural movement interfaces"],
    note: "This is one of the most important global engineering applications of filled PTFE sheets.",
    imageFirst: true,
  },
  {
    title: "Expansion Joint Sliding Interface Solutions",
    description: "Bridge expansion joints require low-friction sliding surfaces that remain stable under continuous mechanical movement and environmental exposure.",
    image: "/images/industry-bridges-expansion-joint.png",
    products: ["PTFE sheets", "glass-filled PTFE slide strips", "PTFE wear strips"],
    materials: ["PTFE", "Glass-filled PTFE"],
    applications: ["Roadway expansion joints", "Railway expansion joints", "Elevated structure joints", "Thermal movement compensation assemblies"],
    note: "This is a strong positioning area for our PTFE sheet manufacturing capability.",
    imageFirst: false,
  },
  {
    title: "Structural Load Transfer & Vibration Isolation Solutions",
    description: "Fluoropolymer sliding layers help absorb movement while reducing friction between structural interfaces.",
    image: "/images/industry-bridges-load-transfer.png",
    products: ["PTFE bearing pads", "filled PTFE slide plates", "PTFE spacer blocks"],
    materials: ["Glass-filled PTFE", "Bronze-filled PTFE"],
    applications: ["Bridge pier supports", "Deck sliding interfaces", "Structural isolation assemblies", "Elevated transport structures"],
    note: "FEP tubing is particularly valuable where transparency and flexibility are beneficial.",
    imageFirst: true,
  },
  {
    title: "Corrosion-Resistant Outdoor Structural Protection Solutions",
    description: "Fluoropolymer sheets protect exposed infrastructure components from corrosion and environmental degradation.",
    image: "/images/industry-bridges-corrosion-protection.png",
    products: ["PVDF sheets", "ETFE protective liners", "PTFE protective sheets"],
    materials: ["PVDF", "ETFE", "PTFE"],
    applications: ["Exposed structural components", "Cable support protection systems", "Weather-exposed infrastructure housings", "Corrosion-prone bridge equipment interfaces"],
    note: "ETFE and PVDF perform especially well in UV-exposed structural environments.",
    imageFirst: false,
  },
  {
    title: "Long-Life Maintenance-Free Sliding Surface Solutions",
    description: "Filled PTFE materials eliminate lubrication requirements and provide long-term sliding stability in inaccessible infrastructure locations.",
    image: "/images/industry-bridges-maintenance-free.png",
    products: ["glass-filled PTFE sheets", "bronze-filled PTFE sheets", "carbon-filled PTFE sheets"],
    materials: ["Glass-filled PTFE", "Bronze-filled PTFE", "Carbon-filled PTFE"],
    applications: ["Bridge sliding bearings", "Metro rail elevated structures", "Flyover support systems", "Heavy structural expansion supports"],
    note: "These materials enable maintenance-free movement performance for decades.",
    imageFirst: true,
  },
];

const preferencePoints = [
  "Extremely low coefficient of friction",
  "Excellent compressive strength (filled grades)",
  "High load-bearing capability",
  "Corrosion resistance in outdoor environments",
  "Zero lubrication requirement",
  "Dimensional stability under temperature variation",
  "Long service life in inaccessible structural locations",
];

const recommendedRanges = [
  { title: "Structural Sliding Range", items: ["glass-filled PTFE sheets", "bronze-filled PTFE sheets", "PTFE slide plates", "PTFE bearing pads"] },
  { title: "Protection Range", items: ["PVDF sheets", "ETFE liners", "PTFE sheets"] },
  { title: "Machining Stock Range", items: ["PTFE blocks", "PTFE rods"] },
];

const challenges = [
  "structural thermal expansion movement",
  "high compressive load sliding interfaces",
  "long-term outdoor exposure (UV, rain, temperature cycling)",
  "corrosion of conventional metallic sliding components",
  "vibration and traffic load transfer",
  "maintenance access limitations",
  "long service life requirements (20–50 years)",
];

const challengeIcons = [
  "thermal-expansion",
  "compressive-load",
  "outdoor-exposure",
  "corrosion",
  "vibration",
  "maintenance",
  "service-life",
];

function MaterialCard({
  name,
  description,
}: {
  name: string;
  description: string;
}) {
  return (
    <article className="min-h-[128px] rounded-[7px] border border-[#d7d7d7] bg-white px-10 py-7 shadow-[0_1px_2px_rgba(0,0,0,.03)] sm:px-10">
      <h3 className="text-[22px] font-bold leading-tight tracking-[-.025em]">
        {name}
      </h3>
      <p className="mt-1 max-w-[230px] text-[15px] leading-[1.3] text-[#777]">
        {description}
      </p>
    </article>
  );
}

function ProductInfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-[7px] border border-[#d9d9d9] bg-white p-4 sm:min-h-[174px]"><h4 className="text-[17px] font-bold leading-tight">{title}</h4><div className="mt-3 text-[12px] leading-[1.45] text-[#656565]">{children}</div></div>;
}

function ProductSolution({ solution }: { solution: (typeof productSolutions)[number] }) {
  const image = <img src={solution.image} alt="" className="h-full min-h-[280px] w-full rounded-[13px] object-cover sm:min-h-[320px]" />;
  const content = (
    <div className="flex flex-col justify-center">
      <h3 className="text-[25px] font-bold leading-[1.12] tracking-[-.035em] sm:text-[27px]">{solution.title}</h3>
      <p className="mt-3 text-[14px] leading-[1.45] text-[#575757] sm:text-[15px]">{solution.description}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <ProductInfoCard title="Products"><ul className="space-y-1">{solution.products.map((item) => <li key={item} className="relative pl-3 before:absolute before:left-0 before:top-0 before:text-[#2586ef] before:content-['•']">{item}</li>)}</ul></ProductInfoCard>
        <ProductInfoCard title="Materials"><div className="space-y-2">{solution.materials.map((item) => <span key={item} className="block w-fit rounded-full border border-[#5ca8ff] bg-[#cfe5ff] px-3 py-1 text-[12px] leading-none text-[#193b62]">{item}</span>)}</div></ProductInfoCard>
        <ProductInfoCard title="Applications"><ul className="space-y-1">{solution.applications.map((item) => <li key={item} className="relative pl-3 before:absolute before:left-0 before:top-0 before:text-[#2586ef] before:content-['•']">{item}</li>)}</ul></ProductInfoCard>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-[#535353]">{solution.note}</p>
    </div>
  );

  return <article className="grid gap-5 lg:grid-cols-2 lg:items-stretch lg:gap-6">{solution.imageFirst ? <>{image}{content}</> : <>{content}{image}</>}</article>;
}

type IndustryPageProps = { page?: { name?: string; content?: Record<string, any> } };

export function InfrastructureBridgesPage({ page }: IndustryPageProps = {}) {
  const pageContent = page?.content ?? {};
  const heroContent = pageContent.hero ?? {};
  const overviewContent = pageContent.overview ?? {};
  const materialsContent = pageContent.materialsSection ?? {};
  const productSectionContent = pageContent.productSection ?? {};
  const preferenceContent = pageContent.preferenceSection ?? {};
  const recommendedContent = pageContent.recommendedSection ?? {};
  const ctaContent = pageContent.cta ?? {};
  const pageChallenges = Array.isArray(pageContent.challenges) && pageContent.challenges.length ? pageContent.challenges : challenges;
  const pageMaterials = Array.isArray(pageContent.materials) && pageContent.materials.length ? pageContent.materials : materials;
  const pageProducts = Array.isArray(pageContent.products) && pageContent.products.length ? pageContent.products : productSolutions;
  const pagePreferences = Array.isArray(pageContent.preferencePoints) && pageContent.preferencePoints.length ? pageContent.preferencePoints : preferencePoints;
  const pageRanges = Array.isArray(pageContent.recommendedRanges) && pageContent.recommendedRanges.length ? pageContent.recommendedRanges : recommendedRanges;
  const challengeText = (item: any) => typeof item === "string" ? item : item.text;
  const challengeIcon = (item: any, index: number) => typeof item === "string" || !item.icon ? `/images/industry-challenges/${challengeIcons[index] || challengeIcons[0]}-hd.png` : item.icon;
  const preferenceTitleParts = String(preferenceContent.title || "Why Fluoropolymers|Are Preferred").split("|");

  return (
    <>
      <main className="relative overflow-hidden bg-[#071a2c] text-white">
        <section className="relative min-h-[690px] lg:min-h-[730px]">
          <img
            src={heroContent.image || "/images/manufacturing/hero.png"}
            alt="Industrial fluoropolymer manufacturing facility"
            className="absolute inset-0 h-full w-full object-cover object-[67%_center]"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,20,34,.92)_0%,rgba(6,27,48,.82)_40%,rgba(7,27,48,.5)_72%,rgba(7,21,37,.7)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,17,30,.58)_0%,transparent_42%,rgba(4,17,30,.72)_100%)]" />

          <SiteHeader />

          <div className="relative z-10 mx-auto flex min-h-[690px] max-w-[1235px] items-center px-5 pb-16 pt-36 sm:px-10 lg:min-h-[730px] lg:px-0">
            <div className="max-w-[750px]">
              <p className="text-[15px] font-medium text-white/80 sm:text-lg">
                The Technical Hub
              </p>
              <h1 className="mt-5 max-w-[800px] text-[42px] font-bold leading-[1.04] tracking-[-.045em] sm:text-[58px] lg:text-[64px]">
                {heroContent.title || page?.name || "Infrastructure / Bridges Industry"}
              </h1>
              <p className="mt-7 max-w-[625px] text-[16px] leading-[1.5] text-white/85 sm:text-[19px]">
                {heroContent.description || "High-performance fluoropolymer solutions for the most demanding infrastructure environments - ensuring reliability, safety, and longevity."}
              </p>
              <a
                href="#quote"
                className="mt-9 inline-flex h-12 items-center justify-center bg-[#258ce5] px-7 text-[15px] font-bold transition hover:bg-[#42a1ed] focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-[#071a2c]"
              >
                Request a Quote
              </a>
            </div>
          </div>
        </section>

        <section
          className="bg-white py-12 text-[#111820] sm:py-16 lg:py-[50px]"
          id="industry-overview"
        >
          <div className="mx-auto max-w-[1235px] px-5 sm:px-10 lg:px-0">
            <div className="grid gap-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-20">
              <div>
                <p className="text-[18px] font-bold text-[#2488ed] sm:text-[20px]">
                  {overviewContent.eyebrow || "Industry Overview"}
                </p>
                <h2 className="mt-3 max-w-[410px] text-[33px] font-black leading-[.95] tracking-normal sm:text-[2.2rem]">
                  {overviewContent.title || page?.name || "Infrastructure / Bridges Industry"}
                </h2>
              </div>
              <div className="max-w-[690px] text-[16px] leading-[1.45] text-[#34383d] sm:text-[17px]">
                <p>{overviewContent.description || <>
                  Infrastructure and bridge engineering projects require
                  materials capable of supporting high load-bearing movement,
                  long-term outdoor exposure, structural sliding performance,
                  and maintenance-free operation over decades.
                  Fluoropolymers—especially filled PTFE grades—are widely used
                  in bridge bearings, expansion joints, structural slide plates,
                  and vibration control systems.
                </>}
                </p>
                <p className="mt-6">{overviewContent.secondaryDescription || <>
                  Our PTFE semi-finished stock shapes support bridge
                  manufacturers, civil engineering contractors, bearing
                  manufacturers, infrastructure consultants, and EPC project
                  suppliers.</>}
                </p>
              </div>
            </div>

            <h3 className="mt-12 text-center text-[30px] font-black leading-none tracking-normal sm:mt-14 sm:text-[2.2rem]">
              {overviewContent.challengesTitle || "Key Industry Challenges"}
            </h3>
            <div className="mx-auto mt-12 grid max-w-[1175px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-10 lg:gap-[18px]">
              {pageChallenges.map((challenge: any, index: number) => (
                <article
                  key={`${challengeText(challenge)}-${index}`}
                  className={`flex min-h-[218px] flex-col items-center justify-start border border-[#398cff] bg-white px-5 pt-8 text-center text-[#50545a] transition hover:bg-[#f4f9ff] ${index < 5 ? "lg:col-span-2" : index === 5 ? "lg:col-span-2 lg:col-start-4" : "lg:col-span-2 lg:col-start-6"}`}
                >
                  <img
                    src={challengeIcon(challenge, index)}
                    alt=""
                    aria-hidden="true"
                    className="h-20 w-20 object-contain"
                  />
                  <p className="mt-8 max-w-[190px] text-[16px] font-medium leading-[1.25]">
                    {challengeText(challenge)}
                  </p>
                </article>
              ))}
            </div>
            <p className="mt-14 text-center text-[16px] font-medium leading-relaxed text-[#50545a] sm:text-[18px]">
              {overviewContent.challengesNote || "Filled PTFE materials provide proven solutions for these demanding structural conditions."}
            </p>
          </div>
        </section>

        {!materialsContent.hidden && <section
          className="bg-[#f4f4f4] py-12 text-[#111820] sm:py-16 lg:py-[50px]"
          id="materials"
        >
          <div className="mx-auto max-w-[1235px] px-5 sm:px-10 lg:px-0">
            <h2 className="text-center text-[33px] font-black leading-[.95] tracking-normal sm:text-[2.2rem]">
              {materialsContent.title || "Materials Used for Infrastructure / Bridges Industry"}
            </h2>
            <p className="mx-auto mt-4 max-w-[900px] text-center text-[15px] font-medium leading-relaxed sm:text-[17px]">
              {materialsContent.description || "We supply high-performance fluoropolymer materials designed for structural sliding and outdoor durability:"}
            </p>
            <div className="mx-auto mt-12 grid max-w-[1185px] gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {pageMaterials.slice(0, 4).map((material: { name: string; description: string }) => (
                <MaterialCard key={material.name} {...material} />
              ))}
            </div>
            <div className="mx-auto mt-5 flex max-w-[590px] flex-col gap-5 sm:flex-row">
              {pageMaterials.slice(4).map((material: { name: string; description: string }) => (
                <MaterialCard key={material.name} {...material} />
              ))}
            </div>
            <p className="mt-8 text-center text-[15px] font-medium leading-relaxed sm:mt-9 sm:text-[16px]">
              {materialsContent.note || "Material selection depends on load capacity, sliding velocity, environmental exposure conditions, and expected service life."}
            </p>
            <div className="hidden flex flex-col justify-between gap-8 border-b border-white/15 pb-9 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[.22em] text-[#53bee7]">
                  Material selection
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-[-.03em] sm:text-4xl">
                  The right grade for every load.
                </h2>
              </div>
              <a
                href="/technical-centre"
                className="text-sm font-bold text-[#66c7eb] transition hover:text-white"
              >
                Explore technical centre <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="hidden mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {materials.map((material, index) => (
                <div
                  key={material.name}
                  className="border border-white/15 bg-white/[.04] p-6"
                >
                  <p className="font-mono text-xs text-[#55b9e4]">
                    0{index + 1}
                  </p>
                  <p className="mt-12 text-2xl font-bold">{material.name}</p>
                  <p className="mt-2 text-sm text-white/55">
                    Performance polymer solution
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>}

        <section className="bg-white py-12 text-[#111820] sm:py-16 lg:py-[50px]" id="product-solutions">
          <div className="mx-auto max-w-[1235px] px-5 sm:px-10 lg:px-0">
            <h2 className="text-[33px] font-black leading-[.95] tracking-normal sm:text-[2.2rem]">{productSectionContent.title || "Product Solutions"}</h2>
            {productSectionContent.description && <p className="mt-4 max-w-[760px] text-[15px] leading-[1.45] text-[#575757] sm:text-[17px]">{productSectionContent.description}</p>}
            <div className="mt-12 space-y-4 sm:mt-14 sm:space-y-6">
              {pageProducts.map((solution: (typeof productSolutions)[number]) => <ProductSolution key={solution.title} solution={solution} />)}
            </div>
          </div>
        </section>

        <section className="bg-[linear-gradient(180deg,#258cf0_0%,#1768b7_38%,#0c1d32_100%)] py-14 text-white sm:py-14 lg:py-[58px]" id="why-fluoropolymers">
          <div className="mx-auto grid max-w-[1235px] gap-10 px-5 sm:px-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start lg:gap-20 lg:px-0">
            <div className="max-w-[550px]">
              <h2 className="text-[38px] font-bold leading-[1.06] tracking-[-.045em] sm:text-[44px]">{preferenceTitleParts.map((part: string, index: number) => <span key={`${part}-${index}`}>{index > 0 && <br />}{part}</span>)}</h2>
              <p className="mt-10 max-w-[540px] text-[16px] font-medium leading-[1.45] text-white/95 sm:text-[18px]">{preferenceContent.description || "Fluoropolymers deliver unmatched performance in the harshest chemical environments, ensuring operational reliability and reduced total cost of ownership."}</p>
            </div>
            <ul className="space-y-4 pt-1 sm:space-y-4 lg:pt-2">
              {pagePreferences.map((point: string) => <li key={point} className="flex items-start gap-4 text-[16px] font-medium leading-[1.3] sm:text-[18px]"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[12px] font-bold text-[#1768b7]">✓</span><span>{point}</span></li>)}
            </ul>
          </div>
        </section>

        <section className="bg-white py-12 text-[#111820] sm:py-16 lg:py-[50px]" id="recommended-products">
          <div className="mx-auto max-w-[1235px] px-5 sm:px-10 lg:px-0">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-16">
              <h2 className="text-[33px] font-black leading-[.95] tracking-normal sm:text-[2.2rem]">{recommendedContent.title || "Recommended Products"}</h2>
              <p className="text-[16px] font-medium text-[#5d5d5d] sm:text-[17px]">{recommendedContent.subtitle || "Best positioning products for this sector"}</p>
            </div>
            <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
              {pageRanges.map((range: (typeof recommendedRanges)[number]) => <div key={range.title}>
                <h3 className="text-center text-[27px] font-bold tracking-[-.035em] sm:text-[30px]">{range.title}</h3>
                <div className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:gap-10">
                  {range.items.map((item) => <span key={item} className="inline-flex min-h-[52px] items-center justify-center rounded-full border-2 border-[#3988dc] px-8 text-center text-[15px] font-medium text-[#5a5a5a] sm:min-w-[180px] sm:px-10 sm:text-[16px]">{item}</span>)}
                </div>
              </div>)}
            </div>
          </div>
        </section>

        <section className="bg-[#064a91] bg-[url('/images/infrastructure-bridges-cta-bg.png')] bg-cover bg-center py-16 text-white sm:py-20 lg:py-[72px]" id="quote">
          <div className="mx-auto max-w-[1235px] px-5 text-center sm:px-10 lg:px-0">
            <p className="flex items-center justify-center gap-4 font-mono text-[11px] font-bold uppercase tracking-[.18em] text-white/90"><span>{ctaContent.eyebrow || "09"}</span><span className="h-px w-12 bg-white/70" /><span>{ctaContent.label || "Get in touch"}</span></p>
            <h2 className="mt-12 text-[40px] font-bold uppercase leading-none tracking-[-.045em] sm:text-[56px] lg:text-[58px]">{ctaContent.title || "Send us the drawing"}</h2>
            <p className="mx-auto mt-7 max-w-[770px] text-[15px] leading-[1.45] text-white/90 sm:text-[17px]">{ctaContent.description || "Share a drawing, a spec sheet or just the chemistry and temperature. Our engineers respond with a material recommendation within two working days."}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="mailto:info@fluoroplastsolutions.in?subject=Infrastructure%20%2F%20Bridges%20Industry%20Quote" className="inline-flex h-11 min-w-[165px] items-center justify-center rounded-[3px] bg-white px-6 text-[12px] font-bold uppercase text-[#111820] transition hover:bg-[#e4f1ff]">Email our team</a>
              <a href="tel:+919953289335" className="inline-flex h-11 min-w-[155px] items-center justify-center rounded-[3px] border border-white/80 px-6 text-[12px] font-bold text-white transition hover:bg-white/10">+91 9953289335</a>
            </div>
          </div>
        </section>

        <section className="hidden bg-[#1687ca] py-14" id="legacy-quote">
          <div className="mx-auto flex max-w-[1235px] flex-col justify-between gap-7 px-5 sm:px-10 lg:flex-row lg:items-center lg:px-0">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.15em] text-white/70">
                Have a bridge project in mind?
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Talk to our application team.
              </h2>
            </div>
            <a
              href="mailto:info@fluoroplastsolutions.in?subject=Infrastructure%20%2F%20Bridges%20Industry%20Quote"
              className="inline-flex h-12 items-center justify-center border border-white px-7 text-sm font-bold transition hover:bg-white hover:text-[#1687ca]"
            >
              Request a Quote{" "}
              <span className="ml-3" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
