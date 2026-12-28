import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"

export const metadata: Metadata = {
  title: "제작과정",
  description: "상담부터 전달까지 토이가든의 인형 제작 과정을 안내합니다.",
}

export default function ProcessPage() {
  return <PagePlaceholder title="제작과정" />
}
