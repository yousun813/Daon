import type { Metadata } from "next"
import Link from "next/link"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { CircleCheck } from "lucide-react"
import {
  PRIMARY_ACTION_CLASS,
  SECONDARY_ACTION_CLASS,
  StatusScreen,
} from "@/components/common/status-screen"
import { Button } from "@/components/ui/button"
import { getSiteContent } from "@/lib/data"
import { INQUIRY_COOKIE_NAME } from "@/lib/inquiry/types"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "문의 접수 완료",
    description: "제작 문의가 접수되었습니다.",
    path: "/contact/complete",
  }),
  robots: { index: false },
}

export default async function ContactCompletePage() {
  // 접수 직후가 아니면 문의 화면으로 보낸다
  const cookieStore = await cookies()
  if (!cookieStore.has(INQUIRY_COOKIE_NAME)) redirect("/contact")

  const content = await getSiteContent("contact")

  return (
    <StatusScreen
      icon={CircleCheck}
      title={content["contact.complete.title"] ?? ""}
      description={content["contact.complete.description"] ?? ""}
      actions={
        <>
          <Button asChild className={PRIMARY_ACTION_CLASS}>
            <Link href="/">{content["contact.complete.home"]}</Link>
          </Button>
          <Button asChild variant="outline" className={SECONDARY_ACTION_CLASS}>
            <Link href="/works">{content["contact.complete.works"]}</Link>
          </Button>
        </>
      }
    />
  )
}
