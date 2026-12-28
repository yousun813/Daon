import type { Metadata } from "next"
import { PagePlaceholder } from "@/components/common/page-placeholder"

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "토이가든의 개인정보 수집과 이용에 관한 안내입니다.",
}

export default function PrivacyPage() {
  return <PagePlaceholder title="개인정보처리방침" />
}
