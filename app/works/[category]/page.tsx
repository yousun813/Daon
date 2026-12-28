import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { BackLink } from "@/components/common/back-link"
import { CardGrid } from "@/components/common/card-grid"
import { EmptyState } from "@/components/common/empty-state"
import { PageHeader } from "@/components/common/page-header"
import { WorkCard } from "@/components/common/work-card"
import {
  getCategories,
  getCategoryBySlug,
  getSiteContent,
  getWorksByCategory,
} from "@/lib/data"

export const metadata: Metadata = {
  title: "작품 목록",
  description: "분야별 작품 목록입니다.",
}

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map(({ slug }) => ({ category: slug }))
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params
  const category = await getCategoryBySlug(categorySlug)
  if (!category) notFound()

  const [content, works] = await Promise.all([
    getSiteContent("works"),
    getWorksByCategory(category.slug),
  ])

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-6 pt-6 md:pt-8">
        <BackLink label={content["works.backToAll"]} />
        <PageHeader
          title={category.name}
          description={category.description}
          className="text-center"
        />

        {works.length > 0 ? (
          <section aria-labelledby="work-list-heading">
            {/* 카드 제목(h3) 앞의 제목 단계를 맞춘다 */}
            <h2 id="work-list-heading" className="sr-only">
              {category.name}
            </h2>
            <CardGrid>
              {works.map((work) => (
                <WorkCard
                  key={work.id}
                  work={work}
                  categorySlug={category.slug}
                />
              ))}
            </CardGrid>
          </section>
        ) : (
          <EmptyState title={content["works.empty"] ?? ""} />
        )}
      </div>
    </div>
  )
}
