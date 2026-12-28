import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"

export const metadata: Metadata = {
  title: "작품 목록",
  description: "분야별 작품 목록입니다.",
}

interface CategoryPageProps {
  params: Promise<{ category: string }>
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params

  return (
    <PagePlaceholder
      title="작품 목록"
      description={`카테고리: ${category} (준비 중입니다.)`}
      links={[
        { label: "전체 카테고리", href: "/works" },
        { label: "샘플 작품", href: `/works/${category}/sample` },
      ]}
    />
  )
}
