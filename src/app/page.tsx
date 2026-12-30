"use client";

import { Fragment, useEffect, useState } from "react";
import { HeroSlider } from "@/components/hero-slider";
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
import { fallbackHomepageSections, fetchHomepageSections, type HomepageSection } from "@/lib/homepage";

export default function Home() {
  const [sections, setSections] = useState<HomepageSection[]>(fallbackHomepageSections);

  useEffect(() => {
    let active = true;
    fetchHomepageSections().then((data) => { if (active) setSections(data); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  const isActive = (key: string) => Boolean(sections.find((section) => section.key === key));
  const ticker = sections.find((section) => section.key === "ticker");
  const fallbackTicker = fallbackHomepageSections.find((section) => section.key === "ticker");
  const tickerItems = Array.isArray(ticker?.content?.items) ? ticker.content.items.filter((item): item is string => typeof item === "string") : ((fallbackTicker?.content?.items as string[]) ?? []);
  const orderedBodySections = sections.filter((section) => !["hero", "ticker"].includes(section.key)).sort((a, b) => a.sort_order - b.sort_order);

  const renderBodySection = (section: HomepageSection) => {
    switch (section.key) {
      case "product-range": return <ProductRange key={section.key} />;
      case "experience": return <ExperienceSection key={section.key} />;
      case "about": return <Fragment key={section.key}><AboutSection /><div className="bg-white px-5 sm:px-10 lg:px-0" aria-hidden="true"><div className="mx-auto max-w-[1325px] border-t border-[#e5e7e9]" /></div></Fragment>;
      case "industries": return <IndustriesSection key={section.key} />;
      case "facility": return <FacilitySection key={section.key} />;
      case "group": return <GroupSection key={section.key} />;
      case "technical": return <TechnicalSection key={section.key} />;
      case "global-presence": return <GlobalPresenceSection key={section.key} />;
      case "clients": return <ClientsTrustSection key={section.key} />;
      case "contact": return <ContactSection key={section.key} />;
      default: return null;
    }
  };

  return <><>{isActive("hero") && <HeroSlider tickerItems={tickerItems} />}</>{orderedBodySections.map(renderBodySection)}<SiteFooter /></>;
}
