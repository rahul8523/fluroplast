import type { Metadata } from "next";
import Image from "next/image";
import { EquipmentProcess } from "@/components/equipment-process";
import { EsdCatalog } from "@/components/esd-catalog";
import { CertificationsCompliance } from "@/components/certifications-compliance";
import { EngineeringSupport } from "@/components/engineering-support";
import { ResponsibilitySection } from "@/components/responsibility-section";
import { GlobalSupplyNetwork } from "@/components/global-supply-network";
import { ManufacturingCta } from "@/components/manufacturing-cta";
import { ManufacturingCapabilities } from "@/components/manufacturing-capabilities";
import { ProductionCapacity } from "@/components/production-capacity";
import { ManufacturingProcess } from "@/components/manufacturing-process";
import { QualityAssurance } from "@/components/quality-assurance";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Manufacturing | Fluoroplast Solutions",
  description: "Integrated fluoropolymer manufacturing facilities in India and Vietnam.",
};

const stats = [
  ["02", "Manufacturing plants", "India · Vietnam"],
  ["4 Ac", "India facility footprint", "Integrated campus"],
  ["10", "Material families", "PTFE to PEEK"],
  ["100%", "Batch traceability", "MTR per shipment"],
] as const;

export default function ManufacturingPage() {
  return (
    <>
      <main id="manufacturing" className="relative min-h-screen overflow-hidden bg-[#071b32] text-white">
        <span id="top" className="absolute top-0" aria-hidden="true" />
        <Image
          src="/images/manufacturing/hero.png"
          alt="Fluoroplast manufacturing facility"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(3,19,37,.94)_0%,rgba(5,28,53,.83)_38%,rgba(4,25,49,.58)_72%,rgba(5,23,45,.66)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,14,30,.3)_0%,transparent_42%,rgba(3,20,39,.78)_100%)]" />
        <div className="blueprint-grid absolute inset-0 opacity-20" />

        <SiteHeader />

        <div className="relative mx-auto flex min-h-screen w-full max-w-[1305px] flex-col justify-between px-5 pb-8 pt-32 sm:px-10 sm:pb-10 sm:pt-40 lg:px-0 lg:pt-44">
          <div>
            <nav className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[.12em] text-white/55" aria-label="Breadcrumb">
              <a href="/" className="transition hover:text-cyan">Home</a>
              <span>/</span>
              <span className="text-cyan">Manufacturing</span>
            </nav>

            <div className="mt-14 max-w-[760px] sm:mt-16 lg:mt-12">
              <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[.17em] text-[#4cb7d4] sm:text-xs">
                <span className="h-px w-7 bg-[#4cb7d4]" />
                India &amp; Vietnam · integrated manufacturing
              </p>
              <h1 className="mt-7 text-[clamp(3rem,7vw,6.2rem)] font-black uppercase leading-[.86] tracking-[-.075em]">
                Manufacturing
              </h1>
              <h2 className="mt-5 max-w-[570px] text-[clamp(2rem,4.6vw,4rem)] font-medium uppercase leading-[.9] tracking-[-.065em] text-white/90">
                Two plants.<br />One standard.
              </h2>
              <p className="mt-8 max-w-[650px] text-[15px] leading-[1.55] text-white/70 sm:text-base">
                Integrated facilities in Kharkoda, India and Hanoi, Vietnam. From fluoropolymer resin to precision finished components — one quality standard, across continents.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href="#quote" className="inline-flex h-11 items-center justify-center bg-[#0879c1] px-8 text-[11px] font-semibold uppercase tracking-[.08em] transition hover:bg-cyan">
                  Request a quote <span className="ml-3 text-lg leading-none">→</span>
                </a>
                <a href="#plants" className="inline-flex h-11 items-center justify-center border border-white/40 px-8 text-[11px] font-semibold uppercase tracking-[.08em] transition hover:border-cyan hover:bg-white/10">
                  Explore our plants <span className="ml-3 text-lg leading-none">↓</span>
                </a>
              </div>
            </div>
          </div>

          <div id="plants" className="mt-16 grid border-t border-white/20 pt-6 sm:grid-cols-2 sm:gap-y-8 sm:pt-7 lg:grid-cols-4 lg:gap-0">
            {stats.map(([value, label, detail], index) => (
              <div key={label} className={`min-w-0 ${index > 0 ? "mt-6 border-t border-white/15 pt-6 sm:mt-0 sm:border-l sm:border-t-0 sm:pl-6 lg:ml-7 lg:pl-7" : ""}`}>
                <p className="text-[2rem] font-medium leading-none tracking-[-.05em] sm:text-[2.35rem]">{value}</p>
                <p className="mt-3 font-mono text-[10px] uppercase tracking-[.16em] text-white/65">{label}</p>
                <p className="mt-2 text-[12px] text-[#40a8c8]">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <nav className="sticky top-0 z-20 border-y border-[#e1e5e8] bg-white" aria-label="Manufacturing sections">
        <div className="mx-auto max-w-[1235px] overflow-x-auto px-5 sm:px-10 lg:px-0">
          <div className="flex min-w-max items-center justify-center gap-8 whitespace-nowrap sm:gap-10 lg:gap-9">
            {[
              ["Overview", "#manufacturing"],
              ["India Plant", "#india-plant"],
              ["Vietnam Plant", "#vietnam-plant"],
              ["Products", "#products"],
              ["ESD Range", "#esd-range"],
              ["Capacity", "#capacity"],
              ["Equipment", "#equipment"],
              ["Process", "#process"],
              ["Quality", "#quality"],
              ["Certifications", "#certifications"],
              ["Technical Centre", "#technical"],
              ["R&D", "#research"],
              ["Sustainability", "#sustainability"],
            ].map(([label, href], index) => (
              <a
                key={label}
                href={href}
                className={`relative flex h-14 items-center text-[10px] font-semibold uppercase tracking-[.04em] text-[#687580] transition hover:text-[#075f9e] sm:text-[11px] ${index === 1 ? "text-[#075f9e] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-[#1475bd]" : ""}`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <section className="bg-white px-5 py-12 text-[#111820] sm:px-10 sm:py-16 lg:px-0 lg:py-[50px]">
        <div className="mx-auto max-w-[1235px]">
          <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.16em] text-[#0f6cad]">
            <span className="h-[3px] w-7 bg-[#0f6cad]" />
            <span>Manufacturing at a glance</span>
          </div>

          <div className="mt-6 grid gap-8 border-b border-[#dfe4e8] pb-10 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-24 lg:pb-11">
            <h2 className="max-w-[500px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] lg:text-[2.8rem]">
              Built for scale.<br />
              Engineered for<br />
              consistency.
            </h2>
            <p className="max-w-[620px] text-[15px] leading-[1.45] tracking-[-.025em] text-[#64717c] sm:text-[17px]">
              Two manufacturing locations. A complete material platform. The capacity and control to support OEMs, distributors and engineering teams worldwide.
            </p>
          </div>

          <div className="grid grid-cols-2 divide-y divide-[#dfe4e8] border-b border-[#dfe4e8] sm:grid-cols-4 sm:divide-y-0">
            {[
              ["350+", "Global supply markets", "Across 6 continents"],
              ["1,000+", "Clients & associates", "OEM · distributor · export"],
              ["40", "Material grades", "Filled & ESD variants"],
              ["24h", "Quote turnaround", "Technical & commercial response"],
            ].map(([value, label, detail]) => (
              <div key={label} className="min-w-0 px-4 py-8 first:pl-0 even:pr-0 sm:px-5 sm:py-8 sm:first:pl-0 sm:even:pr-5 lg:px-7 lg:py-9 lg:first:pl-0 lg:last:pr-0">
                <p className="text-[2.15rem] font-medium leading-none tracking-[-.06em] text-[#075fa8] sm:text-[2.45rem] lg:text-[2.7rem]">{value}</p>
                <p className="mt-5 text-[14px] font-medium tracking-[-.02em] text-[#202a32] sm:text-[15px]">{label}</p>
                <p className="mt-1 text-[11px] leading-tight text-[#7b858d] sm:text-[12px]">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="india-plant" className="bg-white px-5 pb-16 text-[#111820] sm:px-10 sm:pb-20 lg:px-0 lg:pb-[50px]">
        <div className="mx-auto max-w-[1235px]">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-24">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.16em] text-[#0f6cad]">
                <span>01</span>
                <span className="h-px w-7 bg-[#0f6cad]" />
                <span>India manufacturing HQ</span>
              </div>
              <h2 className="mt-6 max-w-[580px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.8rem,4.7vw,4.2rem)] lg:text-[2.8rem]">
                The engine of our global supply.
              </h2>
            </div>
            <p className="max-w-[590px] text-[15px] leading-[1.45] text-[#64717c] sm:text-[16px]">
              Our Kharkoda campus is our largest facility and primary research and manufacturing hub. Over eight years we have scaled from a focused PTFE producer to a full-range fluoropolymer manufacturer covering ten material families. The plant serves as the export base for all markets outside Asia-Pacific and houses our central R&amp;D and quality functions.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:mt-11 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <div>
              <div className="relative aspect-[1.45] overflow-hidden">
                <Image
                  src="/images/manufacturing/india-hq.png"
                  alt="Kharkoda manufacturing facility"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex min-h-[52px] items-center justify-between gap-4 bg-[#07569c]/95 px-5 text-white sm:px-6">
                  <span className="text-[14px] font-medium uppercase tracking-[.02em]">Kharkoda, India</span>
                  <span className="font-mono text-[9px] uppercase tracking-[.12em] text-white/65">Primary HQ &amp; manufacturing</span>
                </div>
              </div>
              <p className="mt-2 text-[10px] text-[#7b858d]">Illustrative manufacturing image</p>

              <dl className="mt-7 grid grid-cols-1 border-t border-[#dfe4e8] text-[12px] text-[#65717b] sm:grid-cols-2 sm:gap-x-5">
                {[
                  ["Facility area", "4 Acres integrated campus"],
                  ["Materials", "All 10 families · 40 grades"],
                  ["Location", "Kharkoda, Haryana, India"],
                  ["Core processes", "RAM extrusion · moulding · sintering · CNC"],
                  ["Commissioned", "2016 · expanded 2020"],
                  ["Export reach", "ME · EU · Americas · Africa"],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[100px_1fr] gap-3 border-b border-[#dfe4e8] py-3 sm:grid-cols-[105px_1fr]">
                    <dt>{label}</dt>
                    <dd className="text-right font-medium text-[#28323a]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="pt-1 lg:pt-16">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[.13em] text-[#0f6cad]">Kharkoda, Haryana, India · Est. 2016</p>
              <ul className="mt-6 space-y-4 text-[14px] leading-[1.4] text-[#3e4a54] sm:text-[15px]">
                {[
                  "RAM extrusion and isostatic press moulding — PTFE rod to Ø300mm and sheet to 1200×1200mm",
                  "Continuous sintering ovens operating at 370–380°C for PTFE — producing consistent, void-free stock",
                  "In-house CNC turning and milling centre for cut-to-size and machined blanks; skiving lines for thin PTFE film",
                  "Full in-house quality laboratory — dimensional, mechanical, electrical, and chemical resistance testing",
                  "Controlled production areas for FDA-grade Virgin PTFE, TFM, and PFA requiring pharmaceutical purity",
                  "Dedicated R&D lab for custom grade development, ESD compounding, and filled-PTFE formulation",
                ].map((item) => (
                  <li key={item} className="flex gap-3"><span className="mt-0.5 text-lg leading-none text-[#187ac4]">✓</span><span>{item}</span></li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-2">
                {["ISO 9001:2015", "FDA 21 CFR 177.1550", "RoHS", "REACH", "MTR per batch"].map((item) => <span key={item} className="border border-[#d6e0e8] px-3 py-2 font-mono text-[9px] uppercase tracking-[.05em] text-[#1473bb]">{item}</span>)}
              </div>
              <a href="#quote" className="mt-7 inline-flex items-center gap-3 text-[13px] font-medium text-[#0873bc] transition hover:text-[#07569c]">Arrange a Plant Visit <span className="text-lg">→</span></a>
            </div>
          </div>
        </div>
      </section>

      <section id="vietnam-plant" className="bg-[#f1f5fb] px-5 py-16 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]">
        <div className="mx-auto max-w-[1235px]">
          <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-24">
            <div>
              <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.16em] text-[#0f6cad]">
                <span className="h-px w-7 bg-[#0f6cad]" />
                <span>02 / Vietnam manufacturing hub</span>
              </div>
              <h2 className="mt-6 max-w-[570px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.8rem,4.7vw,4.2rem)] lg:text-[2.8rem]">
                Asia-Pacific at your doorstep.
              </h2>
            </div>
            <p className="max-w-[590px] text-[15px] leading-[1.45] text-[#64717c] sm:text-[16px]">
              Commissioned in 2023 to serve the rapidly-growing Asia-Pacific fluoropolymer market. The Hanoi plant operates to the same quality standards, certifications, and material range as our India facility — with the strategic advantage of dramatically shorter lead times for customers across East Asia, Southeast Asia, and Oceania.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:mt-11 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <div className="order-2 pt-1 lg:order-1 lg:pt-16">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[.13em] text-[#0f6cad]">Hanoi Industrial Zone, Vietnam · Est. 2023</p>
              <ul className="mt-6 space-y-4 text-[14px] leading-[1.4] text-[#3e4a54] sm:text-[15px]">
                {[
                  "Strategically located in Hanoi Industrial Zone — direct access to major Vietnamese ports for rapid export",
                  "Full production for PTFE all grades, PEEK, PVDF, PFA, FEP, ePTFE, ETFE/ECTFE — same range as India",
                  "Shorter lead times for Japan, South Korea, Taiwan, Singapore, Malaysia, Thailand, Australia, and China",
                  "Positioned at the centre of Southeast Asia's electronics and semiconductor demand cluster",
                  "Same quality management system, testing protocols, and MTR documentation as the India plant",
                  "Vietnam country-of-origin certificates available for supply-chain diversification requirements",
                ].map((item) => (
                  <li key={item} className="flex gap-3"><span className="mt-0.5 text-lg leading-none text-[#187ac4]">✓</span><span>{item}</span></li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Vietnam COO available", "Same ISO standards", "FDA grade compliant", "RoHS / REACH"].map((item) => <span key={item} className="border border-[#d6e0e8] bg-white px-3 py-2 font-mono text-[9px] uppercase tracking-[.05em] text-[#1473bb]">{item}</span>)}
              </div>
              <a href="#quote" className="mt-7 inline-flex items-center gap-3 text-[13px] font-medium text-[#0873bc] transition hover:text-[#07569c]">Arrange a Plant Visit <span className="text-lg">→</span></a>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative aspect-[1.45] overflow-hidden">
                <Image
                  src="/images/manufacturing/vietnam-hub.png"
                  alt="Hanoi manufacturing facility"
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex min-h-[52px] items-center justify-between gap-4 bg-[#07569c]/95 px-5 text-white sm:px-6">
                  <span className="text-[14px] font-medium uppercase tracking-[.02em]">Hanoi, Vietnam</span>
                  <span className="font-mono text-[9px] uppercase tracking-[.12em] text-white/65">Asia-Pacific supply hub</span>
                </div>
              </div>
              <p className="mt-2 text-[10px] text-[#7b858d]">Illustrative manufacturing image</p>

              <dl className="mt-7 grid grid-cols-1 border-t border-[#d5dfe8] text-[12px] text-[#65717b] sm:grid-cols-2 sm:gap-x-5">
                {[
                  ["Location", "Hanoi Industrial Zone"],
                  ["Materials", "All 10 material families"],
                  ["Commissioned", "2023"],
                  ["Key industries", "Electronics · Semiconductor"],
                  ["Primary market", "Asia-Pacific · E & SE Asia"],
                  ["Quality standard", "Identical to India plant"],
                ].map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[100px_1fr] gap-3 border-b border-[#d5dfe8] py-3 sm:grid-cols-[105px_1fr]">
                    <dt>{label}</dt>
                    <dd className="text-right font-medium text-[#28323a]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <ManufacturingCapabilities />

      <EsdCatalog />

      <ProductionCapacity />

      <EquipmentProcess />

      <ManufacturingProcess />

      <QualityAssurance />

      <CertificationsCompliance />

      <EngineeringSupport />

      <ResponsibilitySection />

      <GlobalSupplyNetwork />

      <ManufacturingCta />

      <SiteFooter />
    </>
  );
}
