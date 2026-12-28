import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    // Storage 공개 버킷의 이미지만 next/image 최적화를 허용한다
    remotePatterns: supabaseUrl
      ? [new URL("/storage/v1/object/public/images/**", supabaseUrl)]
      : [],
  },
};

export default nextConfig;
