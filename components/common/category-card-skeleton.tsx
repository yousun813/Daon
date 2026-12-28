import { SkeletonBlock, SkeletonLine } from "@/components/common/skeleton-parts"
import { cn } from "@/lib/utils"

interface CategoryCardSkeletonProps {
  className?: string
}

// CategoryCard와 같은 여백·줄 높이를 쓰는 자리표시
export function CategoryCardSkeleton({ className }: CategoryCardSkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex h-full flex-col rounded-[2rem] bg-atelier-wave p-3 md:p-4",
        className
      )}
    >
      <SkeletonBlock className="aspect-square w-full rounded-3xl" />
      <SkeletonLine className="mt-4 h-7" barClassName="w-1/2" />
      <SkeletonLine className="mt-2 h-4 md:h-5" />
      <SkeletonLine className="mt-2 h-4" barClassName="w-2/3" />
    </div>
  )
}
