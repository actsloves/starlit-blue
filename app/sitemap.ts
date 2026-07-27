import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// 공개 정적 페이지만. 개인 메모리얼(/memorial/*)은 공유 링크 전용이라 제외.
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/enter", "/terms", "/privacy"];
  return routes.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.5,
  }));
}
