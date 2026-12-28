// 임시 확인 페이지 — 확인이 끝나면 app/dialog-test 폴더를 삭제합니다.
import { CardGrid } from "@/components/common/card-grid"
import { CategoryCard } from "@/components/common/category-card"
import { CategoryGridSkeleton } from "@/components/common/category-grid-skeleton"
import { WorkCard } from "@/components/common/work-card"
import { WorkDetailSkeleton } from "@/components/common/work-detail-skeleton"
import { WorkGridSkeleton } from "@/components/common/work-grid-skeleton"
import { Spinner } from "@/components/ui/spinner"
import { getCategories, getFeaturedWorks } from "@/lib/data"

import { LoadingButtonTest } from "./loading-button-test"
import { PopupTest } from "./popup-test"
import { SkeletonToggle } from "./skeleton-toggle"

export default async function DialogTestPage() {
  const [categories, works] = await Promise.all([
    getCategories(),
    getFeaturedWorks(4),
  ])

  return (
    <>
      <PopupTest />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 pb-16">
        <section className="flex flex-col items-start gap-3">
          <h2 className="font-display text-2xl">스피너</h2>
          <Spinner className="size-8" />
          <LoadingButtonTest />
        </section>

        <SkeletonToggle
          title="카테고리 그리드"
          testId="category-area"
          skeleton={<CategoryGridSkeleton count={categories.length} />}
        >
          <CardGrid>
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </CardGrid>
        </SkeletonToggle>

        <SkeletonToggle
          title="작품 그리드"
          testId="work-area"
          skeleton={<WorkGridSkeleton count={works.length} />}
        >
          <CardGrid>
            {works.map((work) => (
              <WorkCard
                key={work.id}
                work={work}
                categorySlug={work.category.slug}
              />
            ))}
          </CardGrid>
        </SkeletonToggle>

        <section className="flex flex-col gap-3">
          <h2 className="font-display text-2xl">작품 상세 스켈레톤</h2>
          <WorkDetailSkeleton />
        </section>
      </div>
    </>
  )
}
