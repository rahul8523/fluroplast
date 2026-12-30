export type HomepageSection = {
  key: string;
  name: string;
  eyebrow?: string | null;
  title?: string | null;
  description?: string | null;
  content?: Record<string, unknown> | null;
  sort_order: number;
  is_active: boolean;
};

export const fallbackHomepageSections: HomepageSection[] = [
  { key: "hero", name: "Hero / top banner", eyebrow: "Fluoropolymer engineering since 1996", title: "Precision|in every micron", description: "High-performance PTFE, fluoropolymer and ESD components engineered for the world’s most demanding process environments.", content: null, sort_order: 0, is_active: true },
  { key: "ticker", name: "Product ticker", content: { items: ["PTFE COMPONENTS", "ESD & CLEANROOM PARTS", "ISOSTATIC MOULDING", "CNC MACHINING", "BELLOWS & EXPANSION JOINTS", "LINED PIPES & FITTINGS", "SEMICONDUCTOR"] }, sort_order: 1, is_active: true },
  ...["product-range", "experience", "about", "industries", "facility", "group", "technical", "global-presence", "clients", "contact"].map((key, index) => ({ key, name: key, sort_order: index + 2, is_active: true })),
];

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchHomepageSections(): Promise<HomepageSection[]> {
  const response = await fetch(`${apiBaseUrl}/public/homepage`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load homepage sections");
  const payload = await response.json();
  return payload.data as HomepageSection[];
}
