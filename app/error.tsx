"use client"

import { TriangleAlert } from "lucide-react"
import {
  PRIMARY_ACTION_CLASS,
  StatusScreen,
} from "@/components/common/status-screen"
import { Button } from "@/components/ui/button"
import { CONTACT_FALLBACK } from "@/lib/constants"

interface ErrorPageProps {
  error: Error & { digest?: string }
  // reset()은 서버 데이터를 다시 가져오지 않아 서버 오류가 복구되지 않는다
  unstable_retry: () => void
}

const linkClassName =
  "rounded-xs underline underline-offset-4 outline-hidden hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring"

export default function ErrorPage({ unstable_retry }: ErrorPageProps) {
  const { email, phone } = CONTACT_FALLBACK

  return (
    <StatusScreen
      icon={TriangleAlert}
      title="오류가 발생했습니다"
      description="잠시 후 다시 시도해 주세요."
      actions={
        <Button
          className={PRIMARY_ACTION_CLASS}
          onClick={() => unstable_retry()}
        >
          다시 시도
        </Button>
      }
    >
      {/* 데이터를 읽지 못해도 연락할 수 있도록 상수를 사용한다 */}
      <div className="mt-8 space-y-1 text-sm text-atelier-ink">
        <p>문제가 계속되면 직접 연락해 주세요.</p>
        <p>
          이메일:{" "}
          <a href={`mailto:${email}`} className={`break-all ${linkClassName}`}>
            {email}
          </a>
        </p>
        <p>
          전화:{" "}
          <a href={`tel:${phone}`} className={linkClassName}>
            {phone}
          </a>
        </p>
      </div>
    </StatusScreen>
  )
}
