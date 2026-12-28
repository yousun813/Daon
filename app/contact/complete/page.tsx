import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"

export const metadata: Metadata = {
  title: "문의 접수 완료",
  description: "제작 문의가 접수되었습니다.",
}

export default function ContactCompletePage() {
  return (
    <PagePlaceholder
      title="문의 접수 완료"
      links={[
        { label: "홈", href: "/" },
        { label: "상품소개", href: "/works" },
      ]}
    />
  )
}
