export type ContactData = { eyebrow: string; section_label: string; title: string; description: string; email_label: string; email_url: string; phone_label: string; phone_url: string; is_active: boolean };

export const fallbackContact: ContactData = { eyebrow: "09", section_label: "Get in touch", title: "Send us the drawing", description: "Share a drawing, a spec sheet or just the chemistry and temperature. Our engineers respond with a material recommendation within two working days.", email_label: "Email our team", email_url: "mailto:info@fluoroplastsolutions.in", phone_label: "+91 99532 89335", phone_url: "tel:+919953289335", is_active: true };

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");
export async function fetchContact(): Promise<ContactData | null> { const response = await fetch(`${apiBaseUrl}/public/contact`, { cache: "no-store" }); if (!response.ok) throw new Error("Unable to load contact section"); const payload = await response.json(); return payload.data as ContactData | null; }
