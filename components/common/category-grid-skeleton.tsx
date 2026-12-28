import { CardGrid } from "@/components/common/card-grid"
import { CategoryCardSkeleton } from "@/components/common/category-card-skeleton"
import { SkeletonStatus } from "@/components/common/skeleton-parts"

interface CategoryGridSkeletonProps {
  count?: number
  className?: string
}

// 카테고리 목록 로딩 화면
export function CategoryGridSkeleton({
  count = 4,
  className,
}: CategoryGridSkeletonProps) {
  return (
    <SkeletonStatus className={className}>
      <CardGrid aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <CategoryCardSkeleton key={index} />
        ))}
      </CardGrid>
    </SkeletonStatus>
  )
}
