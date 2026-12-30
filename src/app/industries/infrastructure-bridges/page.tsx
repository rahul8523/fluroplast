import type { Metadata } from "next";
import { DynamicIndustryPage } from "@/components/dynamic-industry-page";

export const metadata: Metadata = {
  title: "Infrastructure / Bridges Industry | Fluoroplast Solutions",
  description: "High-performance fluoropolymer solutions for bridge movement systems and demanding infrastructure environments.",
};

export default function InfrastructureBridgesRoute() {
  return <DynamicIndustryPage slug="infrastructure-bridges" />;
}
