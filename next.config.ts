import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export', // 빌드 시 순수 HTML/CSS/JS가 담긴 out/ 폴더 생성
  trailingSlash: true, // GitHub Pages에서 서브 경로(/prepayment/) 새로고침 시 404 방지
  images: {
    unoptimized: true, // 정적 배포 시 Next.js 이미지 최적화 서버 비활성화 (필수)
  },
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
