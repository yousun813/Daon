"use client"

import { PagePlaceholder } from "@/components/common/page-placeholder"
import { Button } from "@/components/ui/button"

interface ErrorPageProps {
  error: Error & { digest?: string }
  // reset()은 서버 데이터를 다시 가져오지 않아 서버 오류가 복구되지 않는다
  unstable_retry: () => void
}

export default function ErrorPage({ unstable_retry }: ErrorPageProps) {
  return (
    <PagePlaceholder
      title="오류가 발생했습니다"
      description="잠시 후 다시 시도해 주세요."
    >
      <Button className="mt-8" onClick={() => unstable_retry()}>
        다시 시도
      </Button>
    </PagePlaceholder>
  )
}
