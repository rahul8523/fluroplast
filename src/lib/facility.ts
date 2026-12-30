export type FacilityItem = {
  id?: number;
  label: string;
  name: string;
  detail: string;
  image: string;
  tone: "blue" | "cyan";
  metric_one_label: string;
  metric_one_value: string;
  metric_two_label: string;
  metric_two_value: string;
  metric_three_label: string;
  metric_three_value: string;
  metric_four_label: string;
  metric_four_value: string;
  sort_order: number;
  is_active: boolean;
};

export type FacilitySectionData = {
  eyebrow: string;
  section_label: string;
  title_line_one: string;
  title_line_two: string;
  description: string;
  is_active: boolean;
  items: FacilityItem[];
};

export const fallbackFacility: FacilitySectionData = {
  eyebrow: "04", section_label: "Manufacturing facility", title_line_one: "Two plants,", title_line_two: "one standard", description: "Duplicated process capability across India and Vietnam means the same specification, the same inspection protocol, whichever plant builds your part.", is_active: true,
  items: [
    { label: "Plant 01", name: "Kharkoda, India", detail: "Primary manufacturing & machining", image: "/images/manufacturing-facility/plant-01.png", tone: "blue", metric_one_label: "Built-up area", metric_one_value: "68,000 sq ft", metric_two_label: "Isostatic presses", metric_two_value: "06", metric_three_label: "CNC centres", metric_three_value: "22", metric_four_label: "Certification", metric_four_value: "ISO 9001:2015", sort_order: 0, is_active: true },
    { label: "Plant 02", name: "Hanoi, Vietnam", detail: "Export moulding & cleanroom assembly", image: "/images/manufacturing-facility/plant-02.png", tone: "cyan", metric_one_label: "Built-up area", metric_one_value: "41,000 sq ft", metric_two_label: "Sintering ovens", metric_two_value: "09", metric_three_label: "Cleanroom", metric_three_value: "Class 1000", metric_four_label: "Certification", metric_four_value: "ISO 14001", sort_order: 1, is_active: true },
  ],
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchFacility(): Promise<FacilitySectionData | null> {
  const response = await fetch(`${apiBaseUrl}/public/facility`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load manufacturing facility");
  const payload = await response.json();
  return payload.data as FacilitySectionData | null;
}
