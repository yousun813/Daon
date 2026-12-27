import type { NavItem, SiteConfig } from "@/types"

export const SITE_CONFIG: SiteConfig = {
  name: "little atelier.",
  description: "작은 손끝에서 시작되는 특별한 인형을 만나보세요. 리틀아틀리에",
  url: "https://example.com",
}

export const NAV_ITEMS: NavItem[] = [
  { label: "작품소개", href: "#studio" },
  { label: "포트폴리오", href: "#portfolio" },
  { label: "맞춤제작", href: "#custom" },
  { label: "문의", href: "/contact" },
]

export const STUDIO_CATEGORIES = [
  { key: "bear", label: "봉제인형" },
  { key: "rabbit", label: "캐릭터 인형" },
  { key: "star", label: "대형 조형물" },
  { key: "flag", label: "막대 인형" },
] as const
