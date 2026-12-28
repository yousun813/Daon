import type { Metadata } from "next"
import { CtaBanner } from "@/components/common/cta-banner"
import { ProcessGuideSection } from "@/components/sections/process-guide"
import { ProcessStepsSection } from "@/components/sections/process-steps"
import { getSiteContent } from "@/lib/data"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  title: "제작과정",
  description: "상담부터 전달까지 토이가든의 인형 제작 과정을 안내합니다.",
  path: "/process",
})

export default async function ProcessPage() {
  const content = await getSiteContent("process")

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <header className="mx-2 rounded-[2rem] bg-atelier-mint px-6 py-12 text-center break-keep md:py-16">
        <h1 className="text-2xl text-atelier-ink sm:text-3xl md:text-4xl">
          {content["process.title"] ?? ""}
        </h1>
        <p className="mt-4 text-sm text-atelier-ink md:text-base">
          {content["process.description"] ?? ""}
        </p>
      </header>

      <div className="mx-auto mt-8 w-full max-w-5xl space-y-16 px-4 sm:px-6 md:mt-10 md:space-y-20">
        <ProcessStepsSection />
        <ProcessGuideSection />
        <CtaBanner
          title={content["process.cta.title"] ?? ""}
          description={content["process.cta.description"] ?? ""}
          buttonLabel={content["process.cta.button"] ?? ""}
        />
      </div>
    </div>
  )
}
