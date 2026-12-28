import { DollIllustration } from "@/components/illustrations/doll"
import { BunnyIllustration } from "@/components/illustrations/bunny"
import {
  BooksIllustration,
  PotIllustration,
  VaseIllustration,
} from "@/components/illustrations/scene-props"

// 히어로 우측 인형 장면 (임시 일러스트 조합)
// 부모 높이에 맞춰 일러스트 크기가 조절되도록 높이 기준(%)으로 배치한다
export function HeroScene() {
  return (
    <div className="relative mx-auto mt-4 h-[360px] w-full max-w-[560px] sm:h-[430px] md:mt-0 md:h-full md:max-h-[420px] md:max-w-none lg:max-h-[600px] xl:max-h-none">
      {/* 은은한 빛 번짐 */}
      <div className="absolute inset-x-6 top-4 bottom-8 rounded-full bg-white/30 blur-3xl" />

      {/* 책 & 화분 & 화병 */}
      <BooksIllustration className="absolute right-[2%] bottom-[14%] z-0 h-[15%] w-auto" />
      <VaseIllustration className="absolute right-[12%] bottom-[24%] z-0 h-[52%] w-auto" />
      <PotIllustration className="absolute right-[1%] bottom-[24%] z-0 h-[30%] w-auto" />

      {/* 인형 & 토끼 */}
      <DollIllustration className="absolute bottom-[14%] left-[4%] z-10 h-[68%] w-auto drop-shadow-[0_14px_16px_rgba(107,70,54,0.18)]" />
      <BunnyIllustration className="absolute bottom-[14%] left-[46%] z-10 h-[60%] w-auto drop-shadow-[0_14px_16px_rgba(107,70,54,0.18)]" />
    </div>
  )
}
