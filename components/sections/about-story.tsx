import { ImagePanel } from "@/components/common/image-panel"
import { SectionHeading } from "@/components/common/section-heading"
import { WorkshopIllustration } from "@/components/illustrations/workshop"
import { getSiteContent } from "@/lib/data"

// 회사소개: 공방의 시작 (왼쪽 사진, 오른쪽 글)
export async function AboutStorySection() {
  const content = await getSiteContent("about")

  return (
    <section
      aria-labelledby="about-story"
      className="grid items-center gap-6 md:grid-cols-2 md:gap-8"
    >
      <ImagePanel
        label={content["about.story.imageLabel"] ?? ""}
        className="h-[240px] bg-atelier-peach md:h-[320px]"
      >
        <WorkshopIllustration className="h-[75%] w-auto max-w-full" />
      </ImagePanel>
      <div className="break-keep">
        <SectionHeading
          id="about-story"
          title={content["about.story.title"] ?? ""}
        />
        <div className="mt-4 space-y-3 text-sm leading-relaxed text-atelier-ink md:text-base">
          <p>{content["about.story.body"] ?? ""}</p>
          <p>{content["about.philosophy.body"] ?? ""}</p>
        </div>
      </div>
    </section>
  )
}
