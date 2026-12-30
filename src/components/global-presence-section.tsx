"use client";

import { useEffect, useState } from "react";
import { fallbackGlobalPresence, fetchGlobalPresence, type GlobalPresenceData } from "@/lib/global-presence";

export function GlobalPresenceSection() {
  const [content, setContent] = useState<GlobalPresenceData | null>(fallbackGlobalPresence);

  useEffect(() => {
    let active = true;
    fetchGlobalPresence().then((data) => { if (active) setContent(data); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  if (!content?.is_active) return null;
  const stats = [[content.stat_one_value, content.stat_one_label], [content.stat_two_value, content.stat_two_label], [content.stat_three_value, content.stat_three_label], [content.stat_four_value, content.stat_four_label]];

  return <section id="global" className="bg-white px-5 py-10 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]"><div className="mx-auto max-w-[1235px]"><div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#0f5e9d]"><span>{content.eyebrow}</span><span className="h-px w-10 bg-[#0f5e9d]" /><span className="text-[#8a8f93]">{content.section_label}</span></div><div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_245px] lg:items-start lg:gap-8"><div className="min-w-0"><h2 className="max-w-[700px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.7rem,5vw,4.5rem)]">{content.title_line_one}<br />{content.title_line_two}</h2><div className="mt-7 sm:mt-9"><img src={content.map_image} alt="Global shipping routes from India and Vietnam" className="h-auto w-full object-contain" /></div></div><aside className="border-t border-[#58c2d8] pt-4 lg:border-t-0 lg:pt-2"><div className="grid grid-cols-2 gap-x-3 gap-y-2 font-mono text-[9px] uppercase leading-tight text-[#30383d] sm:grid-cols-3 sm:text-[10px] lg:grid-cols-1">{content.locations.map((item) => <div key={item.id ?? `${item.location}-${item.region}`} className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-1"><span className="min-w-0">{item.location}</span><span className="min-w-0 text-[#687076]">{item.region}</span></div>)}</div><div className="mt-5 grid grid-cols-2 border-t border-[#55bfd4] pt-3 text-[#0564a7]">{stats.map(([value, label]) => <div key={label} className="border-b border-[#55bfd4] py-3 first:border-r first:pr-4 odd:pr-4 even:pl-4"><strong className="block text-[29px] font-medium leading-none tracking-[-.06em]">{value}</strong><span className="mt-1 block max-w-[70px] text-[10px] leading-tight text-[#343b40]">{label}</span></div>)}</div></aside></div></div></section>;
}
