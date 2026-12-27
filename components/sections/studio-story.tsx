import { ImagePanel } from "@/components/common/image-panel"
import { WorkshopIllustration } from "@/components/illustrations/workshop"

// "공방 이야기" 섹션
export function StudioStorySection() {
  return (
    <section id="story" className="px-6 pt-16 md:px-16 md:pt-24">
      <div className="grid items-center gap-6 rounded-[2rem] bg-atelier-butter p-6 md:grid-cols-2 md:gap-10 md:p-8">
        <div className="md:px-4">
          <h2 className="text-2xl text-atelier-ink md:text-3xl">공방 이야기</h2>
          <p className="mt-5 text-xs leading-relaxed text-atelier-ink md:text-sm">
            작은 손끝에서 시작해 하나뿐인 인형이 되기까지.
            <br />
            공방의 시작, 만드는 사람, 품질을 지키는 방법을 소개합니다.
          </p>
          <p className="mt-4 text-xs leading-relaxed text-atelier-ink md:text-sm">
            상담 → 디자인 → 샘플 → 제작 → 전달, 과정을 함께 확인합니다.
          </p>
        </div>
        <ImagePanel label="작업 과정 사진" className="h-[240px] md:h-[280px]">
          <WorkshopIllustration className="h-[80%] w-auto" />
        </ImagePanel>
      </div>
    </section>
  )
}
