"use client";

import { useEffect, useState } from "react";
import { InfrastructureBridgesPage } from "@/components/infrastructure-bridges-page";

const apiBaseUrl = process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === "production" ? "https://fluroplast.mockup4clients.com/api" : "http://127.0.0.1:8000/api");

export function DynamicIndustryPage({ slug }: { slug: string }) {
  const [page, setPage] = useState<{ name?: string; content?: Record<string, any> }>();

  useEffect(() => {
    let active = true;
    fetch(`${apiBaseUrl}/public/industry-pages/${encodeURIComponent(slug)}`, { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((payload) => { if (active && payload?.data) setPage(payload.data); })
      .catch(() => undefined);
    return () => { active = false; };
  }, [slug]);

  return <InfrastructureBridgesPage page={page} />;
}
