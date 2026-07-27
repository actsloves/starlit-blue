import type { MetadataRoute } from "next";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

// 공개 페이지는 색인 허용, 개인/로그인/관리 경로는 차단.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api", "/memorial", "/begin"],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
