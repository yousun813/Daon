import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { BackLink } from "@/components/common/back-link"
import { PageHeader } from "@/components/common/page-header"
import { WorkGridSkeleton } from "@/components/common/work-grid-skeleton"
import { CategoryWorks } from "@/components/sections/category-works"
import {
  getCategories,
  getCategoryBySlug,
  getImageUrl,
  getSiteContent,
} from "@/lib/data"
import { createPageMetadata } from "@/lib/metadata"

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { category: categorySlug } = await params
  const category = await getCategoryBySlug(categorySlug)
  // 404 처리는 페이지의 notFound()가 맡는다
  if (!category) return {}

  return createPageMetadata({
    title: category.name,
    description: category.description,
    path: `/works/${category.slug}`,
    image: getImageUrl(category.imageUrl),
  })
}

export async function generateStaticParams() {
  const categories = await getCategories()
  return categories.map(({ slug }) => ({ category: slug }))
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category: categorySlug } = await params
  const category = await getCategoryBySlug(categorySlug)
  if (!category) notFound()

  const content = await getSiteContent("works")

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-6 pt-6 md:pt-8">
        <BackLink label={content["works.backToAll"]} />
        <PageHeader
          title={category.name}
          description={category.description}
          className="text-center"
        />

        {/* 존재 확인(notFound) 뒤에 두어야 없는 카테고리가 404로 응답한다 */}
        <Suspense fallback={<WorkGridSkeleton />}>
          <CategoryWorks
            categorySlug={category.slug}
            title={category.name}
            emptyTitle={content["works.empty"] ?? ""}
          />
        </Suspense>
      </div>
    </div>
  )
}
