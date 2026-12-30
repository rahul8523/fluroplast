export type ExperienceSectionData = {
  headline_line_one: string;
  headline_line_two: string;
  company_line_one: string;
  company_line_two: string;
  company_line_three: string;
  milestone_line_one: string;
  milestone_line_two: string;
  milestone_line_three: string;
  milestone_line_four: string;
  years_value: string;
  years_suffix: string;
  years_word: string;
  background_image: string;
  is_active: boolean;
};

export const fallbackExperienceSection: ExperienceSectionData = {
  headline_line_one: "Precision in every form",
  headline_line_two: "Performance in every application",
  company_line_one: "Fluoroplast Solutions Pvt. Ltd.",
  company_line_two: "A Global Leader in High-Performance Fluoropolymer Solutions,",
  company_line_three: "Advanced Materials & Engineered Plastics",
  milestone_line_one: "Empowering",
  milestone_line_two: "global industries with",
  milestone_line_three: "high-performance materials",
  milestone_line_four: "for over",
  years_value: "35",
  years_suffix: "+",
  years_word: "Years",
  background_image: "/images/experience-folds.svg",
  is_active: true,
};

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export async function fetchExperienceSection(): Promise<ExperienceSectionData | null> {
  const response = await fetch(`${apiBaseUrl}/public/experience`, { cache: "no-store" });
  if (!response.ok) throw new Error("Unable to load experience section");
  const payload = await response.json();
  return payload.data as ExperienceSectionData | null;
}
