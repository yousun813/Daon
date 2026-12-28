import Link from "next/link"
import { Button } from "@/components/ui/button"
import type { CustomerType } from "@/lib/enums"
import { cn } from "@/lib/utils"

interface CtaBannerProps {
  title?: string
  description?: string
  buttonLabel?: string
  // 지정하면 문의 폼의 고객 유형을 ?type= 으로 미리 선택한다
  type?: CustomerType
  className?: string
}

// 페이지 하단의 제작 문의 안내
export function CtaBanner({
  title = "원하는 인형이 있으신가요?",
  description = "아이디어만 있어도 괜찮아요. 편하게 문의해 주세요.",
  buttonLabel = "제작 문의하기",
  type,
  className,
}: CtaBannerProps) {
  const href = type ? `/contact?type=${type}` : "/contact"

  return (
    <aside
      className={cn(
        "flex flex-col items-center gap-4 rounded-[2rem] bg-atelier-wave p-6 text-center break-keep md:flex-row md:justify-between md:p-8 md:text-left",
        className
      )}
    >
      <div className="space-y-2">
        <p className="text-lg font-bold text-atelier-ink md:text-xl">{title}</p>
        {description && (
          <p className="text-sm text-atelier-ink">{description}</p>
        )}
      </div>
      <Button
        asChild
        className="h-10 shrink-0 rounded-full bg-atelier-accent px-6 text-atelier-accent-fg hover:bg-atelier-accent/90"
      >
        <Link href={href}>{buttonLabel}</Link>
      </Button>
    </aside>
  )
}
