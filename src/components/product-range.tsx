"use client";

import { useEffect, useState } from "react";
import { fallbackProductRange, fetchProductRange, type ProductRangeContent } from "@/lib/product-range";

export function ProductRange() {
  const [content, setContent] = useState<ProductRangeContent>(fallbackProductRange);

  useEffect(() => {
    let active = true;
    fetchProductRange().then((data) => { if (active && data) setContent(data); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  return <section id="products" className="bg-white px-5 pb-16 pt-5 text-[#111820] sm:px-10 sm:pb-20 sm:pt-8 lg:px-0">
    <div className="mx-auto max-w-[1212px]">
      <div className="grid items-end gap-8 pb-8 lg:px-5 lg:grid-cols-[450px_360px_1fr] lg:gap-24">
        <div><p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[.18em] text-[#0879bd]">{content.eyebrow}</p><h2 className="mt-6 max-w-[440px] text-[33px] font-black leading-[.86] tracking-[-.07em] sm:text-[clamp(3.1rem,4.5vw,3.7rem)]">{content.title_line_one}<br />{content.title_line_two}</h2></div>
        <p className="max-w-[360px] text-[16px] leading-[1.35] text-[#333b43]">{content.description}</p>
        <a href={content.index_url} className="justify-self-start border-b-2 border-[#0879bd] pb-1 text-[12px] font-medium uppercase tracking-[.08em] text-[#17212a] lg:justify-self-end">{content.index_label}</a>
      </div>
      <div className="grid gap-y-5 border-l border-t border-[#d8dde0] sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0">
        {content.items.map((product) => <article key={product.id ?? product.title} className="border-b border-r border-[#d8dde0] bg-white"><div className="relative h-[220px] overflow-hidden bg-[#1d252b] sm:h-[245px] lg:h-[265px]"><img src={product.image} alt={product.title} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: product.position || "center center" }} /></div><div className="p-6"><h3 className="text-[16px] font-black leading-[1.05] tracking-[-.035em]">{product.title}</h3><p className="mt-3 text-[14px] leading-[1.35] text-[#59616a]">{product.description}</p><div className="my-3 h-px bg-[#d8dde0]" /><ul className="space-y-1.5 text-[12px] font-light leading-[1.25] text-[#59616a]">{[product.bullet_one, product.bullet_two, product.bullet_three, product.bullet_four, product.bullet_five].filter(Boolean).map((bullet) => <li key={bullet} className="flex gap-2"><span className="text-[#0879bd]">•</span><span className="font-light">{bullet}</span></li>)}</ul></div></article>)}
      </div>
    </div>
  </section>;
}
