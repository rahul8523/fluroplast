export type ProductRangeCard = {
  id?: number;
  title: string;
  image: string;
  description: string;
  bullet_one?: string | null; bullet_two?: string | null; bullet_three?: string | null; bullet_four?: string | null; bullet_five?: string | null;
  position?: string | null;
};

export type ProductRangeContent = {
  eyebrow: string;
  title_line_one: string;
  title_line_two: string;
  description: string;
  index_label: string;
  index_url: string;
  items: ProductRangeCard[];
};

export const fallbackProductRange: ProductRangeContent = {
  eyebrow: "01 — PRODUCT RANGE", title_line_one: "MATERIAL", title_line_two: "DISCIPLINES", description: "Every part is engineered around the chemistry it will meet — not adapted from a catalogue.", index_label: "FULL PRODUCT INDEX", index_url: "#product-index",
  items: [
    { title: "PTFE SOLUTIONS", image: "/images/product-range/PTFE-SOLUTIONS.png", description: "Sheets, rods, tubes, bellows, gaskets and custom machined parts in virgin and filled PTFE grades.", bullet_one: "Virgin / glass / carbon filled", bullet_two: "±10 tolerance", bullet_three: "-200°C to 260°C", bullet_four: "Excellent chemical resistance", bullet_five: "Custom sizes & machined components", position: "left center" },
    { title: "HIGH-PERFORMANCE POLYMERS", image: "/images/product-range/HIGH-PERFORMANCE-POLYMERS.png", description: "PEEK, PFA, PVDF, PEI, PPS, PSU and other engineering polymers for demanding environments.", bullet_one: "Wide range of engineering plastics", bullet_two: "High mechanical strength", bullet_three: "High thermal and chemical stability", bullet_four: "Custom sheets, rods, tubes & parts", bullet_five: "Precision machining support", position: "center center" },
    { title: "ESD AND ANTI-STATIC", image: "/images/product-range/ESD-AND-ANTI-STATIC.png", description: "Static-dissipative and conductive materials for electronics, semiconductor and cleanroom applications.", bullet_one: "ESD / conductive / dissipative grades", bullet_two: "Surface resistance 10⁶ – 10⁹ Ω", bullet_three: "Sheets, rods, tubes & custom parts", bullet_four: "Available in PTFE, PEEK, PEI and more", bullet_five: "Ideal for precision and clean environments", position: "right center" },
    { title: "ENGINEERING PLASTICS", image: "/images/product-range/ENGINEERING-PLASTICS.png", description: "Machined and extruded components in UHMW-PE, Nylon, Acetal (POM), PVC, PP and more.", bullet_one: "UHMW-PE, Nylon, POM, PVC, PP etc.", bullet_two: "High wear and impact resistance", bullet_three: "Food grade and industrial grades", bullet_four: "Sheets, rods, tubes & custom parts", bullet_five: "Cut-to-size and machining services", position: "center bottom" },
  ],
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchProductRange(): Promise<ProductRangeContent> {
  const response = await fetch(`${apiBaseUrl}/public/product-range`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load product range");
  const payload = await response.json();
  return payload.data as ProductRangeContent;
}
