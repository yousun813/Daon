import type { Metadata } from "next"
import { SITE_CONFIG } from "@/lib/constants"

const DEFAULT_OG_IMAGE = "/og-default.png"

interface PageMetadataOptions {
  // 없으면 루트의 기본 제목(사이트 이름)을 사용한다
  title?: string
  description: string
  path: string
  image?: string | null
}

// openGraph는 하위 세그먼트가 통째로 덮어쓰므로 페이지마다 모든 필드를 채운다
export function createPageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadataOptions): Metadata {
  const shareTitle = title ? `${title} | ${SITE_CONFIG.name}` : SITE_CONFIG.name
  const images = [image || DEFAULT_OG_IMAGE]

  return {
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_CONFIG.name,
      title: shareTitle,
      description,
      url: path,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images,
    },
  }
}
