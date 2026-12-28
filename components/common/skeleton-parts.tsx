import type { ComponentProps } from "react"

import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "@/lib/utils"

// atelier 배경용 스켈레톤 조각 (보조 기술에서는 숨김)
export function SkeletonBlock({
  className,
  ...props
}: ComponentProps<typeof Skeleton>) {
  return (
    <Skeleton
      aria-hidden="true"
      className={cn(
        "bg-atelier-skeleton motion-reduce:animate-none",
        className
      )}
      {...props}
    />
  )
}

interface SkeletonLineProps {
  // 바깥 높이는 실제 글자의 줄 높이(h-*)에 맞춘다
  className: string
  // 막대 너비
  barClassName?: string
}

// 텍스트 한 줄 자리
export function SkeletonLine({ className, barClassName }: SkeletonLineProps) {
  return (
    <div aria-hidden="true" className={cn("flex items-center", className)}>
      <SkeletonBlock className={cn("h-3/4 w-full", barClassName)} />
    </div>
  )
}

// 로딩 안내는 화면 단위에서 한 번만 제공한다
export function SkeletonStatus({
  className,
  children,
}: ComponentProps<"div">) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">불러오는 중</span>
      {children}
    </div>
  )
}
