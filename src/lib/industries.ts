export type IndustryItem = {
  id?: number;
  number: string;
  label: string;
  title: string;
  description: string;
  image: string;
  sort_order: number;
  is_active: boolean;
};

export type IndustriesSectionData = {
  eyebrow: string;
  section_label: string;
  title: string;
  is_active: boolean;
  items: IndustryItem[];
};

export const fallbackIndustries: IndustriesSectionData = {
  eyebrow: "03",
  section_label: "Industries served",
  title: "Where our parts go to work",
  is_active: true,
  items: [
    ["01", "Oil & Gas Industry"], ["02", "Medical & Pharmaceuticals"], ["03", "Labware"], ["04", "Irrigation Sanitary Pipe & Fitting"], ["05", "Infrastructure Bridges"], ["06", "Food & Beverage"], ["07", "Electronics & Electrical"], ["08", "Chemical"], ["09", "Automobile"],
  ].map(([number, label], sort_order) => ({ number, label, title: "Chemical Processing", description: "Lined reactors, spools and sealing systems for acid, chlor-alkali and solvent duty.", image: "/images/Industries-served/Stainless.png", sort_order, is_active: true })),
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchIndustries(): Promise<IndustriesSectionData | null> {
  const response = await fetch(`${apiBaseUrl}/public/industries`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load industries section");
  const payload = await response.json();
  return payload.data as IndustriesSectionData | null;
}
