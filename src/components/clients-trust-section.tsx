"use client";

import { useEffect, useState } from "react";
import { fallbackClientTrust, fetchClientTrust, type ClientTrustData } from "@/lib/client-trust";

export function ClientsTrustSection() {
  const [content, setContent] = useState<ClientTrustData | null>(fallbackClientTrust);

  useEffect(() => {
    let active = true;
    fetchClientTrust().then((data) => { if (active) setContent(data); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  if (!content?.is_active) return null;

  return <section id="clients" className="bg-white px-5 py-10 text-[#111820] sm:px-10 sm:py-20 lg:px-0 lg:py-[50px]"><div className="mx-auto max-w-[1235px]"><div className="flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#0f5e9d]"><span>{content.eyebrow}</span><span className="h-px w-10 bg-[#0f5e9d]" /><span className="text-[#8a8f93]">{content.section_label}</span></div><div className="mt-8 grid gap-8 lg:mt-9 lg:grid-cols-[1.35fr_.9fr] lg:items-start lg:gap-20"><h2 className="max-w-[650px] text-[33px] font-black uppercase leading-[.9] tracking-[-.075em] sm:text-[clamp(2.7rem,5vw,4.5rem)]">{content.title_line_one}<br />{content.title_line_two}</h2></div><div className="mt-12 grid overflow-hidden border border-[#dce1e3] sm:mt-14 lg:mt-12 lg:grid-cols-[1.25fr_.85fr]"><div className="grid grid-cols-2 sm:grid-cols-3">{content.logos.map((logo, index) => <div key={logo.id ?? `${logo.name}-${index}`} className="flex min-h-[112px] items-center justify-center border-b border-r border-[#dce1e3] px-4 py-5 sm:min-h-[130px]"><img src={logo.image} alt={logo.name} className="h-auto w-[100%] max-w-[190px] object-contain" /></div>)}</div><aside className="flex min-h-[340px] flex-col justify-between bg-[#075a9c] p-8 text-white sm:p-10 lg:min-h-0"><div><span className="block text-[54px] font-black leading-[.45] text-[#51bdc8]">“</span><p className="mt-5 max-w-[360px] text-[17px] font-medium leading-[1.25]">{content.quote}</p></div><div><p className="text-[15px] font-medium uppercase">{content.quote_author}</p><p className="mt-1 font-mono text-[12px] text-white/75">{content.quote_company}</p></div></aside></div></div></section>;
}
