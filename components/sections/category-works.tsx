import { CardGrid } from "@/components/common/card-grid"
import { EmptyState } from "@/components/common/empty-state"
import { WorkCard } from "@/components/common/work-card"
import { getWorksByCategory } from "@/lib/data"

interface CategoryWorksProps {
  categorySlug: string
  title: string
  emptyTitle: string
}

// 카테고리의 작품 카드 목록
export async function CategoryWorks({
  categorySlug,
  title,
  emptyTitle,
}: CategoryWorksProps) {
  const works = await getWorksByCategory(categorySlug)
  if (works.length === 0) return <EmptyState title={emptyTitle} />

  return (
    <section aria-labelledby="work-list-heading">
      {/* 카드 제목(h3) 앞의 제목 단계를 맞춘다 */}
      <h2 id="work-list-heading" className="sr-only">
        {title}
      </h2>
      <CardGrid>
        {works.map((work) => (
          <WorkCard key={work.id} work={work} categorySlug={categorySlug} />
        ))}
      </CardGrid>
    </section>
  )
}
