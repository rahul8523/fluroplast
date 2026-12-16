import Image from "next/image";

const productLinks = [
  "Products",
  "Materials",
  "Semi-Finished",
  "Finished Components",
  "Technical Centre",
];
const companyLinks = [
  "Company",
  "Manufacturing",
  "Industries",
  "About Us",
  "Contact",
];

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

function SocialIcon({ label, name }: { label: string; name: SocialName }) {
  return (
    <a
      href="#social"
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
  return (
    <footer className="bg-[#111] text-[#eef2f3]">
      <div className="mx-auto max-w-[1155px] px-5 pt-14 sm:px-10 sm:py-16 lg:px-0">
        <div className="grid gap-7 md:grid-cols-[.8fr_1.2fr] md:items-center md:gap-16">
          <div>
            <h2 className="text-xl font-medium tracking-[-.04em] sm:text-2xl">
              Industry updates &amp; new material grades
            </h2>
            <p className="mt-1 text-sm text-white/75 sm:text-base">
              Occasional technical updates &mdash; no spam.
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
          <Image
            src="/logo/logo.png"
            alt="Fluoroplast Solutions"
            width={315}
            height={76}
            className="mx-0 h-auto w-[245px] sm:mx-auto sm:w-[305px]"
          />
            <p className="mx-0 mt-10 text-[14px] font-normal leading-relaxed text-white/85 sm:mx-auto">
            Advanced fluoropolymer solutions engineered for reliability,
            precision, and long-term industrial use &mdash; manufactured in
            India &amp; Vietnam.
          </p>
        </div>

        <div className="mt-12 grid gap-9 text-sm text-white/65 sm:grid-cols-2 lg:mt-11 lg:grid-cols-4 lg:gap-8">
          <div className="space-y-2">
            <p className="flex items-center gap-1.5">
              <CountryFlag country="india" />
              Fluoroplast Solutions Pvt. Ltd.
            </p>
            <p className="max-w-[270px] pt-1 leading-relaxed">(Unit 3), Plot No &ndash; D56, Phase 6, Udyog Vihar, Sector 37, Gurugram &ndash; 122001</p>
            <a className="block transition hover:text-cyan" href="mailto:narayan@fluoroplast.in">narayan@fluoroplast.in</a>
            <a className="block transition hover:text-cyan" href="mailto:info@fluoroplastsolutions.in">info@fluoroplastsolutions.in</a>
            <a className="block transition hover:text-cyan" href="tel:+919953289335">+91 9953289335</a>
          </div>
          <FooterLinks links={productLinks} />
          <FooterLinks links={companyLinks} />
          <div className="space-y-2">
            <p className="text-white font-normal text-base">Official Info</p>
            <p className="max-w-[250px] leading-relaxed">Fluoroplast Solutions Pvt. Ltd., (Unit 3), Plot No &ndash; D56, Phase 6, Udyog Vihar, Sector 37, Gurugram &ndash; 122001</p>
            <a className="block transition hover:text-cyan" href="mailto:narayan@fluoroplast.in">narayan@fluoroplast.in</a>
            <a className="block transition hover:text-cyan" href="mailto:info@fluoroplastsolutions.in">info@fluoroplastsolutions.in</a>
            <a className="block transition hover:text-cyan" href="tel:+919953289335">+91 9953289335</a>
            <p>Mon&ndash;Sat &middot; 9:30 AM &ndash; 6:30 PM IST</p>
          </div>
        </div>

        <div className="mt-11 flex flex-col gap-6 border-t border-white/20 pt-8 text-sm text-white/90 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Fluoroplast Solutions Pvt. Ltd. All Rights Reserved</p>
          <div className="flex items-center gap-3" aria-label="Social links">
            <SocialIcon label="Facebook" name="facebook" />
            <SocialIcon label="Instagram" name="instagram" />
            <SocialIcon label="LinkedIn" name="linkedin" />
            <SocialIcon label="X" name="x" />
            <SocialIcon label="YouTube" name="youtube" />
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ links }: { links: string[] }) {
  return (
    <div className="space-y-2">
      {links.map((link, index) => (
        <a
          key={link}
          href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
          className={
            index === 0
              ? "block text-white text-base font-normal"
              : "block transition hover:text-cyan"
          }
        >
          {link}
        </a>
      ))}
    </div>
  );
}
