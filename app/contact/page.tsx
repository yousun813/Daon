import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"

export const metadata: Metadata = {
  title: "제작 문의",
  description: "개인과 기업의 맞춤 인형 제작을 문의하세요.",
}

export default function ContactPage() {
  return <PagePlaceholder title="제작 문의" />
}
