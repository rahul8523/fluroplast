"use client";

import { useEffect, useState } from "react";
import { fallbackAboutSection, fetchAboutSection, type AboutSectionData } from "@/lib/about-section";

export function AboutSection() {
  const [content, setContent] = useState<AboutSectionData | null>(fallbackAboutSection);

  useEffect(() => {
    let active = true;
    fetchAboutSection()
      .then((data) => {
        if (active) setContent(data);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  if (!content?.is_active) return null;

  return (
    <section id="about" className="bg-white px-5 py-8 text-[#111820] sm:px-10 sm:py-10 lg:px-0 lg:py-[40px]">
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#4aafc2]">
          <span>{content.eyebrow}</span>
          <span className="h-px w-10 bg-[#4aafc2]" />
          <span className="text-[#70747a]">{content.section_label}</span>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[1.35fr_.9fr] lg:items-start lg:gap-20">
          <h2 className="max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(3rem,5.25vw,4.55rem)]">
            {content.title_line_one}
            <br />
            {content.title_line_two}
          </h2>
          <p className="max-w-[460px] pt-1 text-[14px] leading-[1.28] tracking-[-.035em] text-[#343a40] sm:text-[15px] lg:pt-12">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid gap-10 sm:mt-14 md:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-6">
          {content.items.map((card) => (
            <article key={card.id ?? `${card.number}-${card.title}`} className="min-w-0">
              <div className="relative aspect-[1.32] overflow-hidden bg-[#e9edf0]">
                <img src={card.image} alt={card.title.toLowerCase()} className="absolute inset-0 h-full w-full object-cover" />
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
