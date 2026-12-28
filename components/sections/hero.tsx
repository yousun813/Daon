import Link from "next/link"
import { ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HeroScene } from "@/components/sections/hero-scene"
import { getSiteContent } from "@/lib/data"

export async function HeroSection() {
  const content = await getSiteContent("home")

  return (
    <section className="relative md:min-h-0 md:flex-1">
      <div className="grid items-center md:h-full md:grid-cols-2">
        {/* 텍스트 영역 */}
        <div className="px-6 pt-8 pb-2 break-keep md:px-10 md:py-0 lg:px-16">
          <h1 className="font-display text-4xl leading-tight font-bold whitespace-pre-line text-atelier-ink sm:text-5xl md:text-[2.5rem] lg:text-[3.4rem]">
            {content["home.hero.title"] ?? ""}
            <Heart
              className="ml-2 inline size-7 align-middle text-atelier-ink md:size-8"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </h1>
          <p className="mt-5 text-sm leading-relaxed whitespace-pre-line text-atelier-soft md:text-base">
            {content["home.hero.description"] ?? ""}
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-11 rounded-full bg-atelier-accent px-6 text-atelier-accent-fg hover:bg-atelier-accent/90"
          >
            <Link href="#portfolio">
              {content["home.hero.button"] ?? ""}
              <ArrowRight className="ml-1 size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        {/* 일러스트 영역 */}
        <HeroScene />
      </div>
    </section>
  )
}
