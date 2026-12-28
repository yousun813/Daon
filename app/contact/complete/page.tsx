import type { Metadata } from "next"
import Link from "next/link"
import { CircleCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { getSiteContent } from "@/lib/data"

export const metadata: Metadata = {
  title: "문의 접수 완료",
  description: "제작 문의가 접수되었습니다.",
}

export default async function ContactCompletePage() {
  const content = await getSiteContent("contact")

  return (
    <div className="flex flex-1 items-center bg-atelier-paper px-4 py-16 md:py-24">
      <section className="mx-auto w-full max-w-xl rounded-[2rem] bg-atelier-sky px-6 py-12 text-center break-keep">
        <CircleCheck
          className="mx-auto size-12 text-atelier-accent"
          aria-hidden="true"
        />
        <h1 className="mt-4 text-2xl text-atelier-ink sm:text-3xl">
          {content["contact.complete.title"]}
        </h1>
        <p className="mt-4 text-sm text-atelier-ink md:text-base">
          {content["contact.complete.description"]}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button
            asChild
            className="h-11 rounded-full bg-atelier-accent px-6 text-atelier-accent-fg hover:bg-atelier-accent/90"
          >
            <Link href="/">{content["contact.complete.home"]}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-atelier-ink/40 bg-atelier-panel px-6"
          >
            <Link href="/works">{content["contact.complete.works"]}</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
