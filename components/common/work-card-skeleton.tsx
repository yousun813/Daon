import { SkeletonBlock, SkeletonLine } from "@/components/common/skeleton-parts"
import { cn } from "@/lib/utils"

interface WorkCardSkeletonProps {
  className?: string
}

// WorkCard와 같은 여백·줄 높이를 쓰는 자리표시
// 설명은 현재 데이터 기준으로 lg 미만 1줄, lg 이상 2줄
export function WorkCardSkeleton({ className }: WorkCardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-full flex-col rounded-[2rem] bg-atelier-mint p-4 md:p-5",
        className
      )}
    >
      <SkeletonBlock className="aspect-square w-full rounded-3xl" />
      <SkeletonLine className="mt-3 h-7" barClassName="w-2/3" />
      <div className="mt-1">
        <SkeletonLine className="h-4 md:h-5" />
        <SkeletonLine
          className="hidden h-4 md:h-5 lg:flex"
          barClassName="w-1/2"
        />
      </div>
      <SkeletonBlock className="mt-3 h-5 w-12 rounded-4xl" />
    </div>
  )
}
