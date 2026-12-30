export type ClientLogo = { id?: number; name: string; image: string; sort_order: number; is_active: boolean };
export type ClientTrustData = { eyebrow: string; section_label: string; title_line_one: string; title_line_two: string; quote: string; quote_author: string; quote_company: string; is_active: boolean; logos: ClientLogo[] };

export const fallbackClientTrust: ClientTrustData = {
  eyebrow: "08", section_label: "Clients & trust", title_line_one: "Specified by", title_line_two: "process engineers", quote: "Their lined spools have been in continuous chlor-alkali service for six years without a single failure. The inspection documentation alone puts them ahead of every alternative we evaluated.", quote_author: "Head of Maintenance", quote_company: "Speciality chemicals manufacturer, Gujarat", is_active: true,
  logos: [["PTFE-MART", "/images/clients/ptfe-mart.svg"], ["PTFEON", "/images/clients/ptfeon.svg"], ["Fluon PFA", "/images/clients/fluon-pfa.svg"], ["PTFEON", "/images/clients/ptfeon.svg"], ["Fluon PFA", "/images/clients/fluon-pfa.svg"], ["PTFE-MART", "/images/clients/ptfe-mart.svg"], ["Fluon PFA", "/images/clients/fluon-pfa.svg"], ["PTFE-MART", "/images/clients/ptfe-mart.svg"], ["PTFEON", "/images/clients/ptfeon.svg"]].map(([name, image], sort_order) => ({ name, image, sort_order, is_active: true })),
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");
export async function fetchClientTrust(): Promise<ClientTrustData | null> { const response = await fetch(`${apiBaseUrl}/public/client-trust`, { cache: "no-store" }); if (!response.ok) throw new Error("Unable to load clients & trust"); const payload = await response.json(); return payload.data as ClientTrustData | null; }
