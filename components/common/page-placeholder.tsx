import Link from "next/link"
import type { NavItem } from "@/types"

interface PagePlaceholderProps {
  title: string
  description?: string
  // 페이지 구현 전까지 이동을 확인하기 위한 임시 링크
  links?: NavItem[]
  children?: React.ReactNode
}

// 구현 예정 페이지의 공용 자리표시
export function PagePlaceholder({
  title,
  description = "준비 중입니다.",
  links,
  children,
}: PagePlaceholderProps) {
  return (
    <section className="container mx-auto max-w-4xl px-4 py-16 md:py-24">
      <h1 className="mb-4 font-display text-3xl font-bold md:text-4xl">
        {title}
      </h1>
      <p className="text-atelier-soft">{description}</p>
      {links && (
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="underline underline-offset-4 hover:opacity-70"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
      {children}
    </section>
  )
}
