import { DollIllustration } from "@/components/illustrations/doll"
import { BunnyIllustration } from "@/components/illustrations/bunny"
import {
  BearIcon,
  FlagIcon,
  StarIcon,
} from "@/components/illustrations/category-icons"
import { ImagePanel } from "@/components/common/image-panel"
import { WorkCard } from "@/components/sections/work-card"

// "무엇을 만드나요" 섹션 (모든 사진 칸은 1:1 비율)
export function WorksSection() {
  return (
    <section id="portfolio" className="px-6 pt-10 md:px-16 md:pt-14">
      <h2 className="text-2xl text-atelier-ink md:text-3xl">무엇을 만드나요</h2>

      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {/* 봉제인형 (2칸 차지) */}
        <article className="flex flex-col rounded-[2rem] bg-atelier-wave p-4 sm:col-span-2 md:p-5">
          <h3 className="text-xl text-atelier-ink md:text-2xl">봉제인형</h3>
          <p className="mt-2 text-xs text-atelier-ink md:text-sm">
            사람 형태의 솜인형, 소형 인형부터 브랜드·기업 캐릭터 인형까지
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <ImagePanel label="솜인형" className="aspect-square">
              <DollIllustration className="h-[130px] w-auto sm:h-[220px] lg:h-[200px]" />
            </ImagePanel>
            <ImagePanel label="캐릭터" className="aspect-square">
              <BunnyIllustration className="h-[130px] w-auto sm:h-[220px] lg:h-[200px]" />
            </ImagePanel>
          </div>
        </article>

        <WorkCard
          className="bg-atelier-mint"
          imageLabel="대형 조형"
          title="전시용 대형 조형인형"
          description="스펀지 소재"
          image={
            <div className="flex items-end gap-2">
              <BearIcon className="size-20 md:size-24" />
              <StarIcon className="mb-1 size-10 md:size-12" />
            </div>
          }
        />
        <WorkCard
          className="bg-atelier-sky"
          imageLabel="특수 인형"
          title="막대 인형 · 특수 인형"
          description="목적에 맞춘 구조 설계"
          image={<FlagIcon className="size-20 md:size-24" />}
        />
      </div>
    </section>
  )
}
