import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProductRange } from "@/components/product-range";
import { ExperienceSection } from "@/components/experience-section";
import { AboutSection } from "@/components/about-section";
import { IndustriesSection } from "@/components/industries-section";
import { FacilitySection } from "@/components/facility-section";
import { GroupSection } from "@/components/group-section";
import { TechnicalSection } from "@/components/technical-section";
import { GlobalPresenceSection } from "@/components/global-presence-section";
import { ClientsTrustSection } from "@/components/clients-trust-section";
import { ContactSection } from "@/components/contact-section";

const tickerItems = ["PTFE COMPONENTS", "ESD & CLEANROOM PARTS", "ISOSTATIC MOULDING", "CNC MACHINING", "BELLOWS & EXPANSION JOINTS", "LINED PIPES & FITTINGS", "SEMICONDUCTOR"];

export default function Home() {
  return (
    <>
    <main id="top" className="relative min-h-screen overflow-hidden bg-ink">
      <section className="hero-bg relative flex min-h-screen flex-col">
        <div className="blueprint-grid absolute inset-0 opacity-30" />
        <SiteHeader />
        <div className="relative mx-auto flex w-full max-w-[1140px] flex-1 items-center px-5 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-0 lg:pb-28">
          <div className="grid w-full items-end gap-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-24">
            <div>
              <p className="mb-7 flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[.25em] text-cyan sm:text-xs"><span className="h-px w-8 bg-cyan" /> Fluoropolymer engineering since 1996</p>
              <h1 className="max-w-[790px] text-[33px] font-black leading-[.84] tracking-[-.075em] text-white sm:text-[clamp(3.65rem,8vw,7.2rem)]">Precision<br />in every micron</h1>
              <p className="mt-9 max-w-[520px] text-sm font-normal leading-relaxed text-white/80 sm:text-base">High-performance PTFE, fluoropolymer and ESD components engineered for the world&apos;s most demanding process environments.</p>
              <div className="mt-9 flex flex-wrap gap-3"><a href="#products" className="flex h-10 w-[213px] items-center justify-center bg-[#0579c1] px-4 text-[11px] font-normal uppercase tracking-[.08em] transition hover:bg-cyan">Explore product range</a><a href="#manufacturing" className="flex h-10 w-[179px] items-center justify-center border border-white/35 px-4 text-[11px] font-normal uppercase tracking-[.08em] transition hover:border-white hover:bg-white/10">Inside our plants</a></div>
            </div>
            <div className="grid w-full max-w-[360px] grid-cols-3 gap-x-3 border-l border-white/20 pl-5 lg:mb-1 lg:max-w-none lg:grid-cols-1 lg:gap-y-8 lg:pl-7">
              <div><p className="text-4xl font-medium tracking-tight text-cyan sm:text-5xl">35<span className="text-2xl">+</span></p><p className="mt-1 font-mono text-[9px] uppercase tracking-[.16em] text-white/60 sm:text-[10px] sm:tracking-[.2em]">Years of practice</p></div>
              <div className="border-l border-white/25 pl-3 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5"><p className="text-4xl font-medium tracking-tight sm:text-5xl">02</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[.16em] text-white/60 sm:text-[10px] sm:tracking-[.2em]">Manufacturing plants</p></div>
              <div className="border-l border-white/25 pl-3 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5"><p className="text-4xl font-medium tracking-tight sm:text-5xl">24</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[.16em] text-white/60 sm:text-[10px] sm:tracking-[.2em]">Countries served</p></div>
            </div>
          </div>
        </div>
        <div className="relative z-10 mx-auto mb-10 flex w-full max-w-[1140px] items-center justify-between overflow-hidden border-t border-white/20 px-5 pt-6 pb-6 sm:pb-0 sm:mb-14 sm:px-10 sm:pt-8 lg:mb-[72px] lg:px-0"><div className="flex shrink-0 items-center gap-3 whitespace-nowrap font-mono text-[10px] tracking-[.15em] text-white/70 sm:gap-4 sm:text-[11px]"><span className="text-cyan">01</span><span>&mdash;</span><span>02</span><span>&mdash;</span><span>03</span><span>&mdash;</span><span>04</span><span>&mdash;</span></div><span className="hidden font-mono text-[10px] uppercase tracking-[.25em] text-white/60 sm:block">Scroll to begin</span></div>
      </section>
      <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-white/15 bg-[#0064a8] py-3"><div className="flex min-w-max animate-[marquee_28s_linear_infinite] gap-5 px-4 font-mono text-xs font-medium tracking-[.12em] text-white">{[...tickerItems, ...tickerItems].map((item, i) => <span key={`${item}-${i}`} className="flex items-center gap-5">{item}<b className="text-cyan">&bull;</b></span>)}</div></div>
      <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
    </main>
    <ProductRange />
    <ExperienceSection />
    <AboutSection />
    <div className="bg-white px-5 sm:px-10 lg:px-0" aria-hidden="true">
      <div className="mx-auto max-w-[1325px] border-t border-[#e5e7e9]" />
    </div>
    <IndustriesSection />
    <FacilitySection />
    <GroupSection />
    <TechnicalSection />
    <GlobalPresenceSection />
    <ClientsTrustSection />
    <ContactSection />
    <SiteFooter />
    </>
  );
}
