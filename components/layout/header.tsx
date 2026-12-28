import Link from "next/link"
import { Mail } from "lucide-react"
import { NAV_ITEMS, SITE_CONFIG } from "@/lib/constants"
import { ThemeToggle } from "@/components/layout/theme-toggle"
import { MobileMenu } from "@/components/layout/mobile-menu"
import { Button } from "@/components/ui/button"

const menuItems = NAV_ITEMS.filter((item) => !item.highlight)
const highlightItem = NAV_ITEMS.find((item) => item.highlight)

export function Header() {
  return (
    <header className="relative z-20 w-full">
      <div className="flex h-20 items-center justify-between gap-4 px-6 md:px-10">
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-tight text-atelier-ink md:text-3xl"
        >
          {SITE_CONFIG.name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-atelier-ink transition-opacity hover:opacity-70"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          {highlightItem && (
            <Button
              asChild
              variant="outline"
              className="hidden h-10 rounded-full border-transparent bg-white/80 px-5 text-atelier-ink shadow-sm hover:bg-white dark:bg-white/10 dark:hover:bg-white/20 sm:inline-flex"
            >
              <Link href={highlightItem.href}>
                {highlightItem.label}
                <Mail className="ml-1 size-4" />
              </Link>
            </Button>
          )}
          <MobileMenu items={NAV_ITEMS} />
        </div>
      </div>
    </header>
  )
}
