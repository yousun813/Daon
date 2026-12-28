import type { Metadata } from "next"
import { HeroSection } from "@/components/sections/hero"
import { StudioSection } from "@/components/sections/studio"
import { WorksSection } from "@/components/sections/works"
import { StudioStorySection } from "@/components/sections/studio-story"
import { OrderCtaSection } from "@/components/sections/order-cta"
import { SITE_CONFIG } from "@/lib/constants"
import { createPageMetadata } from "@/lib/metadata"

export const metadata: Metadata = createPageMetadata({
  description: SITE_CONFIG.description,
  path: "/",
})

export default function HomePage() {
  return (
    <>
      {/* 첫 화면: 헤더(5rem)를 제외한 높이를 꽉 채워 스크롤이 생기지 않게 한다 */}
      <div className="flex flex-col md:h-[calc(100dvh-5rem)] md:min-h-[540px]">
        <HeroSection />
        <StudioSection />
      </div>

      {/* 첫 화면 아래 이어지는 콘텐츠 */}
      <div className="bg-atelier-paper">
        <WorksSection />
        <StudioStorySection />
        <OrderCtaSection />
      </div>
    </>
  )
}
