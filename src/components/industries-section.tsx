"use client";

import { useEffect, useRef, useState } from "react";
import { fallbackIndustries, fetchIndustries, type IndustriesSectionData } from "@/lib/industries";

export function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [content, setContent] = useState<IndustriesSectionData | null>(fallbackIndustries);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const visibleRef = useRef(false);
  const enteredRef = useRef(false);
  const lastInput = useRef(0);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchIndustries().then((data) => { if (mounted) setContent(data); }).catch(() => undefined);
    return () => { mounted = false; };
  }, []);

  const items = content?.items ?? [];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !items.length) return;

    const handleWindowWheel = (event: WheelEvent) => {
      if (!visibleRef.current) return;
      const direction = event.deltaY > 0 ? 1 : -1;
      const current = activeRef.current;
      const canMove = direction > 0 ? current < items.length - 1 : current > 0;
      if (!canMove) return;

      event.preventDefault();
      const now = Date.now();
      if (now - lastInput.current < 520) return;
      lastInput.current = now;
      const next = Math.min(Math.max(current + direction, 0), items.length - 1);
      activeRef.current = next;
      setActive(next);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.55;
      if (visibleRef.current && !enteredRef.current) {
        enteredRef.current = true;
        activeRef.current = 0;
        setActive(0);
      }
    }, { threshold: 0.6 });

    window.addEventListener("wheel", handleWindowWheel, { passive: false });
    observer.observe(section);
    return () => {
      window.removeEventListener("wheel", handleWindowWheel);
      observer.disconnect();
    };
  }, [items.length]);

  function move(direction: 1 | -1) {
    const next = Math.min(Math.max(activeRef.current + direction, 0), items.length - 1);
    activeRef.current = next;
    setActive(next);
  }

  function handleTouchStart(event: React.TouchEvent<HTMLElement>) {
    touchStart.current = event.touches[0]?.clientY ?? null;
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLElement>) {
    if (touchStart.current === null) return;
    const distance = touchStart.current - (event.changedTouches[0]?.clientY ?? touchStart.current);
    touchStart.current = null;
    if (Math.abs(distance) < 42) return;
    const direction = distance > 0 ? 1 : -1;
    const canMove = direction > 0 ? active < items.length - 1 : active > 0;
    if (canMove) move(direction);
  }

  function handleTouchMove(event: React.TouchEvent<HTMLElement>) {
    if (touchStart.current === null) return;
    const distance = touchStart.current - (event.touches[0]?.clientY ?? touchStart.current);
    const direction = distance > 0 ? 1 : -1;
    const canMove = direction > 0 ? active < items.length - 1 : active > 0;
    if (Math.abs(distance) > 24 && canMove) event.preventDefault();
  }

  if (!content?.is_active || !items.length) return null;
  const selected = items[Math.min(active, items.length - 1)];

  return (
    <section ref={sectionRef} id="industries" className="bg-white px-5 text-[#111820] sm:px-10 lg:px-0" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
      <div className="mx-auto flex max-w-[1275px] flex-col justify-start pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pb-10 lg:pt-[72px]">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#0f5e9d]"><span>{content.eyebrow}</span><span className="mx-2 inline-block h-px w-10 align-middle bg-[#0f5e9d]" /><span>{content.section_label}</span></div>
        <h2 className="mt-8 text-[33px] font-black uppercase leading-[.92] tracking-[-.075em] sm:text-[clamp(2.4rem,4.5vw,4.4rem)]">{content.title}</h2>
        <div className="mt-12 grid min-h-0 border border-[#d8dce0] lg:grid-cols-[520px_minmax(0,1fr)]">
          <div className="grid content-stretch">
            {items.map((industry, index) => {
              const isActive = active === index;
              return <button key={industry.id ?? `${industry.number}-${industry.label}`} type="button" onClick={() => { activeRef.current = index; setActive(index); }} className={`group flex min-h-11 items-center gap-7 border-b border-[#e3e6e8] px-6 text-left last:border-b-0 transition-colors sm:px-7 ${isActive ? "bg-[#075f9e] text-white" : "bg-white text-[#252a2e] hover:bg-[#eef5f8]"}`} aria-pressed={isActive}><span className={`font-mono text-[11px] tracking-[.12em] ${isActive ? "text-white/80" : "text-[#adb3b8]"}`}>{industry.number}</span><span className="text-[16px] font-medium tracking-[-.04em] sm:text-[18px]">{industry.label}</span>{isActive && <span className="ml-auto h-[3px] w-9 bg-white" />}</button>;
            })}
          </div>
          <div className="relative min-h-[285px] overflow-hidden bg-[#071a26] sm:min-h-[360px] lg:min-h-0">
            <img src={selected.image} alt={`${selected.label} industrial application`} className="absolute inset-0 h-full w-full object-cover brightness-[.62] saturate-[.7]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061421]/95 via-[#061421]/20 to-transparent" />
            <div className="absolute inset-x-7 bottom-7 max-w-[430px] text-white sm:inset-x-12 sm:bottom-10"><p className="font-mono text-[13px] font-medium uppercase tracking-[.16em] text-[#35b8da]">{selected.title}</p><p className="mt-2 text-[15px] leading-[1.25] text-white/90 sm:text-[17px]">{selected.description}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}
