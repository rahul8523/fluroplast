"use client";

import { useEffect, useState } from "react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { fallbackSiteLayout, fetchSiteLayout, type SiteLayout } from "@/lib/site-layout";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [header, setHeader] = useState<SiteLayout["header"]>(fallbackSiteLayout.header);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let active = true;
    fetchSiteLayout().then((layout) => { if (active) setHeader(layout.header); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-30 border-b border-white/10 px-5 py-4 backdrop-blur-[2px] transition-colors duration-300 sm:px-10 lg:px-0 ${scrolled ? "bg-[#111]/95" : "bg-slate-950/10"}`}>
        <div className="mx-auto flex max-w-[1235px] items-center justify-between">
          <a href="/" className="flex items-center gap-3" aria-label="Fluoroplast Solutions home">
            <img src={header.logoUrl} alt="Fluoroplast Solutions" width={339} height={62} fetchPriority="high" className="h-auto w-[190px] sm:w-[255px]" />
          </a>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
            {header.links.map((link) => <a key={link.id ?? link.label} href={link.url} target={link.openNewTab ? "_blank" : undefined} rel={link.openNewTab ? "noreferrer" : undefined} className="text-[11px] font-semibold uppercase tracking-[.14em] text-white/90 transition hover:text-cyan">{link.label}</a>)}
          </nav>
          <a href={header.ctaUrl} className="hidden h-9 w-[156px] items-center justify-center border border-white/60 text-[11px] font-semibold uppercase tracking-[.12em] transition hover:border-cyan hover:bg-cyan/20 sm:flex">{header.ctaLabel}</a>
          <button type="button" onClick={() => setOpen(true)} className="rounded border border-white/30 p-2 lg:hidden" aria-label="Open menu"><Bars3Icon className="h-6 w-6" /></button>
        </div>
      </header>
      <div className={`fixed inset-0 z-50 bg-black/60 transition-opacity duration-300 lg:hidden ${open ? "visible opacity-100" : "pointer-events-none invisible opacity-0"}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className={`fixed bottom-0 left-0 top-0 z-[60] w-[min(85vw,360px)] bg-[#071521] px-7 py-6 shadow-2xl transition-transform duration-300 ease-out lg:hidden ${open ? "translate-x-0" : "-translate-x-full"}`} aria-label="Mobile navigation">
        <div className="flex items-center justify-between border-b border-white/10 pb-6"><span className="text-sm font-bold tracking-wide">FLUOROPLAST<span className="text-cyan">.</span></span><button onClick={() => setOpen(false)} aria-label="Close menu"><XMarkIcon className="h-7 w-7 text-white/70" /></button></div>
        <nav className="mt-10 flex flex-col gap-7">{header.links.map((link) => <a onClick={() => setOpen(false)} key={link.id ?? link.label} href={link.url} target={link.openNewTab ? "_blank" : undefined} rel={link.openNewTab ? "noreferrer" : undefined} className="text-sm font-semibold uppercase tracking-[.18em] text-white/90">{link.label}</a>)}</nav>
        <a href={header.ctaUrl} onClick={() => setOpen(false)} className="mt-12 block border border-cyan px-5 py-4 text-center text-xs font-semibold uppercase tracking-widest text-cyan">{header.ctaLabel}</a>
      </aside>
    </>
  );
}
