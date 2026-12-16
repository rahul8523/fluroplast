"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const industries = [
  "Oil & Gas Industry",
  "Medical & Pharmaceuticals",
  "Labware",
  "Irrigation Sanitary Pipe & Fitting",
  "Infrastructure Bridges",
  "Food & Beverage",
  "Electronics & Electrical",
  "Chemical",
  "Automobile",
];

const tabContent = industries.map((industry) => ({
  label: industry,
  title: "Chemical Processing",
  description: "Lined reactors, spools and sealing systems for acid, chlor-alkali and solvent duty.",
  image: "/images/Industries-served/Stainless.png",
}));

export function IndustriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const visibleRef = useRef(false);
  const enteredRef = useRef(false);
  const lastInput = useRef(0);
  const touchStart = useRef<number | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const handleWindowWheel = (event: WheelEvent) => {
      if (!visibleRef.current) return;

      const direction = event.deltaY > 0 ? 1 : -1;
      const current = activeRef.current;
      const canMove = direction > 0 ? current < industries.length - 1 : current > 0;
      if (!canMove) return;

      event.preventDefault();
      const now = Date.now();
      if (now - lastInput.current < 520) return;

      lastInput.current = now;
      const next = Math.min(Math.max(current + direction, 0), industries.length - 1);
      activeRef.current = next;
      setActive(next);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry.isIntersecting && entry.intersectionRatio >= 0.55;
        if (visibleRef.current && !enteredRef.current) {
          enteredRef.current = true;
          activeRef.current = 0;
          setActive(0);
        }
      },
      { threshold: 0.6 },
    );

    window.addEventListener("wheel", handleWindowWheel, { passive: false });
    observer.observe(section);
    return () => {
      window.removeEventListener("wheel", handleWindowWheel);
      observer.disconnect();
    };
  }, []);

  function move(direction: 1 | -1) {
    const next = Math.min(Math.max(activeRef.current + direction, 0), industries.length - 1);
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
    const canMove = direction > 0 ? active < industries.length - 1 : active > 0;
    if (canMove) move(direction);
  }

  function handleTouchMove(event: React.TouchEvent<HTMLElement>) {
    if (touchStart.current === null) return;
    const distance = touchStart.current - (event.touches[0]?.clientY ?? touchStart.current);
    const direction = distance > 0 ? 1 : -1;
    const canMove = direction > 0 ? active < industries.length - 1 : active > 0;
    if (Math.abs(distance) > 24 && canMove) event.preventDefault();
  }

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="bg-white px-5 text-[#111820] sm:px-10 lg:px-0"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="mx-auto flex max-w-[1275px] flex-col justify-start pb-8 pt-12 sm:pb-10 sm:pt-16 lg:pb-10 lg:pt-[72px]">
        <div className="font-mono text-[11px] font-medium uppercase tracking-[.18em] text-[#0f5e9d]">
          <span>03</span>
          <span className="mx-2 inline-block h-px w-10 align-middle bg-[#0f5e9d]" />
          <span>Industries served</span>
        </div>

        <h2 className="mt-8 text-[33px] font-black uppercase leading-[.92] tracking-[-.075em] sm:text-[clamp(2.4rem,4.5vw,4.4rem)]">
          Where our parts go to work
        </h2>

        <div className="mt-12 grid min-h-0 border border-[#d8dce0] lg:grid-cols-[520px_minmax(0,1fr)]">
          <div className="grid content-stretch">
            {industries.map((industry, index) => {
              const isActive = active === index;
              return (
                <button
                  key={industry}
                  type="button"
                  onClick={() => setActive(index)}
                  className={`group flex min-h-11 items-center gap-7 border-b border-[#e3e6e8] px-6 text-left last:border-b-0 transition-colors sm:px-7 ${isActive ? "bg-[#075f9e] text-white" : "bg-white text-[#252a2e] hover:bg-[#eef5f8]"}`}
                  aria-pressed={isActive}
                >
                  <span className={`font-mono text-[11px] tracking-[.12em] ${isActive ? "text-white/80" : "text-[#adb3b8]"}`}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-[16px] font-medium tracking-[-.04em] sm:text-[18px]">{industry}</span>
                  {isActive && <span className="ml-auto h-[3px] w-9 bg-white" />}
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[285px] overflow-hidden bg-[#071a26] sm:min-h-[360px] lg:min-h-0">
            <Image
              src={tabContent[active].image}
              alt={`${tabContent[active].label} industrial application`}
              fill
              sizes="(max-width: 1023px) 100vw, 700px"
              className="object-cover brightness-[.62] saturate-[.7]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061421]/95 via-[#061421]/20 to-transparent" />
            <div className="absolute inset-x-7 bottom-7 max-w-[430px] text-white sm:inset-x-12 sm:bottom-10">
              <p className="font-mono text-[13px] font-medium uppercase tracking-[.16em] text-[#35b8da]">{tabContent[active].title}</p>
              <p className="mt-2 text-[15px] leading-[1.25] text-white/90 sm:text-[17px]">{tabContent[active].description}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
