import Link from "next/link"
import { CategoryIllustration } from "@/components/common/category-illustration"
import { ImagePanel } from "@/components/common/image-panel"
import { getImageUrl } from "@/lib/data/image"
import { cn } from "@/lib/utils"
import type { Category } from "@/types"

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
        "flex h-full flex-col rounded-[2rem] bg-atelier-wave p-4 break-keep outline-hidden transition-transform hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transform-none md:p-5",
        className
      )}
    >
      <h3 className="text-xl text-atelier-ink md:text-2xl">{category.name}</h3>
      <p className="mt-2 mb-3 text-xs text-atelier-ink md:text-sm">
        {category.description}
      </p>
      <ImagePanel
        label={`${category.name} 대표 이미지`}
        src={getImageUrl(category.imageUrl)}
        className="mt-auto aspect-square w-full"
      >
        <CategoryIllustration slug={category.slug} />
      </ImagePanel>
    </Link>
  )
}
