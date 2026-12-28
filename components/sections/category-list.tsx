import { CardGrid } from "@/components/common/card-grid"
import { CategoryCard } from "@/components/common/category-card"
import { EmptyState } from "@/components/common/empty-state"
import { getCategories } from "@/lib/data"

interface CategoryListProps {
  title: string
  emptyTitle: string
}

// 상품소개의 카테고리 카드 목록
export async function CategoryList({ title, emptyTitle }: CategoryListProps) {
  const categories = await getCategories()
  if (categories.length === 0) return <EmptyState title={emptyTitle} />

  return (
    <section aria-labelledby="category-list-heading">
      {/* 카드 제목(h3) 앞의 제목 단계를 맞춘다 */}
      <h2 id="category-list-heading" className="sr-only">
        {title}
      </h2>
      <CardGrid className="lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </CardGrid>
    </section>
  )
}
