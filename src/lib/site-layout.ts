export type SiteNavLink = {
  id?: number;
  label: string;
  url: string;
  openNewTab?: boolean;
};

export type FooterLink = SiteNavLink;

export type SiteLayout = {
  header: {
    logoUrl: string;
    links: SiteNavLink[];
    ctaLabel: string;
    ctaUrl: string;
  };
  footer: {
    newsletterHeading: string;
    newsletterSubheading: string;
    logoUrl: string;
    description: string;
    companyName: string;
    address: string;
    vietnamAddress: string;
    emailPrimary: string;
    emailSecondary: string;
    phone: string;
    whatsappUrl: string;
    businessHours: string;
    copyright: string;
    sections: { id?: number; title: string; links: FooterLink[] }[];
    social: Record<string, string>;
  };
};

export const fallbackSiteLayout: SiteLayout = {
  header: {
    logoUrl: "/logo/logo.png",
    links: [
      { label: "Products", url: "#products" },
      { label: "About", url: "#about" },
      { label: "Manufacturing", url: "/manufacturing" },
      { label: "Technical Centre", url: "/technical-centre" },
      { label: "Global", url: "#global" },
    ],
    ctaLabel: "Request a quote",
    ctaUrl: "#quote",
  },
  footer: {
    newsletterHeading: "Industry updates & new material grades",
    newsletterSubheading: "Occasional technical updates — no spam.",
    logoUrl: "/logo/logo.png",
    description: "Advanced fluoropolymer solutions engineered for reliability, precision, and long-term industrial use — manufactured in India & Vietnam.",
    companyName: "Fluoroplast Solutions Pvt. Ltd.",
    address: "(Unit 3), Plot No – D56, Phase 6, Udyog Vihar, Sector 37, Gurugram – 122001",
    vietnamAddress: "Hanoi, Vietnam",
    emailPrimary: "narayan@fluoroplast.in",
    emailSecondary: "info@fluoroplastsolutions.in",
    phone: "+91 9953289335",
    whatsappUrl: "https://wa.me/919953289335",
    businessHours: "Mon–Sat · 9:30 AM – 6:30 PM IST",
    copyright: "© 2026 Fluoroplast Solutions Pvt. Ltd. All Rights Reserved",
    sections: [
      { title: "Products", links: [{ label: "Products", url: "#products" }, { label: "Materials", url: "#materials" }, { label: "Semi-Finished", url: "#semi-finished" }, { label: "Finished Components", url: "#finished-components" }, { label: "Technical Centre", url: "/technical-centre" }] },
      { title: "Company", links: [{ label: "Company", url: "#company" }, { label: "Manufacturing", url: "/manufacturing" }, { label: "Industries", url: "#industries" }, { label: "About Us", url: "#about" }, { label: "Contact", url: "#contact" }] },
    ],
    social: { facebook: "#social", instagram: "#social", linkedin: "#social", x: "#social", youtube: "#social" },
  },
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchSiteLayout(): Promise<SiteLayout> {
  const response = await fetch(`${apiBaseUrl}/public/site-layout`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load site layout");
  const payload = await response.json();
  const data = payload.data;

  return {
    header: {
      logoUrl: data.header.logo_url || fallbackSiteLayout.header.logoUrl,
      links: (data.header.links || []).map((link: { id?: number; label: string; url: string; open_new_tab?: boolean }) => ({ id: link.id, label: link.label, url: link.url, openNewTab: link.open_new_tab })),
      ctaLabel: data.header.cta_label || fallbackSiteLayout.header.ctaLabel,
      ctaUrl: data.header.cta_url || fallbackSiteLayout.header.ctaUrl,
    },
    footer: {
      newsletterHeading: data.footer.newsletter_heading || fallbackSiteLayout.footer.newsletterHeading,
      newsletterSubheading: data.footer.newsletter_subheading || fallbackSiteLayout.footer.newsletterSubheading,
      logoUrl: data.footer.logo_url || fallbackSiteLayout.footer.logoUrl,
      description: data.footer.description || fallbackSiteLayout.footer.description,
      companyName: data.footer.company_name || fallbackSiteLayout.footer.companyName,
      address: data.footer.address || fallbackSiteLayout.footer.address,
      vietnamAddress: data.footer.vietnam_address || fallbackSiteLayout.footer.vietnamAddress,
      emailPrimary: data.footer.email_primary || fallbackSiteLayout.footer.emailPrimary,
      emailSecondary: data.footer.email_secondary || fallbackSiteLayout.footer.emailSecondary,
      phone: data.footer.phone || fallbackSiteLayout.footer.phone,
      whatsappUrl: data.footer.whatsapp_url || fallbackSiteLayout.footer.whatsappUrl,
      businessHours: data.footer.business_hours || fallbackSiteLayout.footer.businessHours,
      copyright: data.footer.copyright || fallbackSiteLayout.footer.copyright,
      sections: (data.footer.sections || []).map((section: { id?: number; title: string; links: { id?: number; label: string; url: string; open_new_tab?: boolean }[] }) => ({ id: section.id, title: section.title, links: (section.links || []).map((link) => ({ id: link.id, label: link.label, url: link.url, openNewTab: link.open_new_tab })) })),
      social: data.footer.social || fallbackSiteLayout.footer.social,
    },
  };
}
