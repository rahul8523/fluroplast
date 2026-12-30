"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { fallbackSiteLayout, fetchSiteLayout, type FooterLink, type SiteLayout } from "@/lib/site-layout";

type SocialName = "facebook" | "instagram" | "linkedin" | "x" | "youtube";
type Country = "india" | "vietnam";

function CountryFlag({ country }: { country: Country }) {
  if (country === "india") {
    return (
      <svg
        viewBox="0 0 20 14"
        className="h-3.5 w-5 shrink-0 rounded-[2px]"
        aria-label="India flag"
        role="img"
      >
        <path fill="#f4a300" d="M0 0h20v4.67H0z" />
        <path fill="#fff" d="M0 4.67h20v4.66H0z" />
        <path fill="#138808" d="M0 9.33h20V14H0z" />
        <circle
          cx="10"
          cy="7"
          r="1.5"
          fill="none"
          stroke="#1a4b9b"
          strokeWidth=".45"
        />
        <circle cx="10" cy="7" r=".35" fill="#1a4b9b" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 20 14"
      className="h-3.5 w-5 shrink-0 rounded-[2px]"
      aria-label="Vietnam flag"
      role="img"
    >
      <rect width="20" height="14" fill="#da251d" />
      <path
        fill="#ffec00"
        d="m10 2.3.95 2.92h3.08l-2.49 1.81.95 2.92L10 8.14 7.51 9.95l.95-2.92-2.49-1.81h3.08L10 2.3Z"
      />
    </svg>
  );
}

type ContactIconName = "location" | "email" | "phone" | "clock";

function ContactIcon({ name }: { name: ContactIconName }) {
  const paths = {
    location: <><path d="M12 21s7-6.1 7-12A7 7 0 1 0 5 9c0 5.9 7 12 7 12Z" /><circle cx="12" cy="9" r="2.2" /></>,
    email: <><rect x="3.5" y="5.5" width="17" height="13" rx="1.5" /><path d="m4 7 8 6 8-6" /></>,
    phone: <path d="M7.1 4.5 9.7 4l2 4.6-1.8 1.5a15.8 15.8 0 0 0 4 4l1.5-1.8 4.6 2-.5 2.6a2 2 0 0 1-2.3 1.6C10.4 17.4 6.6 13.6 5.5 6.8a2 2 0 0 1 1.6-2.3Z" />,
    clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.5 2" /></>,
  };

  return <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-white/55" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function SocialIcon({ label, name, href }: { label: string; name: SocialName; href: string }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eef4f5] text-[11px] font-bold text-[#111] transition hover:bg-cyan hover:text-white"
    >
      <SocialGlyph name={name} />
    </a>
  );
}

function SocialGlyph({ name }: { name: SocialName }) {
  if (name === "facebook")
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 fill-current"
        aria-hidden="true"
      >
        <path d="M13.7 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V4a21 21 0 0 0-2.4-.1c-2.4 0-4 1.5-4 4.1V10H8v3h2.6v8h3.1Z" />
      </svg>
    );
  if (name === "instagram")
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 fill-none stroke-current"
        strokeWidth="2"
        aria-hidden="true"
      >
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.5" />
        <circle
          cx="17.2"
          cy="6.8"
          r=".8"
          className="fill-current stroke-none"
        />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 fill-current"
        aria-hidden="true"
      >
        <path d="M6.1 8.3A1.8 1.8 0 1 0 6.1 4.7a1.8 1.8 0 0 0 0 3.6ZM4.5 9.7h3.2V19H4.5V9.7Zm5.2 0h3v1.3h.1c.4-.8 1.4-1.7 3.1-1.7 3.3 0 3.9 2.2 3.9 5.1V19h-3.2v-4.1c0-1 0-2.4-1.5-2.4s-1.7 1.1-1.7 2.3V19H9.7V9.7Z" />
      </svg>
    );
  if (name === "x")
    return (
      <svg
        viewBox="0 0 24 24"
        className="h-3.5 w-3.5 fill-current"
        aria-hidden="true"
      >
        <path d="M5 4h4.1l3.4 4.6L16.4 4H19l-5.3 6.1L19.5 20h-4.1l-3.8-5.2L6.8 20H4.2l5.7-6.6L5 4Zm3.1 1.7H7.4l7.8 12.6h.8L8.1 5.7Z" />
      </svg>
    );
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3.5 w-3.5 fill-current"
      aria-hidden="true"
    >
      <path d="M20.5 7.2a2.5 2.5 0 0 0-1.8-1.8C17.1 5 12 5 12 5s-5.1 0-6.7.4a2.5 2.5 0 0 0-1.8 1.8C3.1 8.8 3.1 12 3.1 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8c1.6.4 6.7.4 6.7.4s5.1 0 6.7-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10.2 15.1V8.9l5.3 3.1-5.3 3.1Z" />
    </svg>
  );
}

export function SiteFooter() {
  const [footer, setFooter] = useState<SiteLayout["footer"]>(fallbackSiteLayout.footer);

  useEffect(() => {
    let active = true;
    fetchSiteLayout().then((layout) => { if (active) setFooter(layout.footer); }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  return (
    <>
      <footer className="bg-[#111] text-[#eef2f3]">
      <div className="mx-auto max-w-[1235px] px-5 pt-14 sm:px-10 sm:py-16 lg:px-0">
        <div className="grid gap-7 md:grid-cols-[.8fr_1.2fr] md:items-center md:gap-16">
          <div>
            <h2 className="text-xl font-medium tracking-[-.04em] sm:text-2xl">
              {footer.newsletterHeading}
            </h2>
            <p className="mt-1 text-sm text-white/75 sm:text-base">
              {footer.newsletterSubheading}
            </p>
          </div>
          <form className="flex w-full" action="#" method="get">
            <label className="sr-only" htmlFor="footer-email">
              Email address
            </label>
            <input
              id="footer-email"
              type="email"
              required
              placeholder="Enter your email address"
              className="min-w-0 flex-1 border border-[#197bc1] bg-[#f8f8f8] px-4 py-3 text-sm text-[#222] outline-none placeholder:text-[#999] focus:ring-2 focus:ring-cyan"
            />
            <button
              type="submit"
              className="bg-[#075a9c] px-6 py-3 text-sm font-medium transition hover:bg-[#0879bd] sm:min-w-[157px]"
            >
              Subscribe
            </button>
          </form>
        </div>

        <div className="mt-14 border-t border-white/20 pt-10 text-left sm:mt-16 sm:pt-11 sm:text-center">
          <img
            src={footer.logoUrl}
            alt="Fluoroplast Solutions"
            width="315"
            height="76"
            className="mx-0 h-auto w-[245px] sm:mx-auto sm:w-[305px]"
          />
            <p className="mx-0 mt-10 text-[14px] font-normal leading-relaxed text-white/85 sm:mx-auto">
              {footer.description}
          </p>
        </div>

        <div className="mt-12 grid gap-9 text-sm text-white/65 sm:grid-cols-2 lg:mt-11 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-2">
            <p className="flex items-center gap-1.5">
              <CountryFlag country="india" />
              {footer.companyName}
            </p>
            <p className="flex max-w-[270px] gap-2 pt-1 leading-relaxed"><ContactIcon name="location" /><span>{footer.address}</span></p>
            <p className="flex items-center gap-2"><CountryFlag country="vietnam" /><span>{footer.vietnamAddress}</span></p>
            <a className="flex items-center gap-2 transition hover:text-cyan" href={`mailto:${footer.emailPrimary}`}><ContactIcon name="email" /><span>{footer.emailPrimary}</span></a>
            <a className="flex items-center gap-2 transition hover:text-cyan" href={`mailto:${footer.emailSecondary}`}><ContactIcon name="email" /><span>{footer.emailSecondary}</span></a>
            <a className="flex items-center gap-2 transition hover:text-cyan" href={footer.whatsappUrl} target="_blank" rel="noreferrer"><ContactIcon name="phone" /><span>{footer.phone}</span></a>
          </div>
          {footer.sections.map((section) => <FooterLinks key={section.id ?? section.title} links={section.links} />)}
          <div className="space-y-2">
            <p className="text-white font-normal text-base">Official Info</p>
            <p className="flex max-w-[250px] gap-2 leading-relaxed"><ContactIcon name="location" /><span>{footer.companyName}, {footer.address}</span></p>
            <a className="flex items-center gap-2 transition hover:text-cyan" href={`mailto:${footer.emailPrimary}`}><ContactIcon name="email" /><span>{footer.emailPrimary}</span></a>
            <a className="flex items-center gap-2 transition hover:text-cyan" href={`mailto:${footer.emailSecondary}`}><ContactIcon name="email" /><span>{footer.emailSecondary}</span></a>
            <a className="flex items-center gap-2 transition hover:text-cyan" href={footer.whatsappUrl} target="_blank" rel="noreferrer"><ContactIcon name="phone" /><span>{footer.phone}</span></a>
            <p className="flex items-center gap-2"><ContactIcon name="clock" /><span>{footer.businessHours}</span></p>
          </div>
        </div>

        <div className="mt-11 flex flex-col gap-6 border-t border-white/20 pt-8 text-sm text-white/90 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <div className="flex items-center gap-3" aria-label="Social links">
            <SocialIcon label="Facebook" name="facebook" href={footer.social.facebook || "#social"} />
            <SocialIcon label="Instagram" name="instagram" href={footer.social.instagram || "#social"} />
            <SocialIcon label="LinkedIn" name="linkedin" href={footer.social.linkedin || "#social"} />
            <SocialIcon label="X" name="x" href={footer.social.x || "#social"} />
            <SocialIcon label="YouTube" name="youtube" href={footer.social.youtube || "#social"} />
          </div>
        </div>
      </div>
      </footer>
      <a
        href={footer.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Fluoroplast Solutions on WhatsApp"
        className="fixed bottom-5 right-5 z-50 block h-14 w-14 overflow-hidden rounded-full shadow-lg ring-1 ring-black/10 transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
      >
        <Image src="/images/whatsapp.svg" alt="WhatsApp" width={56} height={56} className="h-full w-full object-contain" />
      </a>
    </>
  );
}

function FooterLinks({ links }: { links: FooterLink[] }) {
  return (
    <div className="space-y-2">
      {links.map((link, index) => (
        <a
          key={link.id ?? link.label}
          href={link.url}
          target={link.openNewTab ? "_blank" : undefined}
          rel={link.openNewTab ? "noreferrer" : undefined}
          className={
            index === 0
              ? "block text-white text-base font-normal"
              : "block transition hover:text-cyan"
          }
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}
