import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"
import { STUDIO_CATEGORIES } from "@/lib/constants"

export const metadata: Metadata = {
  title: "상품소개",
  description: "토이가든이 제작한 인형과 조형물을 분야별로 만나보세요.",
}

export default function WorksPage() {
  return (
    <PagePlaceholder
      title="상품소개"
      links={STUDIO_CATEGORIES.map((category) => ({
        label: category.label,
        href: `/works/${category.key}`,
      }))}
    />
  )
}
