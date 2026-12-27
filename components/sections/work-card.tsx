import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { ImagePanel } from "@/components/common/image-panel"

interface WorkCardProps {
  title: string
  description: string
  imageLabel: string
  image: ReactNode
  className?: string
}

// 제목 + 설명 + 이미지 순서의 작은 작품 카드 (봉제인형 카드와 동일한 구성)
export function WorkCard({
  title,
  description,
  imageLabel,
  image,
  className,
}: WorkCardProps) {
  return (
    <article className={cn("flex flex-col rounded-[2rem] p-4 md:p-5", className)}>
      <h3 className="text-xl text-atelier-ink md:text-2xl">{title}</h3>
      <p className="mt-2 text-xs text-atelier-ink md:text-sm">{description}</p>
      <ImagePanel label={imageLabel} className="mt-3 aspect-square w-full">
        {image}
      </ImagePanel>
    </article>
  )
}
