export type TechnicalItem = {
  id?: number;
  title: string;
  description: string;
  icon: "lab" | "measure" | "scan" | "document";
  tone: "blue" | "cyan" | "teal" | "slate";
  sort_order: number;
  is_active: boolean;
};

export type TechnicalSectionData = {
  eyebrow: string;
  section_label: string;
  title_line_one: string;
  title_line_two: string;
  description: string;
  is_active: boolean;
  items: TechnicalItem[];
};

export const fallbackTechnical: TechnicalSectionData = {
  eyebrow: "06", section_label: "Technicle", title_line_one: "Proof before", title_line_two: "dispatch", description: "Our in-house technical centre exists so that a claim about a part is always a measurement, never an assurance.", is_active: true,
  items: [
    ["Material Lab", "Melt-flow, density, dielectric and thermal analysis on every incoming resin lot.", "lab", "blue"], ["Metrology", "CMM and optical measurement with full dimensional reports against your drawing.", "measure", "cyan"], ["Integrity Testing", "High-voltage spark testing, holiday detection and hydrostatic proof on linings.", "scan", "teal"], ["Documentation", "Traceable material certificates, PMI records and inspection dossiers per batch.", "document", "slate"],
  ].map(([title, description, icon, tone], sort_order) => ({ title, description, icon: icon as TechnicalItem["icon"], tone: tone as TechnicalItem["tone"], sort_order, is_active: true })),
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchTechnical(): Promise<TechnicalSectionData | null> {
  const response = await fetch(`${apiBaseUrl}/public/technical`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load technical section");
  const payload = await response.json();
  return payload.data as TechnicalSectionData | null;
}
