import type { Metadata } from "next"
import { CardGrid } from "@/components/common/card-grid"
import { CategoryCard } from "@/components/common/category-card"
import { CtaBanner } from "@/components/common/cta-banner"
import { EmptyState } from "@/components/common/empty-state"
import { getCategories, getSiteContent } from "@/lib/data"

export const metadata: Metadata = {
  title: "상품소개",
  description: "토이가든이 제작한 인형과 조형물을 분야별로 만나보세요.",
}

export default async function WorksPage() {
  const [content, categories] = await Promise.all([
    getSiteContent("works"),
    getCategories(),
  ])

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
        {categories.length > 0 ? (
          <section aria-labelledby="category-list-heading">
            {/* 카드 제목(h3) 앞의 제목 단계를 맞춘다 */}
            <h2 id="category-list-heading" className="sr-only">
              {content["works.title"] ?? ""}
            </h2>
            <CardGrid className="lg:grid-cols-3">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </CardGrid>
          </section>
        ) : (
          <EmptyState title={content["works.categoriesEmpty"] ?? ""} />
        )}

        <CtaBanner
          title={content["works.cta.title"] ?? ""}
          description=""
          buttonLabel={content["works.cta.button"] ?? ""}
        />
      </div>
    </div>
  )
}
