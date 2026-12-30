export type GlobalLocation = { id?: number; location: string; region: string; sort_order: number; is_active: boolean };
export type GlobalPresenceData = { eyebrow: string; section_label: string; title_line_one: string; title_line_two: string; map_image: string; stat_one_value: string; stat_one_label: string; stat_two_value: string; stat_two_label: string; stat_three_value: string; stat_three_label: string; stat_four_value: string; stat_four_label: string; is_active: boolean; locations: GlobalLocation[] };

export const fallbackGlobalPresence: GlobalPresenceData = {
  eyebrow: "07", section_label: "Global presence", title_line_one: "Shipped from two", title_line_two: "plants, everywhere", map_image: "/images/global-presence/world-routes.png", stat_one_value: "24", stat_one_label: "Countries served", stat_two_value: "07", stat_two_label: "Support hubs", stat_three_value: "310+", stat_three_label: "Active clients", stat_four_value: "98.4%", stat_four_label: "On-time dispatch", is_active: true,
  locations: [["Ahmedabad", "HQ & Plant I"], ["Binh Duong", "Plant II"], ["USA", "North America"], ["Canada", "North America"], ["UAE (Dubai)", "Middle East"], ["Saudi Arabia", "Middle East"], ["Jordan", "Middle East"], ["Qatar", "Middle East"], ["Oman", "Middle East"], ["Germany", "Europe"], ["Italy", "Europe"], ["China", "Asia"], ["South Korea", "Asia"], ["Japan", "Asia"], ["Thailand", "Asia"], ["Malaysia", "Asia"], ["Singapore", "Asia"], ["Indonesia", "Asia"]].map(([location, region], sort_order) => ({ location, region, sort_order, is_active: true })),
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
export async function fetchGlobalPresence(): Promise<GlobalPresenceData | null> { const response = await fetch(`${apiBaseUrl}/public/global-presence`, { cache: "no-store" }); if (!response.ok) throw new Error("Unable to load global presence"); const payload = await response.json(); return payload.data as GlobalPresenceData | null; }
