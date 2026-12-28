import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { BackLink } from "@/components/common/back-link"
import { WorkGridSkeleton } from "@/components/common/work-grid-skeleton"
import { RelatedWorks } from "@/components/sections/related-works"
import { WorkGallery } from "@/components/sections/work-gallery"
import { WorkInfo } from "@/components/sections/work-info"
import {
  getCategories,
  getImageUrl,
  getSiteContent,
  getWork,
  getWorksByCategory,
} from "@/lib/data"
import { createPageMetadata } from "@/lib/metadata"

// 검색 결과에서 잘리지 않을 설명 길이
const DESCRIPTION_MAX_LENGTH = 160

interface WorkPageProps {
  params: Promise<{ category: string; slug: string }>
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { category, slug } = await params
  const work = await getWork(category, slug)
  // 404 처리는 페이지의 notFound()가 맡는다
  if (!work) return {}

  return createPageMetadata({
    title: work.title,
    description: work.description
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, DESCRIPTION_MAX_LENGTH),
    path: `/works/${work.category.slug}/${work.slug}`,
    image: getImageUrl(work.images[0]),
  })
}

export async function generateStaticParams() {
  const categories = await getCategories()
  const params = await Promise.all(
    categories.map(async (category) => {
      const works = await getWorksByCategory(category.slug)
      return works.map((work) => ({ category: category.slug, slug: work.slug }))
    }),
  )
  return params.flat()
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { category, slug } = await params
  const work = await getWork(category, slug)
  if (!work) notFound()

  const content = await getSiteContent("works")

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <div className="mx-auto w-full max-w-6xl space-y-12 px-6 pt-6 md:space-y-16 md:pt-8">
        <div className="space-y-4">
          <BackLink
            href={`/works/${work.category.slug}`}
            label={content["works.backToList"]}
          />
          <article className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-10">
            <WorkGallery
              title={work.title}
              images={work.images}
              categorySlug={work.category.slug}
            />
            <WorkInfo work={work} content={content} />
          </article>
        </div>

        <Suspense fallback={<WorkGridSkeleton count={3} />}>
          <RelatedWorks
            workId={work.id}
            title={content["works.relatedTitle"] ?? ""}
          />
        </Suspense>
      </div>
    </div>
  )
}
