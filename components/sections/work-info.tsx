import Link from "next/link"
import { AudienceBadge } from "@/components/common/audience-badge"
import { Button } from "@/components/ui/button"
import type { SiteContentMap } from "@/lib/data"
import type { Work } from "@/types"

interface WorkInfoProps {
  work: Work
  // works 페이지 문구
  content: SiteContentMap
}

// 작품 정보: 대상, 제목, 설명, 제작 사양, 문의 버튼
export function WorkInfo({ work, content }: WorkInfoProps) {
  const specs = [
    { label: content["works.materialLabel"], value: work.material },
    { label: content["works.sizeLabel"], value: work.size },
    { label: content["works.periodLabel"], value: work.productionPeriod },
  ]

  return (
    <div className="flex flex-col items-start break-keep">
      <AudienceBadge audience={work.audience} />
      <h1 className="mt-3 font-display text-3xl font-bold text-atelier-ink md:text-4xl">
        {work.title}
      </h1>
      <p className="mt-4 text-sm leading-6 text-atelier-ink md:text-base">
        {work.description}
      </p>

      <dl className="mt-6 flex w-full flex-col gap-3 rounded-3xl bg-atelier-butter p-5 text-sm">
        {specs.map((spec, index) => (
          <div key={index} className="grid grid-cols-[5rem_1fr] gap-3">
            <dt className="text-atelier-soft">{spec.label}</dt>
            <dd className="text-atelier-ink">{spec.value}</dd>
          </div>
        ))}
      </dl>

      <Button
        asChild
        size="lg"
        className="mt-6 w-full bg-atelier-accent text-atelier-accent-fg hover:bg-atelier-accent/90 sm:w-52"
      >
        <Link href={`/contact?work=${encodeURIComponent(work.slug)}`}>
          {content["works.inquiryButton"]}
        </Link>
      </Button>
    </div>
  )
}
