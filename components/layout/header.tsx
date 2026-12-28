import Link from "next/link"
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants"
import { HeaderNav } from "@/components/layout/header-nav"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { MobileMenu } from "@/components/layout/mobile-menu"

export function Header() {
  return (
    <header className="relative z-20 w-full bg-atelier-paper">
      {/* 전체 높이 5rem은 홈 첫 화면 높이 계산에 쓰인다 */}
      <div className="flex h-20 items-center px-2">
        <div className="flex h-16 w-full items-center justify-between gap-2 rounded-full bg-atelier-bar px-4 md:px-6">
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-tight whitespace-nowrap text-atelier-ink"
          >
            {SITE_CONFIG.name}
          </Link>

          <div className="flex items-center gap-1">
            <HeaderNav items={NAV_ITEMS} />
            <ThemeToggle />
            <MobileMenu items={NAV_ITEMS} />
          </div>
        </div>
      </div>
    </header>
  )
}
