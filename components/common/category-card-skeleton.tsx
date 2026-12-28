import { SkeletonBlock, SkeletonLine } from "@/components/common/skeleton-parts"
import { cn } from "@/lib/utils"

interface CategoryCardSkeletonProps {
  className?: string
}

// CategoryCard와 같은 여백·줄 높이를 쓰는 자리표시
// 설명은 현재 데이터 기준으로 lg 미만 1줄, lg 이상 2줄
export function CategoryCardSkeleton({ className }: CategoryCardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-full flex-col rounded-[2rem] bg-atelier-wave p-4 md:p-5",
        className
      )}
    >
      <SkeletonLine className="h-7 md:h-8" barClassName="w-1/2" />
      <div className="mt-2 mb-3">
        <SkeletonLine className="h-4 md:h-5" />
        <SkeletonLine
          className="hidden h-4 md:h-5 lg:flex"
          barClassName="w-2/3"
        />
      </div>
      <SkeletonBlock className="mt-auto aspect-square w-full rounded-3xl" />
    </div>
  )
}
