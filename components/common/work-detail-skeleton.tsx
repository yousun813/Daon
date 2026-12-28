import {
  SkeletonBlock,
  SkeletonLine,
  SkeletonStatus,
} from "@/components/common/skeleton-parts"
import { cn } from "@/lib/utils"

interface WorkDetailSkeletonProps {
  className?: string
}

// 작품 상세 로딩 화면 (이미지 갤러리 + 작품 정보, 데스크톱 2열)
export function WorkDetailSkeleton({ className }: WorkDetailSkeletonProps) {
  return (
    <SkeletonStatus className={cn("w-full", className)}>
      <div
        aria-hidden="true"
        className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10"
      >
        {/* 이미지 갤러리: 대표 이미지 + 썸네일 */}
        <div className="flex flex-col gap-3">
          <SkeletonBlock className="aspect-square w-full rounded-3xl" />
          <div className="grid grid-cols-4 gap-3">
            {Array.from({ length: 4 }, (_, index) => (
              <SkeletonBlock key={index} className="aspect-square rounded-2xl" />
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          {/* 대상 배지와 제목 */}
          <SkeletonBlock className="h-5 w-12 rounded-4xl" />
          <SkeletonLine className="mt-3 h-9 md:h-10" barClassName="w-2/3" />

          {/* 설명 */}
          <div className="mt-4">
            <SkeletonLine className="h-6" />
            <SkeletonLine className="h-6" />
            <SkeletonLine className="h-6" barClassName="w-1/2" />
          </div>

          {/* 소재 / 크기 / 제작기간 */}
          <div className="mt-6 flex flex-col gap-3 rounded-3xl bg-atelier-paper p-5">
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="grid grid-cols-[5rem_1fr] gap-3">
                <SkeletonLine className="h-5" />
                <SkeletonLine className="h-5" barClassName="w-3/5" />
              </div>
            ))}
          </div>

          {/* 제작 문의 버튼 */}
          <SkeletonBlock className="mt-6 h-9 w-full rounded-lg sm:w-52" />
        </div>
      </div>
    </SkeletonStatus>
  )
}
