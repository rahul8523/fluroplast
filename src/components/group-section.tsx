"use client";

import { useEffect, useState } from "react";
import { fallbackGroup, fetchGroup, type GroupSectionData } from "@/lib/group";

export function GroupSection() {
  const [content, setContent] = useState<GroupSectionData | null>(fallbackGroup);
  const [expanded, setExpanded] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    fetchGroup().then((data) => { if (active) setContent(data); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  if (!content?.is_active) return null;

  return (
    <section id="company" className="bg-white px-5 py-16 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]">
      <div className="mx-auto max-w-[1235px]">
        <div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#0f5e9d]"><span>{content.eyebrow}</span><span className="h-px w-10 bg-[#0f5e9d]" /><span>{content.section_label}</span></div>
        <div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[1.35fr_.9fr] lg:items-start lg:gap-20"><h2 className="max-w-[650px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(3rem,5.25vw,4.55rem)]">{content.title_line_one}<br />{content.title_line_two}</h2><p className="max-w-[420px] pt-1 text-[14px] leading-[1.28] tracking-[-.035em] text-[#343a40] sm:text-[15px] lg:pt-12">{content.description}</p></div>
        <div className="mt-12 overflow-hidden border border-[#59b7ca] sm:mt-14 lg:mt-12">
          {content.companies.map((company, index) => { const isOpen = expanded === index; return <div key={company.id ?? company.name} className="border-b border-[#59b7ca] last:border-b-0"><button type="button" aria-expanded={isOpen} aria-controls={`company-detail-${company.id ?? index}`} onClick={() => setExpanded(isOpen ? null : index)} className={`group grid w-full cursor-pointer gap-3 px-6 py-5 text-left transition-all duration-300 ease-out hover:bg-white hover:shadow-[inset_4px_0_0_#075f9e] sm:grid-cols-[38px_minmax(0,1fr)_minmax(230px,.8fr)_56px] sm:items-center sm:gap-0 sm:px-8 sm:py-6 ${index % 2 === 1 ? "bg-[#e3f3f5]" : "bg-white"}`}><span className="font-mono text-[11px] text-[#3f464b]">{String(index + 1).padStart(2, "0")}</span><h3 className={`text-[20px] leading-tight tracking-[-.045em] transition-colors duration-300 sm:text-[24px] ${index === 0 || isOpen ? "text-[#075f9e]" : "text-[#242b30] group-hover:text-[#075f9e]"}`}>{company.name}</h3><p className="text-[12px] leading-tight text-[#4c555b] sm:px-4 sm:text-[13px]">{company.service}</p><span className="flex items-center justify-between font-mono text-[12px] text-[#30373b] sm:justify-end sm:gap-5">{company.year}<span className="text-[18px] leading-none text-[#075f9e]">{isOpen ? "−" : "+"}</span></span></button><div id={`company-detail-${company.id ?? index}`} className={`grid overflow-hidden bg-white transition-[grid-template-rows,opacity] duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}><div className="min-h-0 px-6 pb-5 pl-[calc(1.5rem+38px)] text-[13px] leading-relaxed text-[#4c555b] sm:px-8 sm:pb-6 sm:pl-[94px]">{company.description}</div></div></div>; })}
        </div>
      </div>
    </section>
  );
}
