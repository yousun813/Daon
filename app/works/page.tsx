import type { Metadata } from "next"
import { Suspense } from "react"
import { CategoryGridSkeleton } from "@/components/common/category-grid-skeleton"
import { CtaBanner } from "@/components/common/cta-banner"
import { CategoryList } from "@/components/sections/category-list"
import { getSiteContent } from "@/lib/data"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  title: "상품소개",
  description: "토이가든이 제작한 인형과 조형물을 분야별로 만나보세요.",
  path: "/works",
})

export default async function WorksPage() {
  const content = await getSiteContent("works")

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <header className="mx-2 rounded-[2rem] bg-atelier-wave px-6 py-12 text-center break-keep md:py-16">
        <h1 className="text-2xl text-atelier-ink sm:text-3xl md:text-4xl">
          {content["works.title"] ?? ""}
        </h1>
        <p className="mt-4 text-sm text-atelier-ink md:text-base">
          {content["works.description"] ?? ""}
        </p>
      </header>

      <div className="mx-auto mt-10 w-full max-w-5xl space-y-12 px-6">
        <Suspense fallback={<CategoryGridSkeleton />}>
          <CategoryList
            title={content["works.title"] ?? ""}
            emptyTitle={content["works.categoriesEmpty"] ?? ""}
          />
        </Suspense>

        <CtaBanner
          title={content["works.cta.title"] ?? ""}
          description=""
          buttonLabel={content["works.cta.button"] ?? ""}
        />
      </div>
    </div>
  )
}
