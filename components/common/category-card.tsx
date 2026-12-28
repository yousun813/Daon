import Link from "next/link"
import { CategoryIllustration } from "@/components/common/category-illustration"
import { ImagePanel } from "@/components/common/image-panel"
import { getImageUrl } from "@/lib/data/image"
import { cn } from "@/lib/utils"
import type { Category } from "@/types"

// 카테고리별 카드 배경색 (알 수 없는 slug는 분홍)
const CARD_COLORS: Record<string, string> = {
  bear: "bg-atelier-wave",
  plush: "bg-atelier-butter",
  rabbit: "bg-atelier-sky",
  star: "bg-atelier-mint",
  flag: "bg-atelier-lavender",
  special: "bg-atelier-peach",
}

interface CategoryCardProps {
  category: Category
  className?: string
}

// 카드 전체가 카테고리 페이지로 가는 링크
export function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link
      href={`/works/${category.slug}`}
      className={cn(
        "flex h-full flex-col rounded-[2rem] p-3 break-keep outline-hidden transition-transform hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transform-none md:p-4",
        CARD_COLORS[category.slug] ?? "bg-atelier-wave",
        className
      )}
    >
      <ImagePanel
        label={`${category.name} 대표 이미지`}
        src={getImageUrl(category.imageUrl)}
        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        className="aspect-square w-full"
      >
        <CategoryIllustration slug={category.slug} />
      </ImagePanel>
      <h3 className="mt-4 text-lg text-atelier-ink md:text-xl">{category.name}</h3>
      <p className="mt-2 text-xs text-atelier-ink md:text-sm">
        {category.description}
      </p>
      <p className="mt-2 text-xs text-atelier-ink">
        {[category.size, category.material, category.minQuantity].join(" · ")}
      </p>
    </Link>
  )
}
