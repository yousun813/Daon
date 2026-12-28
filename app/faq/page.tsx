import type { Metadata } from "next"
import { CtaBanner } from "@/components/common/cta-banner"
import { FaqListSection } from "@/components/sections/faq-list"
import { getSiteContent } from "@/lib/data"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  title: "자주 묻는 질문",
  description: "토이가든의 인형 제작 주문에 관해 자주 묻는 질문입니다.",
  path: "/faq",
})

export default async function FaqPage() {
  const content = await getSiteContent("faq")

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <header className="mx-2 rounded-[2rem] bg-atelier-butter px-6 py-12 text-center break-keep md:py-16">
        <h1 className="text-2xl text-atelier-ink sm:text-3xl md:text-4xl">
          {content["faq.title"] ?? ""}
        </h1>
        <p className="mt-4 text-sm text-atelier-ink md:text-base">
          {content["faq.description"] ?? ""}
        </p>
      </header>

      <div className="mx-auto mt-8 w-full max-w-3xl space-y-12 px-4 sm:px-6 md:mt-10 md:space-y-16">
        <div>
          {/* 질문(h3) 앞의 제목 단계를 맞춘다 */}
          <h2 className="sr-only">{content["faq.title"] ?? ""}</h2>
          <FaqListSection />
        </div>
        <CtaBanner
          title={content["faq.cta.title"] ?? ""}
          description={content["faq.cta.description"] ?? ""}
          buttonLabel={content["faq.cta.button"] ?? ""}
        />
      </div>
    </div>
  )
}
