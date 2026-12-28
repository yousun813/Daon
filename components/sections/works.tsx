import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CardGrid } from "@/components/common/card-grid"
import { EmptyState } from "@/components/common/empty-state"
import { WorkCard } from "@/components/common/work-card"
import { getFeaturedWorks, getSiteContent } from "@/lib/data"

// 대표 작품 섹션
export async function WorksSection() {
  const [content, works] = await Promise.all([
    getSiteContent("home"),
    getFeaturedWorks(),
  ])

  return (
    <section id="portfolio" className="px-6 pt-10 md:px-16 md:pt-14">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl break-keep text-atelier-ink md:text-3xl">
          {content["home.works.title"] ?? ""}
        </h2>
        <Link
          href="/works"
          className="flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-sm text-atelier-ink underline-offset-4 outline-hidden hover:underline focus-visible:ring-3 focus-visible:ring-ring"
        >
          {content["home.works.more"] ?? ""}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>

      {works.length > 0 ? (
        <CardGrid className="mt-4">
          {works.map((work) => (
            <WorkCard
              key={work.id}
              work={work}
              categorySlug={work.category.slug}
            />
          ))}
        </CardGrid>
      ) : (
        <EmptyState
          title={content["home.works.empty"] ?? ""}
          className="mt-4"
        />
      )}
    </section>
  )
}
