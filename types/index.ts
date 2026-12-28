export type * from "@/types/domain"

export interface NavItem {
  label: string
  href: string
  external?: boolean
  // 헤더에서 강조 버튼으로 표시
  highlight?: boolean
}

export interface SiteConfig {
  name: string
  description: string
  url: string
}
