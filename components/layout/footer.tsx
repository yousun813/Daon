import Link from "next/link"
import { FOOTER_ITEMS, SITE_CONFIG } from "@/lib/constants"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="w-full bg-atelier-footer px-6 pt-6 pb-8 md:px-12">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-atelier-ink/10 pt-6 md:flex-row">
        <Link href="/" className="font-display text-xl font-bold text-atelier-ink">
          {SITE_CONFIG.name}
        </Link>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
          {FOOTER_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-atelier-soft transition-colors hover:text-atelier-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="text-xs text-atelier-soft">
          © {currentYear} {SITE_CONFIG.name} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
