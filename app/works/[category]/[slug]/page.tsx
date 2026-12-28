import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"

export const metadata: Metadata = {
  title: "작품 상세",
  description: "작품 상세 정보입니다.",
}

interface WorkPageProps {
  params: Promise<{ category: string; slug: string }>
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { category, slug } = await params

  return (
    <PagePlaceholder
      title="작품 상세"
      description={`작품: ${slug} (준비 중입니다.)`}
      links={[
        { label: "상품소개 복귀", href: `/works/${category}` },
        { label: "제작 문의", href: "/contact" },
      ]}
    />
  )
}
