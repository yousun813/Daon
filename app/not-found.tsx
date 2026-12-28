import Link from "next/link"
import { SearchX } from "lucide-react"
import {
  PRIMARY_ACTION_CLASS,
  SECONDARY_ACTION_CLASS,
  StatusScreen,
} from "@/components/common/status-screen"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <StatusScreen
      icon={SearchX}
      title="페이지를 찾을 수 없습니다"
      description="주소가 잘못되었거나 삭제된 페이지입니다."
      actions={
        <>
          <Button
            asChild
            className={PRIMARY_ACTION_CLASS}
          >
            <Link href="/">홈으로</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className={SECONDARY_ACTION_CLASS}
          >
            <Link href="/works">상품소개 보기</Link>
          </Button>
        </>
      }
    />
  )
}
