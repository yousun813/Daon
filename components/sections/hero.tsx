import Link from "next/link"
import { ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroScene } from "@/components/sections/hero-scene"

export function HeroSection() {
  return (
    <section className="relative md:min-h-0 md:flex-1">
      <div className="grid items-center md:h-full md:grid-cols-2">
        {/* 텍스트 영역 */}
        <div className="px-6 pt-8 pb-2 md:px-16 md:py-0">
          <h1 className="font-display text-4xl leading-tight font-bold text-atelier-ink sm:text-5xl md:text-[3.4rem]">
            인형이 만드는
            <br />
            행복한 이야기
            <Heart
              className="ml-2 inline size-7 align-middle text-atelier-ink md:size-8"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </h1>
          <p className="mt-5 text-sm leading-relaxed text-atelier-soft md:text-base">
            작은 손끝에서 시작되는
            <br />
            특별한 인형을 만나보세요.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-11 rounded-full bg-atelier-accent px-6 text-atelier-accent-fg hover:bg-atelier-accent/90"
          >
            <Link href="#portfolio">
              포트폴리오 보기
              <ArrowRight className="ml-1 size-4" />
            </Link>
          </Button>
        </div>

        {/* 일러스트 영역 */}
        <HeroScene />
      </div>
    </section>
  )
}
