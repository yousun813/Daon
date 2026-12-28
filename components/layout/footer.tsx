import Link from "next/link"
import { FOOTER_ITEMS } from "@/lib/constants"
import { getSiteContent } from "@/lib/data"

export async function Footer() {
  const content = await getSiteContent("footer")
  const email = content["footer.contact.email"] ?? ""

  return (
    <footer className="w-full border-t border-atelier-ink/10 bg-atelier-paper px-6 py-8 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 text-sm text-atelier-ink break-keep md:flex-row md:items-center md:justify-between">
        <p className="flex flex-wrap gap-x-2 gap-y-1">
          <a href={`mailto:${email}`} className="hover:underline">
            {email}
          </a>
          <span aria-hidden="true">·</span>
          <span>{content["footer.contact.instagram"] ?? ""}</span>
          <span aria-hidden="true">·</span>
          <span>{content["footer.contact.address"] ?? ""}</span>
        </p>
        <nav className="flex gap-4">
          {FOOTER_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-atelier-soft transition-colors hover:text-atelier-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
