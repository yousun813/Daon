import { CardGrid } from "@/components/common/card-grid"
import { WorkCardSkeleton } from "@/components/common/work-card-skeleton"
import { SkeletonStatus } from "@/components/common/skeleton-parts"

interface WorkGridSkeletonProps {
  count?: number
  className?: string
}

// 작품 목록 로딩 화면
export function WorkGridSkeleton({
  count = 4,
  className,
}: WorkGridSkeletonProps) {
  return (
    <SkeletonStatus className={className}>
      <CardGrid aria-hidden="true">
        {Array.from({ length: count }, (_, index) => (
          <WorkCardSkeleton key={index} />
        ))}
      </CardGrid>
    </SkeletonStatus>
  )
}
