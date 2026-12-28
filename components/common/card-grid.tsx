import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"

// 카드 목록과 스켈레톤이 함께 쓰는 그리드 (열 수와 간격을 한곳에서 관리)
export function CardGrid({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4",
        className
      )}
      {...props}
    />
  )
}
