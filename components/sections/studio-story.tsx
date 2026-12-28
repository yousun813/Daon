import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ImagePanel } from "@/components/common/image-panel"
import { WorkshopIllustration } from "@/components/illustrations/workshop"
import { getSiteContent } from "@/lib/data"

// "공방 이야기" 섹션
export async function StudioStorySection() {
  const content = await getSiteContent("home")
  const links = [
    { href: "/about", label: content["home.story.aboutLink"] ?? "" },
    { href: "/process", label: content["home.story.processLink"] ?? "" },
  ]

  return (
    <section id="story" className="px-6 pt-16 md:px-16 md:pt-24">
      <div className="grid items-center gap-6 rounded-[2rem] bg-atelier-butter p-6 md:grid-cols-2 md:gap-10 md:p-8">
        <div className="break-keep md:px-4">
          <h2 className="text-2xl text-atelier-ink md:text-3xl">
            {content["home.story.title"] ?? ""}
          </h2>
          <p className="mt-5 text-xs leading-relaxed whitespace-pre-line text-atelier-ink md:text-sm">
            {content["home.story.description"] ?? ""}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-atelier-ink md:text-sm">
            {content["home.story.process"] ?? ""}
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex items-center gap-1 rounded-full text-sm font-bold text-atelier-ink underline-offset-4 outline-hidden hover:underline focus-visible:ring-3 focus-visible:ring-ring"
                >
                  {link.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <ImagePanel
          label={content["home.story.imageLabel"] ?? ""}
          className="h-[240px] md:h-[280px]"
        >
          <WorkshopIllustration className="h-[80%] w-auto max-w-full" />
        </ImagePanel>
      </div>
    </section>
  )
}
