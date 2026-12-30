"use client";

import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/site-header";
import { fallbackHeroSlide, fetchHeroSlides, type HeroSlide } from "@/lib/hero-slides";

function Ticker({ items }: { items: string[] }) {
  return <div className="absolute bottom-0 left-0 right-0 z-20 overflow-hidden border-t border-white/15 bg-[#0064a8] py-3"><div className="flex min-w-max animate-[marquee_28s_linear_infinite] gap-5 px-4 font-mono text-xs font-medium tracking-[.12em] text-white">{[...items, ...items].map((item, i) => <span key={`${item}-${i}`} className="flex items-center gap-5">{item}<b className="text-cyan">&bull;</b></span>)}</div></div>;
}

export function HeroSlider({ tickerItems }: { tickerItems: string[] }) {
  const [slides, setSlides] = useState<HeroSlide[]>([fallbackHeroSlide]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    let active = true;
    fetchHeroSlides().then((data) => { if (active && data.length) { setSlides(data); setCurrent(0); } }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = window.setInterval(() => setCurrent((index) => (index + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const slide = slides[current] ?? fallbackHeroSlide;
  const background = slide.background_image || fallbackHeroSlide.background_image;

  return <main id="top" className="relative min-h-screen overflow-hidden bg-ink">
    <section className="hero-bg relative flex min-h-screen flex-col" style={{ backgroundImage: `linear-gradient(90deg, rgba(5, 17, 26, .92) 0%, rgba(7, 21, 32, .78) 40%, rgba(7, 26, 55, .72) 100%), url('${background}')` }}>
      <div className="blueprint-grid absolute inset-0 opacity-30" />
      <SiteHeader />
      <div className="relative mx-auto flex w-full max-w-[1140px] flex-1 items-center px-5 pb-16 pt-32 sm:px-10 sm:pb-20 lg:px-0 lg:pb-28">
        <div className="grid w-full items-end gap-14 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-24">
          <div>
            <p className="mb-7 flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[.25em] text-cyan sm:text-xs"><span className="h-px w-8 bg-cyan" /> {slide.eyebrow}</p>
            <h1 className="max-w-[790px] text-[33px] font-black leading-[.84] tracking-[-.075em] text-white sm:text-[clamp(3.65rem,8vw,7.2rem)]">{slide.title_line_one}<br />{slide.title_line_two}</h1>
            <p className="mt-9 max-w-[520px] text-sm font-normal leading-relaxed text-white/80 sm:text-base">{slide.description}</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href={slide.primary_cta_url || "#products"} className="flex h-10 w-[213px] items-center justify-center bg-[#0579c1] px-4 text-[11px] font-normal uppercase tracking-[.08em] transition hover:bg-cyan">{slide.primary_cta_label || "Explore product range"}</a><a href={slide.secondary_cta_url || "#manufacturing"} className="flex h-10 w-[179px] items-center justify-center border border-white/35 px-4 text-[11px] font-normal uppercase tracking-[.08em] transition hover:border-white hover:bg-white/10">{slide.secondary_cta_label || "Inside our plants"}</a></div>
          </div>
          <div className="grid w-full max-w-[360px] grid-cols-3 gap-x-3 border-l border-white/20 pl-5 lg:mb-1 lg:max-w-none lg:grid-cols-1 lg:gap-y-8 lg:pl-7">
            <div><p className="text-4xl font-medium tracking-tight text-cyan sm:text-5xl">{slide.years_value || "35"}<span className="text-2xl">+</span></p><p className="mt-1 font-mono text-[9px] uppercase tracking-[.16em] text-white/60 sm:text-[10px] sm:tracking-[.2em]">{slide.years_label || "Years of practice"}</p></div>
            <div className="border-l border-white/25 pl-3 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5"><p className="text-4xl font-medium tracking-tight sm:text-5xl">{slide.plants_value || "02"}</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[.16em] text-white/60 sm:text-[10px] sm:tracking-[.2em]">{slide.plants_label || "Manufacturing plants"}</p></div>
            <div className="border-l border-white/25 pl-3 lg:border-l-0 lg:border-t lg:pl-0 lg:pt-5"><p className="text-4xl font-medium tracking-tight sm:text-5xl">{slide.countries_value || "24"}</p><p className="mt-1 font-mono text-[9px] uppercase tracking-[.16em] text-white/60 sm:text-[10px] sm:tracking-[.2em]">{slide.countries_label || "Countries served"}</p></div>
          </div>
        </div>
      </div>
      <div className="relative z-10 mx-auto mb-10 flex w-full max-w-[1140px] items-center justify-between overflow-hidden border-t border-white/20 px-5 pt-6 pb-6 sm:pb-0 sm:mb-14 sm:px-10 sm:pt-8 lg:mb-[72px] lg:px-0"><div className="flex shrink-0 items-center gap-3 whitespace-nowrap font-mono text-[10px] tracking-[.15em] text-white/70 sm:gap-4 sm:text-[11px]">{slides.map((_, index) => <button key={index} type="button" onClick={() => setCurrent(index)} className={index === current ? "text-cyan" : "text-white/70"}>{String(index + 1).padStart(2, "0")}{index < slides.length - 1 && <span className="mx-3 text-white/60">—</span>}</button>)}</div><span className="hidden font-mono text-[10px] uppercase tracking-[.25em] text-white/60 sm:block">Scroll to begin</span></div>
    </section>
    <Ticker items={tickerItems} />
    <style>{`@keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
  </main>;
}
