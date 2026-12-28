import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { cn } from "@/lib/utils"

interface BackLinkProps {
  href?: string
  label?: string
  className?: string
}

// 상위 목록으로 돌아가는 링크 (기본값: 상품소개의 전체 카테고리)
export function BackLink({
  href = "/works",
  label = "전체 카테고리",
  className,
}: BackLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1 rounded-md py-1 text-sm text-atelier-soft outline-hidden transition-colors hover:text-atelier-ink focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {label}
    </Link>
  )
}
