import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"

export const metadata: Metadata = {
  title: "회사소개",
  description: "토이가든 공방의 이야기와 제작 철학을 소개합니다.",
}

export default function AboutPage() {
  return <PagePlaceholder title="회사소개" />
}
