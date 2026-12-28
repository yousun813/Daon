import type { Metadata } from "next"
import Link from "next/link"
import { CircleCheck } from "lucide-react"
import {
  PRIMARY_ACTION_CLASS,
  SECONDARY_ACTION_CLASS,
  StatusScreen,
} from "@/components/common/status-screen"
import { Button } from "@/components/ui/button"
import { getSiteContent } from "@/lib/data"

export const metadata: Metadata = {
  title: "문의 접수 완료",
  description: "제작 문의가 접수되었습니다.",
}

export default async function ContactCompletePage() {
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
