import { CardGrid } from "@/components/common/card-grid"
import { SectionHeading } from "@/components/common/section-heading"
import { WorkCard } from "@/components/common/work-card"
import { getRelatedWorks } from "@/lib/data"

interface RelatedWorksProps {
  workId: string
  title: string
}

// 같은 카테고리의 다른 작품 (없으면 렌더링하지 않음)
export async function RelatedWorks({ workId, title }: RelatedWorksProps) {
  const works = await getRelatedWorks(workId)
  if (works.length === 0) return null

  return (
    <section aria-labelledby="related-works-heading">
      <SectionHeading id="related-works-heading" title={title} />
      <CardGrid className="mt-4">
        {works.map((work) => (
          <WorkCard
            key={work.id}
            work={work}
            categorySlug={work.category.slug}
          />
        ))}
      </CardGrid>
    </section>
  )
}
