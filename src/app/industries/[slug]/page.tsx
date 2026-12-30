import type { Metadata } from "next";
import { DynamicIndustryPage } from "@/components/dynamic-industry-page";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  return { title: `${slug.replaceAll("-", " ")} | Fluoroplast Solutions` };
}

export default async function IndustrySlugPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <DynamicIndustryPage slug={slug} />;
}
