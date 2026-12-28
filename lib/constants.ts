import type { NavItem, SiteConfig } from "@/types"

export const SITE_CONFIG: SiteConfig = {
  name: "토이가든",
  description: "작은 손끝에서 시작되는 특별한 인형을 만나보세요. 토이가든",
  url: "https://example.com",
}

export const NAV_ITEMS: NavItem[] = [
  { label: "회사소개", href: "/about" },
  { label: "상품소개", href: "/works" },
  { label: "제작과정", href: "/process" },
  { label: "제작 문의", href: "/contact", highlight: true },
]

// 푸터는 헤더 메뉴에 개인정보처리방침을 더해 표시
export const FOOTER_ITEMS: NavItem[] = [
  ...NAV_ITEMS,
  { label: "개인정보처리방침", href: "/privacy" },
]

export const STUDIO_CATEGORIES = [
  { key: "bear", label: "봉제인형" },
  { key: "rabbit", label: "캐릭터 인형" },
  { key: "star", label: "대형 조형물" },
  { key: "flag", label: "막대 인형" },
] as const
