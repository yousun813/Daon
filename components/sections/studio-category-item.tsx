import Link from "next/link"
import { CategoryIllustration } from "@/components/common/category-illustration"
import type { Category } from "@/types"

interface StudioCategoryItemProps {
  category: Category
}

// 원형 아이콘 모양의 카테고리 링크
export function StudioCategoryItem({ category }: StudioCategoryItemProps) {
  return (
    <li>
      <Link
        href={`/works/${category.slug}`}
        className="flex flex-col items-center gap-3 rounded-3xl p-1 text-center break-keep outline-hidden transition-transform hover:-translate-y-1 focus-visible:ring-3 focus-visible:ring-ring motion-reduce:transform-none"
      >
        <span className="flex size-20 items-center justify-center rounded-full bg-atelier-circle md:size-24">
          <CategoryIllustration
            slug={category.slug}
            className="size-10 md:size-12"
          />
        </span>
        <span className="text-sm font-medium text-atelier-ink">
          {category.name}
        </span>
      </Link>
    </li>
  )
}
