import type { MetadataRoute } from "next"
import { SITE_CONFIG } from "@/lib/constants"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // 관리자 페이지(Phase 4) 대비
      disallow: "/admin",
    },
    sitemap: new URL("/sitemap.xml", SITE_CONFIG.url).toString(),
  }
}
