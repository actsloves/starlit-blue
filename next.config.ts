import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "prisma"],
  experimental: {
    // 사진 업로드(Server Action FormData) — 기본 1MB로는 부족.
    serverActions: { bodySizeLimit: "12mb" },
  },
  images: {
    // 배포 시 사진은 Vercel Blob(원격 URL) — next/image 허용 호스트.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
};

export default nextConfig;
