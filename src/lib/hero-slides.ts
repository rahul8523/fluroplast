export type HeroSlide = {
  id?: number;
  eyebrow: string;
  title_line_one: string;
  title_line_two?: string | null;
  description?: string | null;
  background_image?: string | null;
  primary_cta_label?: string | null;
  primary_cta_url?: string | null;
  secondary_cta_label?: string | null;
  secondary_cta_url?: string | null;
  years_value?: string | null;
  years_label?: string | null;
  plants_value?: string | null;
  plants_label?: string | null;
  countries_value?: string | null;
  countries_label?: string | null;
};

export const fallbackHeroSlide: HeroSlide = {
  eyebrow: "Fluoropolymer engineering since 1996",
  title_line_one: "Precision",
  title_line_two: "in every micron",
  description: "High-performance PTFE, fluoropolymer and ESD components engineered for the world’s most demanding process environments.",
  background_image: "/images/bgback.jpeg",
  primary_cta_label: "Explore product range", primary_cta_url: "#products",
  secondary_cta_label: "Inside our plants", secondary_cta_url: "#manufacturing",
  years_value: "35", years_label: "Years of practice", plants_value: "02", plants_label: "Manufacturing plants", countries_value: "24", countries_label: "Countries served",
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchHeroSlides(): Promise<HeroSlide[]> {
  const response = await fetch(`${apiBaseUrl}/public/hero-slides`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load hero slides");
  const payload = await response.json();
  return payload.data as HeroSlide[];
}
