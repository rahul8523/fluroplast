export type AboutCard = {
  id?: number;
  number: string;
  title: string;
  image: string;
  description: string;
  sort_order: number;
  is_active: boolean;
};

export type AboutSectionData = {
  eyebrow: string;
  section_label: string;
  title_line_one: string;
  title_line_two: string;
  description: string;
  is_active: boolean;
  items: AboutCard[];
};

export const fallbackAboutSection: AboutSectionData = {
  eyebrow: "02",
  section_label: "About us",
  title_line_one: "We make polymers",
  title_line_two: "behave predictably",
  description: "Fluoroplast Solutions Pvt. Ltd. has spent nearly three decades converting fluoropolymers into components that hold their properties where steel, rubber and plastics fail.",
  is_active: true,
  items: [
    { number: "01", title: "TWO DEDICATED PLANTS", image: "/images/about/dedicated-plants.png", description: "Parallel capacity in India and Vietnam keeps lead times short and supply resilient.", sort_order: 0, is_active: true },
    { number: "02", title: "EVERYTHING IN-HOUSE", image: "/images/about/in-houses.png", description: "Compounding, moulding, sintering, machining and inspection under one roof — no outsourced steps.", sort_order: 1, is_active: true },
    { number: "03", title: "GLOBAL SERVICE", image: "/images/about/global-service.png", description: "Engineers supporting installations across 24 countries, from spec review to on-site commissioning.", sort_order: 2, is_active: true },
  ],
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchAboutSection(): Promise<AboutSectionData | null> {
  const response = await fetch(`${apiBaseUrl}/public/about`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load About section");
  const payload = await response.json();
  return payload.data as AboutSectionData | null;
}
