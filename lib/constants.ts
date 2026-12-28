import type { NavItem, SiteConfig } from "@/types"

// 도메인 확정 전에는 Vercel 운영 도메인을 쓴다 (서버에서만 읽는 값)
function getSiteUrl() {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  return (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")
  )
}

export const SITE_CONFIG: SiteConfig = {
  name: "토이가든",
  description: "작은 손끝에서 시작되는 특별한 인형을 만나보세요. 토이가든",
  url: getSiteUrl(),
}

// 데이터를 읽지 못할 때도 보여줄 연락처 (임시 값)
export const CONTACT_FALLBACK = {
  email: "hello@example.com",
  phone: "010-0000-0000",
  instagram: "인스타그램 준비 중",
  address: "공방 위치 준비 중",
}

export const NAV_ITEMS: NavItem[] = [
  { label: "회사소개", href: "/about" },
  { label: "상품소개", href: "/works" },
  { label: "제작과정", href: "/process" },
  { label: "FAQ", href: "/faq" },
  { label: "제작 문의", href: "/contact", highlight: true },
]

// 푸터에는 연락처와 개인정보처리방침만 표시
export const FOOTER_ITEMS: NavItem[] = [
  { label: "개인정보처리방침", href: "/privacy" },
]

export const STUDIO_CATEGORIES = [
  { key: "bear", label: "솜깅이형 소형 인형" },
  { key: "plush", label: "나만의 봉제인형" },
  { key: "rabbit", label: "브랜드 캐릭터 인형" },
  { key: "star", label: "전시용 대형 조형인형" },
  { key: "flag", label: "막대 인형" },
  { key: "special", label: "기타 특수 인형" },
] as const
