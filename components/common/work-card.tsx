import Link from "next/link"
import { AudienceBadge } from "@/components/common/audience-badge"
import { CategoryIllustration } from "@/components/common/category-illustration"
import { ImagePanel } from "@/components/common/image-panel"
import { getImageUrl } from "@/lib/data/image"
import { cn } from "@/lib/utils"
import type { Work } from "@/types"

interface WorkCardProps {
  work: Work
  // 링크 경로와 대체 일러스트에 사용
  categorySlug: string
  className?: string
}

// 카드 전체가 작품 상세로 가는 링크
export function WorkCard({ work, categorySlug, className }: WorkCardProps) {
  return (
    <Link
      href={`/works/${categorySlug}/${work.slug}`}
      className={cn(
        "flex h-full flex-col rounded-[2rem] bg-atelier-mint p-4 break-keep outline-hidden transition-transform hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transform-none md:p-5",
        className
      )}
    >
      <ImagePanel
        label={`${work.title} 사진`}
        src={getImageUrl(work.images[0])}
        className="aspect-square w-full"
      >
        <CategoryIllustration slug={categorySlug} />
      </ImagePanel>
      <h3 className="mt-3 text-lg text-atelier-ink md:text-xl">{work.title}</h3>
      <p className="mt-1 line-clamp-2 text-xs text-atelier-ink md:text-sm">
        {work.description}
      </p>
      <AudienceBadge audience={work.audience} className="mt-3" />
    </Link>
  )
}
