import Link from "next/link"
import { CONTACT_FALLBACK, FOOTER_ITEMS } from "@/lib/constants"
import { getSiteContent } from "@/lib/data"

export async function Footer() {
  // 푸터는 루트 레이아웃에 있어 error.tsx가 오류를 잡지 못하므로 여기서 상수로 대체한다
  const content: Partial<Awaited<ReturnType<typeof getSiteContent>>> =
    await getSiteContent("footer").catch((error: unknown) => {
      console.error("푸터 문구를 읽지 못했습니다.", error)
      return {}
    })
  const email = content["footer.contact.email"] ?? CONTACT_FALLBACK.email

  return (
    <footer className="w-full border-t border-atelier-ink/10 bg-atelier-paper px-6 py-8 md:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 text-sm text-atelier-ink break-keep md:flex-row md:items-center md:justify-between">
        <p className="flex flex-wrap gap-x-2 gap-y-1">
          <a href={`mailto:${email}`} className="hover:underline">
            {email}
          </a>
          <span aria-hidden="true">·</span>
          <span>
            {content["footer.contact.instagram"] ?? CONTACT_FALLBACK.instagram}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {content["footer.contact.address"] ?? CONTACT_FALLBACK.address}
          </span>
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
