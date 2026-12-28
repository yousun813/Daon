import type { Metadata } from "next"
import { CtaBanner } from "@/components/common/cta-banner"
import { AboutContactSection } from "@/components/sections/about-contact"
import { AboutStorySection } from "@/components/sections/about-story"
import { AboutStrengthsSection } from "@/components/sections/about-strengths"
import { getSiteContent } from "@/lib/data"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  title: "회사소개",
  description: "토이가든 공방의 이야기와 제작 철학을 소개합니다.",
  path: "/about",
})

export default async function AboutPage() {
  const content = await getSiteContent("about")

  return (
    <div className="flex-1 bg-atelier-paper pb-12 md:pb-16">
      <header className="mx-2 rounded-[2rem] bg-atelier-butter px-6 py-12 text-center break-keep md:py-16">
        <h1 className="text-2xl text-atelier-ink sm:text-3xl md:text-4xl">
          {content["about.title"] ?? ""}
        </h1>
        <p className="mt-4 text-sm text-atelier-ink md:text-base">
          {content["about.description"] ?? ""}
        </p>
      </header>

      <div className="mx-auto mt-12 w-full max-w-5xl space-y-16 px-6 md:mt-16 md:space-y-20">
        <AboutStorySection />
        <AboutStrengthsSection />
        <AboutContactSection />
        <CtaBanner
          title={content["about.cta.title"] ?? ""}
          description=""
          buttonLabel={content["about.cta.button"] ?? ""}
        />
      </div>
    </div>
  )
}
