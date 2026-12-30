export type GroupCompany = {
  id?: number;
  name: string;
  service: string;
  year: string;
  description: string;
  sort_order: number;
  is_active: boolean;
};

export type GroupSectionData = {
  eyebrow: string;
  section_label: string;
  title_line_one: string;
  title_line_two: string;
  description: string;
  is_active: boolean;
  companies: GroupCompany[];
};

export const fallbackGroup: GroupSectionData = {
  eyebrow: "05", section_label: "Our group", title_line_one: "Four companies,", title_line_two: "one supply chain", description: "From resin compounding to finished precision parts, each entity owns a stage of the process so quality never changes hands with a stranger.", is_active: true,
  companies: [
    ["Bihar Insulation House (India)", "Fluoropolymer components & linings", "1996", "Fluoropolymer components and linings with documented material control from resin to finished part."],
    ["Insulation Solutions (India)", "Resin compounding & filled grades", "2004", "Resin compounding and filled grades are developed with repeatable recipes and controlled inspection."],
    ["Fluoroplast Solutions Pvt. Ltd. (India)", "CNC machining & tooling", "2011", "CNC machining, tooling and precision inspection are coordinated under one manufacturing standard."],
    ["Fluoroplast Solutions Co. Ltd. (Vietnam)", "Vietnam manufacturing & exports", "2019", "Vietnam manufacturing and export support extends the same quality process across global supply routes."],
  ].map(([name, service, year, description], sort_order) => ({ name, service, year, description, sort_order, is_active: true })),
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchGroup(): Promise<GroupSectionData | null> {
  const response = await fetch(`${apiBaseUrl}/public/group`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load group section");
  const payload = await response.json();
  return payload.data as GroupSectionData | null;
}
