import type { Metadata } from "next";
import Image from "next/image";
import { EngineeringCalculators } from "@/components/engineering-calculators";
import { MoreCalculators } from "@/components/more-calculators";
import { SelectionTools } from "@/components/selection-tools";
import { TechnicalDatasheets } from "@/components/technical-datasheets";
import { ChemicalResistance } from "@/components/chemical-resistance";
import { MaterialComparison } from "@/components/material-comparison";
import { ApplicationGuides } from "@/components/application-guides";
import { RequestSampleOrder } from "@/components/request-sample-order";
import { TechnicalFinalCta } from "@/components/technical-final-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Technical Centre | Fluoroplast Solutions",
  description: "Calculators, selection tools, datasheets and technical guidance for fluoropolymer applications.",
};

const stats = [
  ["14", "Interactive tools"],
  ["14", "Datasheets"],
  ["500+", "Chemical entries"],
  ["10", "Material families"],
] as const;

const technicalLinks = [
  "Calculators",
  "Selection tools",
  "Datasheets",
  "Chemical resistance",
  "Material comparison",
  "Application guides",
  "Quote & sample",
] as const;

export default function TechnicalCentrePage() {
  return (
    <>
      <main id="technical-centre" className="relative min-h-[780px] overflow-hidden bg-[#061b39] text-white sm:min-h-[820px] lg:min-h-[810px]">
        <Image
          src="/images/technical-centre/hero.png"
          alt="Fluoroplast manufacturing and technical centre"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[63%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,17,43,.96)_0%,rgba(3,35,82,.86)_38%,rgba(3,40,91,.64)_72%,rgba(3,30,70,.7)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(2,16,39,.45)_0%,transparent_44%,rgba(2,19,44,.82)_100%)]" />

        <SiteHeader />
        <span id="top" className="absolute top-0" aria-hidden="true" />

        <div className="relative z-10 mx-auto flex min-h-[780px] w-full max-w-[1235px] flex-col justify-center px-5 pb-36 pt-36 sm:min-h-[820px] sm:px-10 sm:pb-40 sm:pt-40 lg:min-h-[810px] lg:px-0 lg:pb-44">
          <div className="max-w-[780px]">
            <nav className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[.2em] text-[#55b9e4] sm:text-[11px]" aria-label="Breadcrumb">
              <a href="/" className="transition hover:text-white">Home</a>
              <span>/</span>
              <span>Technical Centre</span>
            </nav>

            <h1 className="mt-9 max-w-[900px] text-[42px] font-black leading-[.84] tracking-normal sm:text-[clamp(3.5rem,6vw,4rem)] lg:mt-10 lg:text-[4rem]">
              Engineer smarter with
              <br />
              every material.
            </h1>
            <p className="mt-8 max-w-[680px] text-[15px] leading-[1.55] text-white/75 sm:text-[17px]">
              Calculators, selection tools, grade comparisons, chemical resistance data, datasheets and AI assistance — everything your team needs to specify PTFE, PEEK, PVDF, PFA and FEP with confidence.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#tools" className="inline-flex h-12 w-full items-center justify-center bg-[#0879c1] px-5 text-[11px] font-normal uppercase tracking-[.08em] transition hover:bg-[#0b8dcc] sm:w-[177px]">
                Explore tools
              </a>
              <a href="#datasheets" className="inline-flex h-12 w-full items-center justify-center border border-white/45 px-5 text-[11px] font-normal uppercase tracking-[.08em] transition hover:border-white hover:bg-white/10 sm:w-[155px]">
                Datasheets
              </a>
            </div>

            <div className="mt-12 grid max-w-[760px] grid-cols-2 border-t border-white/20 sm:mt-14 sm:grid-cols-4">
              {stats.map(([value, label], index) => (
                <div key={label} className={`px-4 py-5 first:pl-0 sm:px-5 sm:py-6 ${index > 0 ? "border-l border-white/20" : ""}`}>
                  <p className="text-[30px] font-medium leading-none tracking-[-.06em] sm:text-[34px]">{value}</p>
                  <p className="mt-3 font-mono text-[9px] uppercase tracking-[.14em] text-white/55 sm:text-[10px]">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <nav id="tools" className="absolute inset-x-0 bottom-0 z-10 border-t border-white/10 bg-[#0868ba]" aria-label="Technical Centre resources">
          <div className="mx-auto max-w-[1440px] overflow-x-auto px-5 sm:px-10 lg:px-0">
            <div className="flex min-w-max items-center justify-center gap-8 py-4 sm:gap-10 sm:py-5">
              {technicalLinks.map((link, index) => (
                <a key={link} href={index === 1 ? "#selection-tools" : `#${link.toLowerCase().replaceAll(" ", "-")}`} className="font-mono text-[9px] font-medium uppercase tracking-[.15em] text-white/85 transition hover:text-white sm:text-[10px]">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </nav>
      </main>

      <EngineeringCalculators />

      <MoreCalculators />

      <SelectionTools />

      <TechnicalDatasheets />

      <ChemicalResistance />

      <MaterialComparison />

      <ApplicationGuides />

      <RequestSampleOrder />

      <TechnicalFinalCta />

      <SiteFooter />
    </>
  );
}
