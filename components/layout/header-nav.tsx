"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Mail } from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavItem } from "@/types"

// 현재 페이지를 진한 알약 모양으로 표시하는 데스크톱 메뉴
export function HeaderNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname()

  return (
    <nav className="flex items-center gap-1 lg:gap-2">
      {items.map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`)

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "items-center gap-1 rounded-full px-4 py-2 text-sm whitespace-nowrap outline-hidden transition-colors focus-visible:ring-3 focus-visible:ring-ring",
              // 강조 항목(제작 문의)은 모바일 메뉴 버튼과 함께 sm부터 보인다
              item.highlight ? "hidden sm:flex" : "hidden md:flex",
              isActive
                ? "bg-atelier-accent font-bold text-atelier-accent-fg"
                : "text-atelier-ink hover:bg-atelier-ink/5"
            )}
          >
            {item.label}
            {item.highlight && <Mail className="size-4" aria-hidden="true" />}
          </Link>
        )
      })}
    </nav>
  )
}
